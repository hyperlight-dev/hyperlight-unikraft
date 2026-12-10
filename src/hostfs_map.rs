// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 The Hyperlight Authors.

//! Host files mapped into the guest: the host side of the kernel's
//! `lib/hostfs/hostfs_map.c`.
//!
//! A read on a hostfs mount is a host call: a VM exit, the host's read, a
//! copy into the guest.  On a mount made with [`Mount::mapped`](crate::Mount::mapped)
//! the kernel asks for a file it reads again and again to be mapped instead,
//! and from then on copies the file's bytes out of the host's page cache by
//! itself.
//!
//! ## The window
//!
//! Hyperlight can add guest memory only between VM entries, and cannot take
//! it away again short of a snapshot or a restore.  A file has to be mapped
//! in the middle of an entry (inside the host call that asks for it) and
//! unmapped when the guest closes it.  So the sandbox is given one region
//! once, the *window*: [`WINDOW_LEN`] bytes of guest-physical addresses at
//! [`WINDOW_GPA`], backed by host address space that holds nothing (it
//! reads as zeros and takes no memory).  Mapping a file is then an
//! `mmap(MAP_FIXED)` of it over a piece of that address space, and
//! unmapping it an `mmap` of nothing over the same piece: the hypervisor
//! follows the host's page tables, so the guest sees the change with no
//! region added or removed.  (This is how virtio-fs's DAX window works.)
//!
//! The window starts with a control area the host writes and the guest
//! reads: one record per slot holding the size of the slot's file.  The
//! guest never reads a mapped byte at or past that size.  A file is mapped
//! up to its last page only, and further as it grows, so a guest that
//! reads past the size anyway reads zeros.  What must not happen is a read
//! of a mapped page the file no longer has: nothing is behind it, and the
//! guest ends with an error from the hypervisor.  So the size is lowered
//! *before* a truncate the guest asked for runs, and brought up to date
//! after a write or a truncate.
//!
//! Hyperlight's snapshot copies, through the host's own addresses, every
//! page of the window the guest's page tables name.  The guest is asked to
//! drop those first, and every file is unmapped before the snapshot is
//! taken, so that a guest that kept some has the host read zeros, and not
//! a page it would die on.
//!
//! ## What is and is not coherent
//!
//! The mapping is `MAP_SHARED` and read-only, so it is the page cache
//! itself: a write by the guest (through `fs_write_bytes`), by another
//! sandbox or by any host process is in the mapping as soon as it is made.
//! A file that grows is read past the recorded size through the host, as
//! before, until the record is refreshed.  What nothing here can see is a
//! file **shrunk by something other than this sandbox** while the guest has
//! it mapped: the guest may then touch a page past the new end and be
//! ended.  That is why mapping is opt-in per mount.
//!
//! Linux on x86-64 with KVM only.  Elsewhere [`FileMaps::new`] returns
//! `None` and every mount is served by host calls alone.

/// Where the window sits in guest-physical memory: above anything an
/// initrd mapped at 4 GiB reaches in practice, below the scratch region at
/// the top of the guest's 36-bit address space.
pub(crate) const WINDOW_GPA: u64 = 0x8_0000_0000;
/// The window's length: what all the files mapped at one time, and the
/// room each is given to grow, may add up to.
#[cfg(all(target_os = "linux", target_arch = "x86_64"))]
pub(crate) const WINDOW_LEN: usize = 16 << 30;

#[cfg(all(target_os = "linux", target_arch = "x86_64"))]
mod imp {
    use std::collections::{BTreeMap, HashMap};
    use std::fs::File;
    use std::os::unix::fs::MetadataExt;
    use std::sync::Mutex;
    use std::sync::atomic::{AtomicUsize, Ordering};

    use hyperlight_host::mem::memory_region::{MemoryRegion, MemoryRegionFlags, MemoryRegionType};
    use rustix::mm::{MapFlags, ProtFlags};

    use super::{WINDOW_GPA, WINDOW_LEN};
    use crate::errno;

    /// Slots are whole granules: the size of the guest's page-table pages,
    /// so a slot's page table entries are its own.
    const GRANULE: usize = 2 << 20;
    /// Files mapped at one time.  Each keeps a descriptor open in the host
    /// process, which is why there are not more.
    const SLOTS: usize = 256;
    /// The host's page size: a file is mapped in whole pages.
    const PAGE: usize = 4096;
    /// A slot's record: the file's size (u64), then a reserved word.
    const RECORD: usize = 16;
    /// The control area: the records, in the window's first granule.
    const CTL_LEN: usize = GRANULE;
    /// Room past a file's end for it to grow into without being mapped
    /// again: half its size, within these bounds.
    const HEADROOM_MIN: usize = GRANULE;
    const HEADROOM_MAX: usize = 256 << 20;

