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
      className="group bg-(--background-second) max-w-73 rounded flex flex-col transition-colors hover:border-(--btn-color)/60 cursor-pointer"
    >
      <div className="flex flex-col px-2 justify-center h-10">
        <div className="flex justify-between items-center gap-1">
          <h3 className="text-sm text-(--text)">{title}</h3>

          <p className="text-sm text-(--btn-color) font-semibold">{price}₽</p>
        </div>
      </div>
      <div className="relative bg-black/20">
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
    </div>
  );
}
