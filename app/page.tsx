"use client";
import { motion } from "framer-motion";
import { useMainNavStore } from "./state/mainNav";
import MainMenu from "./components/mainMenu/MainMenu";
import { Category, useProducts } from "./state/Products";
import { useEffect, useState } from "react";
import { useDebounce } from "./components/hooks/useDebounce";
import Loader from "./components/loader/Loader";
import { Search, ShoppingCart } from "lucide-react";
import { selectTotalItems, useCart, useCartWindow } from "./state/Cart";
import Link from "next/link";

export const categories: Category[] = [
  "All",
  "Hot Dishes",
  "Cold Dishes",
  "Soup",
  "Grill",
  "Appetizer",
  "Dessert",
];

export default function Home() {
  const setSearchQuery = useProducts((state) => state.setSearchQuery);
  const selectedCategory = useProducts((state) => state.selectedCategory);
  const setCategory = useProducts((state) => state.setCategory);

  const isOpen = useCartWindow((state) => state.isOpen);
  const toggle = useCartWindow((state) => state.toggle);

  const [inputValue, setInputValue] = useState("");
  const debouncedValue = useDebounce(inputValue, 500);
  const [isLoading, setIsLoading] = useState(false);

  const cartItems = useCart((state) => state);
  const countCart = selectTotalItems(cartItems);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setSearchQuery(debouncedValue);
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [debouncedValue, setSearchQuery]);

  return (
    <div
      className="container m-auto pl-4 md:pl-30 md:pt-10 pr-4 md:pr-10 py-5 w-full"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2 md:gap-3">
        <div className="flex-1 w-full">
          <Link href="/" className="inline-flex items-center gap-3 mb-2">
            <div className="w-11 h-11 rounded-xl bg-(--btn-color) flex items-center justify-center text-(--background) font-black text-xl">
              F
            </div>
            <span className="text-2xl font-bold text-(--text)">
              Food<span style={{ color: "var(--btn-color)" }}>Time</span>
            </span>
          </Link>
          <p className="text-base text-(--text-muted)">
            Tuesday, 2 Feb 2026
          </p>
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
          <div className="relative flex gap-2 items-center flex-1 md:flex-initial">
            <Search
              className="text-(--text) hover:text-(--btn-color) transition-colors cursor-pointer shrink-0"
              size={20}
            />
            <input
              id="main-search"
              name="main-search"
              type="text"
              className="w-full md:w-70 px-3 py-1 outline-none border-b text-(--btn-color) transition-colors border-b-(--text-muted)/70 focus:outline-none focus:border-b-(--text) focus:ring-0 text-sm md:text-base"
              placeholder="Search for food..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
          </div>

          {/* Корзина */}
          <div className="relative shrink-0">
            <ShoppingCart
              className="text-(--text) hover:text-(--btn-color) transition-colors cursor-pointer"
              onClick={toggle}
              size={26}
            />
            {countCart > 0 && (
              <p className="w-5 h-5 text-xs font-bold absolute -top-2 -right-3 bg-(--btn-color) text-(--background) rounded-full flex items-center justify-center">
                {countCart}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Категории: горизонтальный скролл на мобилке, обычный список на десктопе */}
      <ul className="flex gap-6 xl:gap-15 border-b-2 border-(--text-muted)/60 pt-6 md:pt-10 pb-4 overflow-x-auto whitespace-nowrap scrollbar-hide">
        {categories.map((category) => (
          <li
            onClick={() => setCategory(category)}
            key={category}
            className={`relative text-lg md:text-xl cursor-pointer transition-colors pb-2 ${
              category === selectedCategory
                ? "text-(--btn-color)"
                : "text-(--text)"
            }`}
          >
            {category}
            {category === selectedCategory && <Line />}
          </li>
        ))}
      </ul>

      <div className="flex justify-between items-center">
        <h1 className="text-2xl md:text-[30px] mb-10 py-6 md:py-10 text-(--text)">
          Choice Dishes
        </h1>
      </div>

      {isLoading ? (
        <div className="w-full flex justify-center py-10 md:py-20">
          <Loader />
        </div>
      ) : (
        <MainMenu />
      )}
    </div>
  );
}

function Line() {
  return (
    <motion.div
      layoutId="mainNav"
      // Абсолютное позиционирование для линии под текстом, чтобы не зависеть от переносов
      className="absolute bottom-0 left-0 w-full h-1 rounded-full bg-(--btn-color)"
    ></motion.div>
  );
}