    const _: () = assert!(SLOTS * RECORD <= CTL_LEN);

    struct Slot {
        /// Keeps the file the mapping is of, to ask its size.
        file: File,
        off: usize,
        reserve: usize,
        /// How much of the slot the file is mapped over, from its start:
        /// whole pages, up to the file's last.  Past it the slot is empty.
        mapped: usize,
        /// The guest replaced or removed the file, or was about to: its
        /// path may name another now, so nothing is served from the
        /// mapping (its size is recorded as 0) until the guest has asked.
        unchecked: bool,
        dev: u64,
        ino: u64,
        key: (i32, String),
    }

    /// What `fs_map` answers.
    pub(crate) struct Mapped {
        pub slot: u32,
        pub ctl_len: u64,
        pub off: u64,
        pub reserve: u64,
    }

    struct Window {
        /// Host address of the window.
        base: usize,
        slots: Vec<Option<Slot>>,
        /// Free pieces of the window past the control area: offset → length.
        free: BTreeMap<usize, usize>,
        /// The slots mapped through a mount's path, for a write to find.
        by_path: HashMap<i32, HashMap<String, Vec<u32>>>,
        /// Whether the sandbox has the window as a memory region now.
        registered: bool,
        /// The sandbox refused the window when it was last offered, and
        /// `fs_map` says so (`ENOSYS`) in place of the `EAGAIN` that has
        /// the guest come back: the guest then leaves the mount unmapped
        /// until it is restored.
        failed: bool,
        /// Whether the guest may hold page table entries into the window:
        /// it asked for a mapping since the last reset.
        used: bool,
        /// Truncates the guest asked for that have not finished, and the
        /// shortest length any of them cuts to: no size above it is
        /// recorded meanwhile, since the file a record is of may be the
        /// one being cut.
        shrinking: usize,
        cap: u64,
        /// The same for truncates the guest stopped waiting for: the host
        /// cannot tell when, or whether, a backend still makes such a cut,
        /// so their lengths bound every size from then on.
        abandoned: u64,
    }

    // SAFETY: `base` is an address this value owns the mapping of, and it
    // is only used under the mutex of the `FileMaps` that holds it.
    unsafe impl Send for Window {}

    /// A sandbox's window and the files mapped in it.
    pub(crate) struct FileMaps {
        window: Mutex<Window>,
        /// Files mapped now: lets a write skip the lock when there are none.
        live: AtomicUsize,
    }

    fn granule_up(len: usize) -> usize {
        len.div_ceil(GRANULE) * GRANULE
    }

    /// Empty address space at `addr`: it reads as zeros (every page the
    /// kernel's one zero page), and nothing can write it, so it never
    /// takes memory.  Readable because the host itself may read any page
    /// of the window on the guest's word (a snapshot).
    ///
    /// # Safety
    ///
    /// `addr`, if not null, starts `len` bytes the caller owns: what is
    /// mapped there is replaced.
    unsafe fn empty(addr: usize, len: usize) -> rustix::io::Result<usize> {
        let fixed = if addr == 0 {
            MapFlags::empty()
        } else {
            MapFlags::FIXED
        };
        // SAFETY: the caller's.
        unsafe {
            rustix::mm::mmap_anonymous(
                addr as *mut _,
                len,
                ProtFlags::READ,
                MapFlags::PRIVATE | MapFlags::NORESERVE | fixed,
            )
        }
        .map(|at| at as usize)
    }

    impl Window {
        fn record(&self, slot: usize, size: u64) {
            let size = size.min(self.cap);
            // SAFETY: the control area is `CTL_LEN` writable bytes at
            // `base` for as long as the window lives, and `slot < SLOTS`.
            unsafe {
                std::ptr::write_volatile((self.base + slot * RECORD) as *mut u64, size);
            }
        }

        fn recorded(&self, slot: usize) -> u64 {
            // SAFETY: as in `record`.
            unsafe { std::ptr::read_volatile((self.base + slot * RECORD) as *const u64) }
        }

        fn alloc(&mut self, len: usize) -> Option<usize> {
            let (&off, &free) = self.free.iter().find(|&(_, &free)| free >= len)?;
            self.free.remove(&off);
            if free > len {
                self.free.insert(off + len, free - len);
            }
            Some(off)
        }

