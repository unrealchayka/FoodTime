import React from "react";
import Image from "next/image";
import { Trash2 } from "lucide-react";

interface Props {
  title: string;
  price: string;
  comment: string;
  count: number;
  image: string;
}

export default function OrderItem({ title, price, comment, count, image }: Props) {
  return (
    <div className="flex gap-3 bg-(--btn-color)/10 p-3 md:p-4 rounded-xl">
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-2 md:mb-3">
          <div className="w-12 h-12 md:w-15 md:h-15 relative shrink-0">
            <Image
              src="/image1.jpg"
              className="rounded-full object-cover"
              fill
              alt={title || "Product"}
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm md:text-base text-(--text) truncate font-medium">Pizza title</p>
            <p className="text-xs md:text-base text-(--text-muted)">$ 2.9</p>
          </div>
          <div className="text-xl md:text-2xl font-bold text-(--text)">{count}</div>
        </div>
        <div className="flex items-center gap-3 md:gap-5">
          <input
            type="text"
            className="w-full px-2 md:px-3 py-1 text-sm md:text-base outline-none border-b text-(--text) transition-colors border-b-(--text)/40 focus:outline-none focus:border-b-(--text) focus:ring-0 bg-transparent"
            placeholder="Order note..."
          />
          <Trash2 className="text-(--btn-color) cursor-pointer hover:text-red-500 transition-colors shrink-0" size={18} />
        </div>
      </div>
    </div>
  );
}