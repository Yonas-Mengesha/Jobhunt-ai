import { create } from 'zustand';

export const useSidebarStore = create((set) => ({
  open:   true,
  toggle: () => set((state) => ({ open: !state.open })),
  close:  () => set({ open: false }),
  openSidebar: () => set({ open: true }),
}));