        fn release(&mut self, mut off: usize, mut len: usize) {
            if let Some((&before, &before_len)) = self.free.range(..off).next_back()
                && before + before_len == off
            {
                self.free.remove(&before);
                off = before;
                len += before_len;
            }
            if let Some(after_len) = self.free.remove(&(off + len)) {
                len += after_len;
            }
            self.free.insert(off, len);
        }

        /// Put nothing where part of a slot was; whether that worked.
        fn vacate(&self, off: usize, len: usize) -> bool {
            if len == 0 {
                return true;
            }
            // SAFETY: the range is inside the window, which this value
            // owns; the guest does not read it (it is past the size it
            // goes by, or in a slot it gave back).
            match unsafe { empty(self.base + off, len) } {
                Ok(_) => true,
                Err(error) => {
                    tracing::warn!(%error, off, len, "hostfs: could not unmap a file from the window");
                    false
                }
            }
        }

        fn unmap(&mut self, slot: usize) -> bool {
            let Some(s) = self.slots.get_mut(slot).and_then(Option::take) else {
                return false;
            };
            self.record(slot, 0);
            // A file that could not be unmapped keeps its addresses: given
            // to another file, they would show this one to its reader.
            if self.vacate(s.off, s.mapped) {
                self.release(s.off, s.reserve);
            }
            if let Some(paths) = self.by_path.get_mut(&s.key.0) {
                if let Some(slots) = paths.get_mut(&s.key.1) {
                    slots.retain(|&other| other as usize != slot);
                    if slots.is_empty() {
                        paths.remove(&s.key.1);
                    }
                }
                if paths.is_empty() {
                    self.by_path.remove(&s.key.0);
                }
            }
            true
        }

        /// Have the slot's file mapped over its first `size` bytes, as far
        /// as the slot goes, and no further than its last page; the size
        /// the mapping then serves.
        fn cover(&mut self, slot: usize, size: u64) -> u64 {
            let base = self.base;
            let Some(s) = self.slots[slot].as_mut() else {
                return 0;
            };
            let want = usize::try_from(size)
                .unwrap_or(usize::MAX)
                .min(s.reserve)
                .div_ceil(PAGE)
                * PAGE;
            if want > s.mapped {
                // Shared and read-only: the page cache itself, so every
                // write to the file is in the mapping at once, and no page
                // is ever copied for it.
                // SAFETY: the range is in this slot, which this value
                // owns; MAP_FIXED replaces the nothing mapped there.
                let more = unsafe {
                    rustix::mm::mmap(
                        (base + s.off + s.mapped) as *mut _,
                        want - s.mapped,
                        ProtFlags::READ,
                        MapFlags::SHARED | MapFlags::FIXED,
                        &s.file,
                        s.mapped as u64,
                    )
                };
                match more {
                    Ok(_) => s.mapped = want,
                    Err(error) => {
                        tracing::debug!(%error, slot, "hostfs: a file could not be mapped further");
                    }
                }
            } else if want < s.mapped {
                // The file is shorter: its mapping ends with it.
                let (off, mapped) = (s.off, s.mapped);
                if self.vacate(off + want, mapped - want)
                    && let Some(s) = self.slots[slot].as_mut()
                {
                    s.mapped = want;
                }
            }
            let (mapped, reserve) = self.slots[slot]
                .as_ref()
                .map_or((0, 0), |s| (s.mapped as u64, s.reserve as u64));
            // A size past the slot is recorded as it is: the guest serves
            // the slot's part, and asks for a larger one.
            if mapped >= size.min(reserve) {
                size
            } else {
                size.min(mapped)
            }
        }

        /// Record the size the slot's file has now.
        fn refresh(&mut self, slot: usize) {
            let Some(s) = &self.slots[slot] else {
                return;
            };
            if s.unchecked {
                return;
            }
            // Unknown: nothing is served from the mapping.
            let size = s.file.metadata().map_or(0, |m| m.len()).min(self.cap);
            let size = self.cover(slot, size);
            self.record(slot, size);
        }
    }

