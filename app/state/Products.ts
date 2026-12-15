import { create } from "zustand";
import { persist } from "zustand/middleware";
import { PizzaProduct } from "../data/PizzaProduct";
import { Product, ProductCategory } from "../types/PizzaProduct";

type State = {
  products: Product[];
  searchQuery: string;
  selectedCategory: ProductCategory | "all";

  addProduct: (newProduct: Omit<Product, "id">) => void;
  updateProduct: (id: string, updatedFields: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  getProductById: (id: string) => Product | undefined;

  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: ProductCategory | "all") => void;
};

export const useProducts = create<State>()(
  persist(
    (set, get) => ({
      products: PizzaProduct,
      searchQuery: "",
      selectedCategory: "all",

      // CREATE — id теперь строка (crypto.randomUUID или timestamp)
      addProduct: (newProduct) =>
        set((state) => {
          const nextId =
            typeof crypto !== "undefined" && "randomUUID" in crypto
              ? crypto.randomUUID()
              : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

          return {
            products: [...state.products, { ...newProduct, id: nextId }],
          };
        }),

      // UPDATE
      updateProduct: (id, updatedFields) =>
        set((state) => ({
          products: state.products.map((product) =>
            product.id === id ? { ...product, ...updatedFields } : product,
          ),
        })),

      // DELETE
      deleteProduct: (id) =>
        set((state) => ({
          products: state.products.filter((product) => product.id !== id),
        })),

      // READ (single)
      getProductById: (id) => get().products.find((p) => p.id === id),

      setSearchQuery: (query) => set({ searchQuery: query }),
      setSelectedCategory: (category) => set({ selectedCategory: category }),
    }),
    {
      name: "products-storage",
      partialize: (state) => ({
        products: state.products,
      }),
    },
  ),
);
