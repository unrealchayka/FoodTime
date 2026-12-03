import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Category =
  | "All"
  | "Hot Dishes"
  | "Cold Dishes"
  | "Soup"
  | "Grill"
  | "Appetizer"
  | "Dessert";

export interface Product {
  id: number;
  title: string;
  image: string;
  price: number;
  quantity?: number;
  category: Category;
}

interface State {
  products: Product[];
  searchQuery: string;
  selectedCategory: Category;

  // CRUD методы
  addProduct: (product: Omit<Product, "id">) => void;
  updateProduct: (id: number, updatedProduct: Partial<Product>) => void;
  deleteProduct: (id: number) => void;
  getProductById: (id: number) => Product | undefined;

  setSearchQuery: (query: string) => void;
  setCategory: (category: Category) => void;
}

const initialProducts: Product[] = [
  // --- Hot Dishes ---
  {
    id: 1,
    title: "Spicy seasoned seafood noodles",
    image: "/image1.jpg",
    price: 2.29,
    category: "Hot Dishes",
  },
  {
    id: 2,
    title: "Salted Pasta with mushroom sauce",
    image: "/image2.jpg",
    price: 2.69,
    category: "Hot Dishes",
  },
  {
    id: 3,
    title: "Hot spicy fried rice with omelet",
    image: "/image5.jpg",
    price: 3.49,
    category: "Hot Dishes",
  },
  {
    id: 4,
    title: "Spicy instant noodle with special omelette",
    image: "/image6.jpg",
    price: 3.59,
    category: "Hot Dishes",
  },
  {
    id: 5,
    title: "Grilled beef skewers with peppers",
    image: "/image3.jpg",
    price: 4.49,
    category: "Grill",
  },
  {
    id: 6,
    title: "Charcoal grilled chicken wings",
    image: "/image4.jpg",
    price: 3.99,
    category: "Grill",
  },

  // --- Soup ---
  {
    id: 7,
    title: "Beef dumpling in hot and sour soup",
    image: "/image3.jpg",
    price: 2.99,
    category: "Soup",
  },
  {
    id: 8,
    title: "Healthy noodle with spinach leaf",
    image: "/image4.jpg",
    price: 3.99,
    category: "Soup",
  },
  {
    id: 9,
    title: "Spicy seafood tom yum soup",
    image: "/image1.jpg",
    price: 3.29,
    category: "Soup",
  },

  // --- Cold Dishes ---
  {
    id: 10,
    title: "Cold sesame noodles with cucumber",
    image: "/image2.jpg",
    price: 2.59,
    category: "Cold Dishes",
  },
  {
    id: 11,
    title: "Chilled tofu with soy dressing",
    image: "/image5.jpg",
    price: 2.19,
    category: "Cold Dishes",
  },
  {
    id: 12,
    title: "Fresh garden salad with vinaigrette",
    image: "/image6.jpg",
    price: 2.89,
    category: "Cold Dishes",
  },

  // --- Appetizer ---
  {
    id: 13,
    title: "Crispy spring rolls",
    image: "/image1.jpg",
    price: 1.99,
    category: "Appetizer",
  },
  {
    id: 14,
    title: "Steamed dumplings with dipping sauce",
    image: "/image2.jpg",
    price: 2.49,
    category: "Appetizer",
  },
  {
    id: 15,
    title: "Garlic bread with herbs",
    image: "/image3.jpg",
    price: 1.79,
    category: "Appetizer",
  },

  // --- Dessert ---
  {
    id: 16,
    title: "Mango sticky rice",
    image: "/image4.jpg",
    price: 3.49,
    category: "Dessert",
  },
  {
    id: 17,
    title: "Chocolate lava cake",
    image: "/image5.jpg",
    price: 3.99,
    category: "Dessert",
  },
  {
    id: 18,
    title: "Green tea ice cream",
    image: "/image6.jpg",
    price: 2.79,
    category: "Dessert",
  },
];

export const useProducts = create<State>()(
  persist(
    (set, get) => ({
      products: initialProducts,
      searchQuery: "",
      selectedCategory: "All",

      // CREATE
      addProduct: (newProduct) =>
        set((state) => {
          const nextId =
            state.products.length > 0
              ? Math.max(...state.products.map((p) => p.id)) + 1
              : 1;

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

      // READ (Single item)
      getProductById: (id) => {
        return get().products.find((product) => product.id === id);
      },

      setSearchQuery: (query) => set({ searchQuery: query }),
      setCategory: (category = "All") => set({ selectedCategory: category }),
    }),
    {
      name: "products-storage",
      partialize: (state) => ({
        products: state.products,
        selectedCategory: state.selectedCategory,
      }),
    },
  ),
);