    impl FileMaps {
        /// A window, or `None` where files cannot be mapped (then, or on
        /// this host at all).
        pub(crate) fn new() -> Option<Self> {
            // With mshv compiled in and present, Hyperlight uses it, and
            // nothing says it follows a host mapping that is replaced.
            if !super::supported() {
                return None;
            }
            // SAFETY: a new mapping, wherever the kernel puts it.
            let base = unsafe { empty(0, WINDOW_LEN) }
                .inspect_err(
                    |error| tracing::warn!(%error, "hostfs: no address space for a file window"),
                )
                .ok()?;
            // The control area: shared, so what the host writes is what the
            // hypervisor shows the guest.
            // SAFETY: inside the mapping just made, which nothing else uses.
            let ctl = unsafe {
                rustix::mm::mmap_anonymous(
                    base as *mut _,
                    CTL_LEN,
                    ProtFlags::READ | ProtFlags::WRITE,
                    MapFlags::SHARED | MapFlags::FIXED,
                )
            };
            if let Err(error) = ctl {
                tracing::warn!(%error, "hostfs: no memory for a file window's control area");
                // SAFETY: the mapping made above, not yet shared with anyone.
                let _ = unsafe { rustix::mm::munmap(base as *mut _, WINDOW_LEN) };
                return None;
            }
            let mut free = BTreeMap::new();
            free.insert(CTL_LEN, WINDOW_LEN - CTL_LEN);
            Some(Self {
                window: Mutex::new(Window {
                    base,
                    slots: (0..SLOTS).map(|_| None).collect(),
                    free,
                    by_path: HashMap::new(),
                    registered: false,
                    failed: false,
                    used: false,
                    shrinking: 0,
                    cap: u64::MAX,
                    abandoned: u64::MAX,
                }),
                live: AtomicUsize::new(0),
            })
        }

        /// The window as a region to hand the sandbox.  Read-only: the
        /// guest cannot write a mapped file, whatever its page tables say.
        pub(crate) fn region(&self) -> MemoryRegion {
            let base = self.window.lock().unwrap().base;
            MemoryRegion {
                guest_region: WINDOW_GPA as usize..WINDOW_GPA as usize + WINDOW_LEN,
                host_region: base..base + WINDOW_LEN,
                flags: MemoryRegionFlags::READ,
                region_type: MemoryRegionType::MappedFile,
            }
        }

        /// Whether the sandbox took the window when it was last offered;
        /// until it is offered, `fs_map` answers `EAGAIN`.
        pub(crate) fn set_registered(&self, registered: bool) {
            let mut w = self.window.lock().unwrap();
            w.registered = registered;
            w.failed = !registered;
        }

        /// Whether the sandbox refused the window.
        pub(crate) fn failed(&self) -> bool {
            self.window.lock().unwrap().failed
        }

        /// Whether the guest may hold page table entries into the window.
        pub(crate) fn used(&self) -> bool {
            self.window.lock().unwrap().used
        }

        /// Files mapped now.
        pub(crate) fn live(&self) -> usize {
            self.live.load(Ordering::Relaxed)
        }

        /// Unmap every file: the guest has dropped its side, or has been
        /// replaced by one that never had it (a restore).
        pub(crate) fn reset(&self) {
            let mut w = self.window.lock().unwrap();
            for slot in 0..SLOTS {
                w.unmap(slot);
            }
            w.used = false;
            self.live.store(0, Ordering::Relaxed);
        }

        /// Map `file`, which mount `mount`'s `path` names.
        pub(crate) fn map(&self, mount: i32, path: String, file: File) -> Result<Mapped, i32> {
            let mut w = self.window.lock().unwrap();
            if !w.registered {
                return Err(errno::EAGAIN);
            }
            let meta = file.metadata().map_err(|e| errno::from_io(&e))?;
            if !meta.is_file() {
                return Err(errno::EINVAL);
            }
            let size = usize::try_from(meta.len()).map_err(|_| errno::EFBIG)?;
            let headroom = (size / 2).clamp(HEADROOM_MIN, HEADROOM_MAX);
            let reserve = size
                .checked_add(headroom)
                .filter(|len| *len <= WINDOW_LEN - CTL_LEN)
                .map(granule_up)
                .ok_or(errno::EFBIG)?;
            let slot = w
                .slots
                .iter()
                .position(Option::is_none)
                .ok_or(errno::ENOSPC)?;
            let off = w.alloc(reserve).ok_or(errno::ENOSPC)?;
            let key = (mount, path);
            w.slots[slot] = Some(Slot {
                file,
                off,
                reserve,
                mapped: 0,
                unchecked: false,
                dev: meta.dev(),
                ino: meta.ino(),
                key: key.clone(),
            });
            let size = (size as u64).min(w.cap);
            if w.cover(slot, size) < size {
                // Not a file that can be mapped (a filesystem without
                // mmap), or no room for the mapping in the host process.
                w.slots[slot] = None;
                w.release(off, reserve);
                return Err(errno::EOPNOTSUPP);
            }
            w.record(slot, size);
            w.by_path
                .entry(key.0)
                .or_default()
                .entry(key.1)
                .or_default()
                .push(slot as u32);
            w.used = true;
            self.live.fetch_add(1, Ordering::Relaxed);
            Ok(Mapped {
                slot: slot as u32,
                ctl_len: CTL_LEN as u64,
                off: off as u64,
                reserve: reserve as u64,
            })
        }

