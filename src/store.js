import { create } from 'zustand'

export const useMuseum = create((set) => ({
  started: false,
  locked: false,
  focusedId: null,
  activeId: null,
  seen: [],

  start: () => set({ started: true }),
  setLocked: (locked) => set({ locked }),
  setFocused: (focusedId) => set((s) => (s.focusedId === focusedId ? s : { focusedId })),
  open: (id) =>
    set((s) => ({
      activeId: id,
      seen: s.seen.includes(id) ? s.seen : [...s.seen, id],
    })),
  close: () => set({ activeId: null }),
}))
