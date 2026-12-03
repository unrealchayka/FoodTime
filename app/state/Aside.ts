import { create } from 'zustand';
import { persist } from 'zustand/middleware';


interface State {
  activeId: number | undefined
  setActiveId: (activeId: number) => void
}

export const useAsideBtnStore = create<State>()((set) => ({
  activeId: undefined,
  setActiveId: (activeId: number) => set({ activeId: activeId }),
}))