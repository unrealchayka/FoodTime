"use client";

import Image from "next/image";
import { Minus, Plus } from "lucide-react";
import { useCart } from "@/app/state/Cart";
import type { Product, ProductCategory } from "@/app/types/PizzaProduct";

interface ProductCardProps {
  id: string;
  title: string;
  category: ProductCategory;
  image: string;
  price: number;
  /** Для LCP: первые 4 карточки грузим eager */
  index?: number;
  /** Клик по карточке (например, открыть модалку товара) */
  onClick?: (id: string) => void;
}

export default function ProductCard({
  id,
  title,
  category,
  image,
  price,
  index = 0,
  onClick,
}: ProductCardProps) {
  const addToCart = useCart((s) => s.addToCart);
  const quantity =
    useCart((s) => s.cart.find((i) => i.id === id)?.quantity) ?? 0;

  // Для addToCart нужен объект Product
  const product: Product = {
    id,
    title,
    image,
    price,
    category,
  };

  const isAboveFold = index < 4;

  return (
    <div
      onClick={() => onClick?.(id)}
      className="group bg-(--background-second) h-full rounded-2xl border border-white/10 overflow-hidden flex flex-col transition-colors hover:border-(--btn-color)/60 cursor-pointer"
    >
      {/* Картинка */}
      <div className="relative w-full aspect-square bg-black/20">
        <Image
          src={image}
          alt={title}
          width={292}
          height={292}
          className="object-center transition-transform duration-300 group-hover:scale-105"
          loading={isAboveFold ? "eager" : "lazy"}
          priority={isAboveFold}
        />
      </div>

      {/* Контент */}
      <div className="flex flex-col gap-2 p-4 flex-1">
        <div className="flex justify-between gap-1">
          <h3 className="text-sm text-(--text) line-clamp-2 min-h-12">
            {title}
          </h3>

          <p className="text-sm text-(--btn-color) font-semibold">
            {price}₽
          </p>
        </div>
        <div className=" flex items-center justify-between gap-3">
          {/* Контрол количества */}
          {quantity > 0 ? (
            <div className="flex items-center gap-2 border border-white/30 rounded-xl px-1">
              <button
                type="button"
                aria-label="Уменьшить"
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(product, "minus");
                }}
                className="p-1.5 cursor-pointer text-red-400/80 hover:text-red-400 transition-colors"
              >
                <Minus size={16} />
              </button>

              <span className="text-(--text) min-w-5 text-center">
                {quantity}
              </span>

              <button
                type="button"
                aria-label="Увеличить"
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(product, "plus");
                }}
                className="p-1.5 cursor-pointer text-(--green-color, #65d46b) hover:opacity-80 transition-opacity"
              >
                <Plus size={16} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                addToCart(product, "plus");
              }}
              className="px-3 py-1.5 rounded-xl border border-white/30 text-(--text) text-sm hover:border-(--btn-color) hover:text-(--btn-color) transition-colors cursor-pointer"
            >
              В корзину
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