        /// Unmap the file in `slot`; whether there was one.
        pub(crate) fn unmap(&self, slot: i32) -> bool {
            let Ok(slot) = usize::try_from(slot) else {
                return false;
            };
            let unmapped = self.window.lock().unwrap().unmap(slot);
            if unmapped {
                self.live.fetch_sub(1, Ordering::Relaxed);
            }
            unmapped
        }

        /// Bring `slot`'s recorded size up to date, if it still maps
        /// `file`, the one its path names now; `ESTALE` if it does not.
        pub(crate) fn refresh(&self, slot: i32, file: Option<&File>) -> Result<(), i32> {
            let mut w = self.window.lock().unwrap();
            let slot = usize::try_from(slot).map_err(|_| errno::EINVAL)?;
            let Some(s) = w.slots.get(slot).and_then(Option::as_ref) else {
                return Err(errno::EINVAL);
            };
            let same = file
                .and_then(|f| f.metadata().ok())
                .is_some_and(|m| m.dev() == s.dev && m.ino() == s.ino);
            if !same {
                return Err(errno::ESTALE);
            }
            if let Some(s) = w.slots[slot].as_mut() {
                s.unchecked = false;
            }
            w.refresh(slot);
            Ok(())
        }

        /// The guest wrote to `path` of `mount`: record the size of what is
        /// mapped through that path.  Mappings of the same file through
        /// another path are refreshed when a read finds the file larger.
        pub(crate) fn wrote(&self, mount: i32, path: &str) {
            if self.live() == 0 {
                return;
            }
            let mut w = self.window.lock().unwrap();
            let Some(slots) = w.by_path.get(&mount).and_then(|paths| paths.get(path)) else {
                return;
            };
            // Nearly always one: the same path mapped twice takes the
            // same node twice in the guest.
            for i in 0..slots.len() {
                let Some(&slot) = w
                    .by_path
                    .get(&mount)
                    .and_then(|p| p.get(path))
                    .and_then(|s| s.get(i))
                else {
                    break;
                };
                w.refresh(slot as usize);
            }
        }

        /// The guest is about to put another file where `file` is, or to
        /// remove it (a rename over it, an unlink), and afterwards has:
        /// nothing is read from a mapping of `file` until the guest has
        /// asked whether its path still names it ([`refresh`](Self::refresh)).
        /// Without that a descriptor the guest kept would read the old
        /// file from the mapping and the new one from the host.  `None`:
        /// which file is not known, so every mapping.
        pub(crate) fn replacing(&self, file: Option<&File>) {
            if self.live() == 0 {
                return;
            }
            let id = file
                .and_then(|f| f.metadata().ok())
                .map(|m| (m.dev(), m.ino()));
            if file.is_some() && id.is_none() {
                return;
            }
            let mut w = self.window.lock().unwrap();
            for slot in 0..SLOTS {
                if let Some(s) = w.slots[slot].as_mut()
                    && id.is_none_or(|id| id == (s.dev, s.ino))
                {
                    s.unchecked = true;
                    w.record(slot, 0);
                }
            }
        }

        /// The guest is about to cut some file to `len` bytes: no mapping
        /// may be read past that until [`sized`](Self::sized), which must
        /// follow, says what each file's size is.  Every mapping, since
        /// the same file can be mapped through another path or mount; and
        /// every size recorded meanwhile (a file mapped, a write, a
        /// refresh), since the cut may be made at any moment until then.
        pub(crate) fn shrinking(&self, len: u64) {
            let mut w = self.window.lock().unwrap();
            w.shrinking += 1;
            w.cap = w.cap.min(len);
            if self.live() == 0 {
                return;
            }
            // The mappings stay as they are until the cut is made: only
            // the sizes come down.
            for slot in 0..SLOTS {
                if w.slots[slot].is_some() && w.recorded(slot) > len {
                    w.record(slot, len);
                }
            }
        }

