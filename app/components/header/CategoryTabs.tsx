"use client";

import { useEffect, useRef, useState } from "react";
import { useProducts } from "@/app/state/Products";
import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";
import { ProductCategory } from "@/app/types/PizzaProduct";

export type CategoryItem = {
  id: ProductCategory;
  label: string;
};

export const CATEGORIES: CategoryItem[] = [
  { id: "all", label: "Все" },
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

export default function CategoryTabs() {
  const selectedCategory = useProducts((s) => s.selectedCategory);
  const setCategory = useProducts((s) => s.setSelectedCategory);

  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Закрытие при клике вне
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  // Закрытие по Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const current =
    CATEGORIES.find((c) => c.id === selectedCategory) ?? CATEGORIES[0];

  return (
    <>
      {/* ===== МОБИЛЬНЫЙ DROPDOWN (< md) ===== */}
      <div ref={dropdownRef} className="relative md:hidden pt-6">
        <div className="flex gap-3 items-center">
          <p className="text-(--text) text-xl">Разделы :</p>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex items-center justify-between px-6 py-1 rounded border border-(--text-muted)/40 text-(--text)"
          >
            <span>{current.label}</span>
            <ChevronDown
              className={`w-5 h-5 transition-transform ${
                open ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        {open && (
          <ul className="absolute z-50 mt-2 w-full rounded-xl border border-(--text-muted)/40 bg-(--background) shadow-lg overflow-hidden">
            {CATEGORIES.map((category) => (
              <li
                key={category.id}
                onClick={() => {
                  setCategory(category.id);
                  setOpen(false);
                }}
                className={`px-4 py-3 cursor-pointer transition-colors ${
                  category.id === selectedCategory
                    ? "text-(--btn-color) bg-white/5"
                    : "text-(--text) hover:bg-white/5"
                }`}
              >
                {category.label}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* ===== ДЕСКТОП: ГОРИЗОНТАЛЬНЫЙ СПИСОК (>= md) ===== */}
      <ul className="hidden md:flex gap-3 xl:gap-5 border-b-2 border-(--text-muted)/60 pt-6 md:pt-10 pb-4 overflow-x-auto whitespace-nowrap scrollbar-hide">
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
    </>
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
