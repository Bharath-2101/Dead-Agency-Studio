import { create } from "zustand";

const useStore = create((set) => ({
  hamburgerClick: false,
  changeHamburgerClick: () =>
    set((state) => ({ hamburgerClick: !state.hamburgerClick })),
  currentPage: "HOME",
  changeCurrentPage: (newPage) => set(() => ({ currentPage: newPage })),
}));

export default useStore;
