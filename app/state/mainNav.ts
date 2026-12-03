import { create } from 'zustand';
import { persist } from 'zustand/middleware';


interface State {
  activeId: number 
  setActiveId: (activeId: number) => void
}

export const useMainNavStore = create<State>()((set) => ({
  activeId: 0,
  setActiveId: (activeId: number) => set({ activeId: activeId }),
}))