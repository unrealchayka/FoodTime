import { create } from "zustand";

export type ModalState =
  | { type: "search"; payload: null }
  | { type: "cart"; payload: null }
  | { type: "product"; payload: { productId: string } }
  | { type: null; payload: null };

type ModalActions = {
  open: {
    (type: "search"): void;
    (type: "cart"): void;
    (type: "product", payload: { productId: string }): void;
  };
  close: () => void;
};

export const useModal = create<ModalState & ModalActions>((set) => ({
  type: null,
  payload: null,

  // Реализация шире, чем перегрузки — это допустимо
  open: ((type: string, payload?: unknown) =>
    set({ type, payload: payload ?? null } as ModalState)) as ModalActions["open"],

  close: () => set({ type: null, payload: null }),
}));