        /// A cut announced with [`shrinking`](Self::shrinking) is made, or
        /// failed: record every mapped file's size again.  `abandoned` with
        /// the cut's length if the guest stopped waiting instead, and the
        /// backend may still make it.
        pub(crate) fn sized(&self, abandoned: Option<u64>) {
            let mut w = self.window.lock().unwrap();
            if let Some(len) = abandoned {
                w.abandoned = w.abandoned.min(len);
            }
            w.shrinking = w.shrinking.saturating_sub(1);
            if w.shrinking == 0 {
                w.cap = w.abandoned;
            }
            if self.live() == 0 {
                return;
            }
            for slot in 0..SLOTS {
                w.refresh(slot);
            }
        }
    }

    impl Drop for Window {
        fn drop(&mut self) {
            // The files mapped in it go with it.
            // SAFETY: the mapping `new` made; the sandbox that had it as a
            // region is dropped before its configuration is.
            let _ = unsafe { rustix::mm::munmap(self.base as *mut _, WINDOW_LEN) };
        }
    }

    #[cfg(test)]
    mod tests {
        use super::*;
        use std::io::Write;

        fn window() -> FileMaps {
            let maps = FileMaps::new().expect("a window");
            maps.set_registered(true);
            maps
        }

        fn bytes(maps: &FileMaps, off: u64, len: usize) -> Vec<u8> {
            let base = maps.window.lock().unwrap().base;
            // SAFETY: a mapped slot's bytes, inside the file.
            unsafe { std::slice::from_raw_parts((base + off as usize) as *const u8, len) }.to_vec()
        }

        #[test]
        fn a_mapped_file_shows_later_writes_and_records_its_size() {
            let dir = tempfile::tempdir().unwrap();
            let path = dir.path().join("f");
            std::fs::write(&path, b"hello").unwrap();
            let maps = window();
            let m = maps
                .map(0, "f".into(), File::open(&path).unwrap())
                .unwrap_or_else(|e| panic!("map: {e}"));
            assert_eq!(m.off % GRANULE as u64, 0);
            assert!(m.reserve >= GRANULE as u64);
            assert_eq!(bytes(&maps, m.off, 5), b"hello");
            let w = maps.window.lock().unwrap();
            assert_eq!(w.recorded(m.slot as usize), 5);
            drop(w);

            // A write through another handle is in the mapping at once; the
            // size is recorded when the host is told of the write.
            let mut f = std::fs::OpenOptions::new()
                .append(true)
                .open(&path)
                .unwrap();
            f.write_all(b" world").unwrap();
            assert_eq!(bytes(&maps, m.off, 11), b"hello world");
            assert_eq!(maps.window.lock().unwrap().recorded(m.slot as usize), 5);
            maps.wrote(0, "f");
            assert_eq!(maps.window.lock().unwrap().recorded(m.slot as usize), 11);

            // A truncate lowers every record first, then sizes them; while
            // one is under way nothing records a size past its length, not
            // a write, a refresh, or the file being mapped once more.
            maps.shrinking(3);
            maps.shrinking(7);
            let size = |slot: u32| maps.window.lock().unwrap().recorded(slot as usize);
            assert_eq!(size(m.slot), 3);
            maps.wrote(0, "f");
            maps.refresh(m.slot as i32, Some(&File::open(&path).unwrap()))
                .unwrap();
            let again = maps
                .map(0, "f".into(), File::open(&path).unwrap())
                .unwrap_or_else(|e| panic!("map: {e}"));
            assert_eq!((size(m.slot), size(again.slot)), (3, 3));
            maps.sized(None);
            assert_eq!(
                (size(m.slot), size(again.slot)),
                (3, 3),
                "one cut is still under way"
            );
            maps.sized(None);
            assert_eq!((size(m.slot), size(again.slot)), (11, 11));

            // A file about to be replaced is not read from its mapping
            // until its path has been checked again; another file is.
            let other = dir.path().join("g");
            std::fs::write(&other, b"other").unwrap();
            let g = maps
                .map(0, "g".into(), File::open(&other).unwrap())
                .unwrap_or_else(|e| panic!("map: {e}"));
            maps.replacing(Some(&File::open(&path).unwrap()));
            assert_eq!((size(m.slot), size(again.slot), size(g.slot)), (0, 0, 5));
            // Not a write to its path either, nor a truncate: only the
            // guest's asking, which checks the path.
            maps.wrote(0, "f");
            maps.shrinking(100);
            maps.sized(None);
            assert_eq!((size(m.slot), size(again.slot)), (0, 0));
            maps.refresh(m.slot as i32, Some(&File::open(&path).unwrap()))
                .unwrap();
            assert_eq!((size(m.slot), size(again.slot)), (11, 0));
            maps.replacing(None);
            assert_eq!((size(m.slot), size(g.slot)), (0, 0));
            for slot in [m.slot, again.slot] {
                maps.refresh(slot as i32, Some(&File::open(&path).unwrap()))
                    .unwrap();
            }

            // A cut the guest stopped waiting for may be made at any time
            // from then on: no size is recorded past it again.
            maps.shrinking(4);
            maps.sized(Some(4));
            maps.wrote(0, "f");
            assert_eq!((size(m.slot), size(again.slot)), (4, 4));
        }

