import { create } from "zustand";
import { persist } from "zustand/middleware";

interface State {
  isActive: boolean;
  toggle: () => void;
  close: () => void; // <-- Добавили метод закрытия
}

export const useOrderBtnStore = create<State>()(
  // Если тебе не нужно сохранять состояние окна между перезагрузками, 
  // persist можно убрать (обычно для модалок он не нужен).
  persist(
    (set) => ({
      isActive: false,
      toggle: () => set((state) => ({ isActive: !state.isActive })),
      close: () => set({ isActive: false }), // <-- Реализация
    }),
    {
      name: "order-window-storage", // Имя ключа в localStorage
    }
  )
);