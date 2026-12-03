import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Product } from "./Products";

interface CartInterface {
  isOpen: boolean;
  toggle: () => void;
  open: () => void;
  close: () => void;
}

export interface CartItem extends Product {
  quantity: number;
}

interface CartState {
  cart: CartItem[];
  countCart: number;
  addToCart: (product: Product, type?: "plus" | "minus") => void;
  removeFromCart: (id: number) => void;
  decreaseQuantity: (id: number) => void;
  clearCart: () => void;
}

export const useCartWindow = create<CartInterface>()((set) => ({
  isOpen: false,
  toggle: () => set((state) => ({ isOpen: !state.isOpen })),
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
}));

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      cart: [],
      countCart: 0,

      addToCart: (product, type = "plus") =>
        set((state) => {
          const existing = state.cart.find((item) => item.id === product.id);

          if (!existing) {
            if (type === "minus") return {};
            return { cart: [...state.cart, { ...product, quantity: 1 }] };
          }

          // --- "minus" ---
          if (type === "minus") {
            if (existing.quantity <= 1) {
              // при нуле — удаляем объект целиком
              return {
                cart: state.cart.filter((item) => item.id !== product.id),
              };
            }
            return {
              cart: state.cart.map((item) =>
                item.id === product.id
                  ? { ...item, quantity: item.quantity - 1 }
                  : item,
              ),
            };
          }

          // --- "plus" (по умолчанию) ---
          return {
            cart: state.cart.map((item) =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item,
            ),
          };
        }),

      removeFromCart: (id) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.id !== id),
        })),

      decreaseQuantity: (id) =>
        set((state) => {
          const existing = state.cart.find((item) => item.id === id);
          if (!existing) return {};

          if (existing.quantity === 1) {
            return { cart: state.cart.filter((item) => item.id !== id) };
          }

          return {
            cart: state.cart.map((item) =>
              item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
            ),
          };
        }),

      clearCart: () => set({ cart: [] }),
    }),
    { name: "cart-storage", version: 1 },
  ),
);

export const selectTotalPrice = (state: CartState) =>
  state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

export const selectTotalItems = (state: CartState) =>
  state.cart.reduce((sum, item) => sum + item.quantity, 0);
