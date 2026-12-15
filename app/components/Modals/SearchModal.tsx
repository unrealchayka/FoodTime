"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { useProducts } from "@/app/state/Products";
import { Product } from "@/app/types/PizzaProduct";

interface SearchModalProps {
  /** Клик по результату */
  onSelect?: (product: Product) => void;
}

export default function SearchModal({ onSelect }: SearchModalProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const products = useProducts((s) => s.products);
  const setSearchQuery = useProducts((s) => s.setSearchQuery);

  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Фокус на инпут при открытии
  useEffect(() => {
    if (open) {
      // небольшая задержка, чтобы DOM успел смонтироваться
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  // Сброс запроса при закрытии
  useEffect(() => {
    if (!open) {
      setQuery("");
      setSearchQuery("");
    }
  }, [open, setSearchQuery]);

  // Закрытие по Escape + блокировка скролла
  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  // Поиск
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter((p) => p.title.toLowerCase().includes(q))
      .slice(0, 8); // ограничим вывод
  }, [query, products]);

  const handleChange = (value: string) => {
    setQuery(value);
    setSearchQuery(value);
  };

  const handleSelect = (product: Product) => {
    onSelect?.(product);
    setOpen(false);
  };

  return (
    <>
      {/* Иконка-триггер */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Поиск"
        className="flex items-center justify-center"
      >
        <Search
          className="text-(--text) hover:text-(--btn-color) transition-colors cursor-pointer shrink-0"
          size={20}
        />
      </button>

      {/* Модалка */}
      {open && (
        <div
          className="fixed inset-0 z-100 flex items-start justify-center bg-black/60 backdrop-blur-sm p-4 pt-20"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            ref={panelRef}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-(--background) border border-(--text-muted)/40 rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Поле ввода */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-(--text-muted)/30">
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
                onClick={() => setOpen(false)}
                aria-label="Закрыть"
                className="text-(--text-muted) hover:text-(--text) transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Результаты */}
            <div className="max-h-[60vh] overflow-y-auto">
              {query.trim() && results.length === 0 && (
                <p className="p-6 text-center text-(--text-muted)">
                  Ничего не найдено
                </p>
              )}

              {!query.trim() && (
                <p className="p-6 text-center text-(--text-muted)">
                  Начните вводить название...
                </p>
              )}

              {results.length > 0 && (
                <ul className="divide-y divide-(--text-muted)/20">
                  {results.map((product) => (
                    <li key={product.id}>
                      <button
                        type="button"
                        onClick={() => handleSelect(product)}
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
      )}
    </>
  );
}