        #[test]
        fn slots_are_reused_and_the_window_coalesces() {
            let dir = tempfile::tempdir().unwrap();
            let path = dir.path().join("f");
            std::fs::write(&path, vec![7u8; 3 * GRANULE]).unwrap();
            let maps = window();
            let open = || File::open(&path).unwrap();
            let a = maps
                .map(0, "f".into(), open())
                .unwrap_or_else(|e| panic!("{e}"));
            let b = maps
                .map(0, "f".into(), open())
                .unwrap_or_else(|e| panic!("{e}"));
            assert_ne!(a.slot, b.slot);
            assert_ne!(a.off, b.off);
            assert_eq!(maps.live(), 2);
            assert!(maps.unmap(a.slot as i32));
            assert!(!maps.unmap(a.slot as i32), "a slot is given back once");
            assert!(maps.unmap(b.slot as i32));
            assert!(!maps.unmap(-1) && !maps.unmap(SLOTS as i32));
            assert_eq!(maps.live(), 0);
            let w = maps.window.lock().unwrap();
            assert_eq!(
                w.free.iter().map(|(&o, &l)| (o, l)).collect::<Vec<_>>(),
                [(CTL_LEN, WINDOW_LEN - CTL_LEN)]
            );
            assert!(w.by_path.is_empty());
        }

        #[test]
        fn a_file_is_mapped_to_its_last_page_and_the_rest_of_the_window_reads_as_zeros() {
            let dir = tempfile::tempdir().unwrap();
            let path = dir.path().join("f");
            std::fs::write(&path, vec![7u8; PAGE + 1]).unwrap();
            let maps = window();
            let m = maps
                .map(0, "f".into(), File::open(&path).unwrap())
                .unwrap_or_else(|e| panic!("{e}"));
            let mapped = |maps: &FileMaps| {
                maps.window.lock().unwrap().slots[m.slot as usize]
                    .as_ref()
                    .unwrap()
                    .mapped
            };
            assert_eq!(mapped(&maps), 2 * PAGE);
            // Past the file's last page, in its slot and in free window:
            // readable, as the host must be able to read it, and zeros.
            assert_eq!(bytes(&maps, m.off + 2 * PAGE as u64, 8), [0; 8]);
            assert_eq!(bytes(&maps, m.off + m.reserve - 8, 8), [0; 8]);
            assert_eq!(bytes(&maps, WINDOW_LEN as u64 - 8, 8), [0; 8]);

            // It grows: mapped further when the size is recorded.
            let f = std::fs::OpenOptions::new().write(true).open(&path).unwrap();
            f.set_len(5 * PAGE as u64).unwrap();
            std::os::unix::fs::FileExt::write_all_at(&f, b"end", 5 * PAGE as u64 - 3).unwrap();
            assert_eq!(mapped(&maps), 2 * PAGE);
            maps.wrote(0, "f");
            assert_eq!(mapped(&maps), 5 * PAGE);
            assert_eq!(bytes(&maps, m.off + 5 * PAGE as u64 - 3, 3), b"end");

            // It shrinks: its mapping ends with it, and what was past the
            // new end reads as zeros, not as a page the file lost.
            maps.shrinking(PAGE as u64);
            f.set_len(PAGE as u64).unwrap();
            maps.sized(None);
            assert_eq!(mapped(&maps), PAGE);
            assert_eq!(bytes(&maps, m.off + PAGE as u64, 8), [0; 8]);
            assert_eq!(bytes(&maps, m.off + 4 * PAGE as u64, 8), [0; 8]);
            assert_eq!(bytes(&maps, m.off, 2), [7, 7]);

            // Past its slot, the size is recorded all the same.
            f.set_len(m.reserve + 10).unwrap();
            maps.wrote(0, "f");
            assert_eq!(
                maps.window.lock().unwrap().recorded(m.slot as usize),
                m.reserve + 10
            );
            assert_eq!(mapped(&maps) as u64, m.reserve);

            assert!(maps.unmap(m.slot as i32));
            assert_eq!(bytes(&maps, m.off, 8), [0; 8]);
        }

