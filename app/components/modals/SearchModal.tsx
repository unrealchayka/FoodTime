"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { useProducts } from "@/app/state/Products";
import { Product } from "@/app/types/PizzaProduct";
import { useModal } from "@/app/state/Modal";

export default function SearchModal() {
  const close = useModal((state) => state.close);
  const open = useModal((state) => state.open);

  const [query, setQuery] = useState("");

  const products = useProducts((s) => s.products);
  const setSearchQuery = useProducts((s) => s.setSearchQuery);

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setTimeout(() => inputRef.current?.focus(), 50);
  }, []);

  // Сброс запроса при закрытии
  function clearData() {
    setQuery("");
    setSearchQuery("");
    close();
  }

  // Поиск
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products.filter((p) => p.title.toLowerCase().includes(q));
  }, [query, products]);

  const handleChange = (value: string) => {
    setQuery(value);
    setSearchQuery(value);
  };

  return (
    <div className="sm:pt-[10dvh] w-full flex justify-center">
      <div
        className="flex flex-col w-full max-w-2xl max-h-dvh sm:max-h-[80dvh] sm:rounded-lg border border-(--text)/50 bg-(--background) overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Шапка: не скроллится */}
        <div className="flex w-full items-center gap-3 px-4 py-3 border-b border-(--text-muted)/30 shrink-0">
          <Search className="text-(--text-muted) shrink-0" size={20} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="Введите название продукта..."
            className="flex-1 bg-transparent text-(--text) outline-none text-base md:text-lg placeholder:text-(--text-muted)"
          />
          <button
            type="button"
            onClick={clearData}
            aria-label="Закрыть"
            className="text-(--text-muted) hover:text-(--text) transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Результаты: скроллятся */}
        <div className="flex-1 min-h-0 overflow-y-auto">
          {query.trim() && results.length === 0 && (
            <p className="p-6 text-center text-xl text-(--text-muted)">
              Ничего не найдено
            </p>
          )}

          {!query.trim() && (
            <p className="p-6 text-center text-xl text-(--text-muted)">
              Начните вводить название...
            </p>
          )}

          {results.length > 0 && (
            <ul className="divide-y divide-(--text-muted)/20 w-full">
              {results.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() => open("product", { productId: product.id })}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors text-left"
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-12 h-12 rounded-lg object-cover shrink-0"
                      draggable={false}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-(--text) truncate">{product.title}</p>
                      <p className="text-sm text-(--text-muted)">
                        {product.category}
                      </p>
                    </div>
                    <p className="text-(--btn-color) font-medium shrink-0">
                      {product.price} ₽
                    </p>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
