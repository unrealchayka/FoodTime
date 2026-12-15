"use client";

import { selectTotalItems, useCart, useCartWindow } from "@/app/state/Cart";
import { useProducts } from "@/app/state/Products";
import { ProductCategory } from "@/app/types/PizzaProduct";
import { header } from "framer-motion/client";
import { Search, ShoppingCart } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import React, { useState } from "react";

export type CategoryItem = {
  id: ProductCategory;
  label: string;
};

export const CATEGORIES: CategoryItem[] = [
  {id: "all", label: "Все" },
  { id: "pizza", label: "Пиццы" },
  { id: "combo", label: "Комбо" },
  { id: "roman-pizza", label: "Римские пиццы" },
  { id: "snacks", label: "Закуски" },
  { id: "lunch", label: "Обеды" },
  { id: "coffee-tea", label: "Кофе и чай" },
  // --- из выпадающего меню «Ещё» ---
  { id: "drinks", label: "Напитки" },
  { id: "breakfast", label: "Завтраки" },
  { id: "desserts", label: "Десерты" },
  { id: "kids", label: "Любят дети" },
  { id: "sauces", label: "Соусы" },
  { id: "merch", label: "Мерч" },
];

export default function Header() {
  const cartItems = useCart((state) => state);
  const setCategory = useProducts((state) => state.setSelectedCategory);
  const selectedCategory = useProducts((state) => state.selectedCategory);

  const [inputValue, setInputValue] = useState("");

  const countCart = selectTotalItems(cartItems);
  const toggle = useCartWindow((state) => state.toggle);

  return (
    <header>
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
          <p className="text-base text-(--text-muted)">Tuesday, 2 Feb 2026</p>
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
      <ul className="flex gap-3 xl:gap-5 border-b-2 border-(--text-muted)/60 pt-6 md:pt-10 pb-4 overflow-x-auto whitespace-nowrap scrollbar-hide">
        {CATEGORIES.map((category) => (
          <li
            key={category.id}
            onClick={() => setCategory(category.id)}
            className={`relative text-lg md:text-xl cursor-pointer transition-colors pb-2 ${
              category.id === selectedCategory
                ? "text-(--btn-color)"
                : "text-(--text)"
            }`}
          >
            {category.label}
            {category.id === selectedCategory && <Line />}
          </li>
        ))}
      </ul>
    </header>
  );
}

function Line() {
  return (
    <motion.div
      layoutId="mainNav"
      className="absolute bottom-0 left-0 w-full h-1 rounded-full bg-(--btn-color)"
    ></motion.div>
  );
}