        #[test]
        fn refresh_tells_a_replaced_file_from_the_mapped_one() {
            let dir = tempfile::tempdir().unwrap();
            let path = dir.path().join("f");
            std::fs::write(&path, b"one").unwrap();
            let maps = window();
            let m = maps
                .map(0, "f".into(), File::open(&path).unwrap())
                .unwrap_or_else(|e| panic!("{e}"));
            assert_eq!(
                maps.refresh(m.slot as i32, Some(&File::open(&path).unwrap())),
                Ok(())
            );
            // Replaced by rename, as an editor saves: another file.
            let other = dir.path().join("g");
            std::fs::write(&other, b"two!").unwrap();
            std::fs::rename(&other, &path).unwrap();
            assert_eq!(
                maps.refresh(m.slot as i32, Some(&File::open(&path).unwrap())),
                Err(errno::ESTALE)
            );
            assert_eq!(maps.refresh(m.slot as i32, None), Err(errno::ESTALE));
            assert_eq!(maps.refresh(999, None), Err(errno::EINVAL));
        }

        #[test]
        fn nothing_is_mapped_before_the_sandbox_has_the_window_or_past_its_size() {
            let dir = tempfile::tempdir().unwrap();
            let path = dir.path().join("f");
            std::fs::write(&path, b"x").unwrap();
            let maps = FileMaps::new().unwrap();
            assert_eq!(
                maps.map(0, "f".into(), File::open(&path).unwrap()).err(),
                Some(errno::EAGAIN)
            );
            maps.set_registered(true);
            assert_eq!(
                maps.map(0, "".into(), File::open(dir.path()).unwrap())
                    .err(),
                Some(errno::EINVAL),
                "a directory is not mapped"
            );
            // A sparse file larger than the window.
            let big = dir.path().join("big");
            File::create(&big)
                .unwrap()
                .set_len(WINDOW_LEN as u64)
                .unwrap();
            assert_eq!(
                maps.map(0, "big".into(), File::open(&big).unwrap()).err(),
                Some(errno::EFBIG)
            );
            assert_eq!(maps.live(), 0);
            assert!(!maps.used());
        }
    }
}

#[cfg(not(all(target_os = "linux", target_arch = "x86_64")))]
mod imp {
    use std::fs::File;

    /// What `fs_map` answers.
    pub(crate) struct Mapped {
        pub slot: u32,
        pub ctl_len: u64,
        pub off: u64,
        pub reserve: u64,
    }

    /// Files are not mapped on this platform: there is never one of these.
    pub(crate) struct FileMaps(std::convert::Infallible);

    impl FileMaps {
        pub(crate) fn new() -> Option<Self> {
            None
        }
        pub(crate) fn used(&self) -> bool {
            match self.0 {}
        }
        pub(crate) fn live(&self) -> usize {
            match self.0 {}
        }
        pub(crate) fn failed(&self) -> bool {
            match self.0 {}
        }
        pub(crate) fn reset(&self) {
            match self.0 {}
        }
        pub(crate) fn map(&self, _: i32, _: String, _: File) -> Result<Mapped, i32> {
            match self.0 {}
        }
        pub(crate) fn unmap(&self, _: i32) -> bool {
            match self.0 {}
        }
        pub(crate) fn refresh(&self, _: i32, _: Option<&File>) -> Result<(), i32> {
            match self.0 {}
        }
        pub(crate) fn wrote(&self, _: i32, _: &str) {
            match self.0 {}
        }
        pub(crate) fn replacing(&self, _: Option<&File>) {
            match self.0 {}
        }
        pub(crate) fn shrinking(&self, _: u64) {
            match self.0 {}
        }
        pub(crate) fn sized(&self, _: Option<u64>) {
            match self.0 {}
        }
    }
}

pub(crate) use imp::FileMaps;

/// Whether this host can map files into a guest at all.
pub(crate) fn supported() -> bool {
    cfg!(all(target_os = "linux", target_arch = "x86_64"))
        && !(cfg!(feature = "mshv") && std::path::Path::new("/dev/mshv").exists())
}
