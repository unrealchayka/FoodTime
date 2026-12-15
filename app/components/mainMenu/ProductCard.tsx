"use client";
import { useCart } from "@/app/state/Cart";
import { Product } from "@/app/types/PizzaProduct";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import Image from "next/image";

export default function ProductCard(product: Product) {
  const addToCart = useCart((state) => state.addToCart);
  const quantity = useCart(
    (state) => state.cart.find((item) => item.id === product.id)?.quantity ?? 0,
  );

  return (
    <div className="bg-(--background-second) w-72 mx-auto min-[600px]:w-full rounded-xl flex flex-col items-center relative">
      <div className="w-50 xl:w-56 xl:h-56 rounded-full -translate-y-1/2 absolute top-0">
        <Image
          src={product.image}
          width={292}
          height={292}
          alt={product.title}
        />
      </div>

      <div className="pt-35 flex flex-col gap-2 items-center w-full px-4">
        <h2 className="text-xl text-center text-(--text) line-clamp-2 h-14">
          {product.title}
        </h2>
      </div>

      <div className="flex gap-4 justify-center w-full px-6 mt-10 mb-5">
        <p className="text-xl md:text-2xl text-(--text)">{product.price}</p>
        
        <AnimatePresence mode="wait" initial={false}>
          {quantity >= 1 ? (
            <motion.div
              key="counter"
              layout="position"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-4"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={quantity}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="text-(--btn-color) text-2xl w-6 text-center tabular-nums"
                >
                  {quantity}
                </motion.div>
              </AnimatePresence>

              <div className="border border-(--btn-color) bg-(--btn-color)/20 rounded px-1.5 md:px-2 flex items-center gap-1 md:gap-2">
                <button
                  type="button"
                  onClick={() => addToCart(product, "plus")}
                  className="cursor-pointer flex justify-center items-center p-1 text-(--green)"
                >
                  <Plus size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => addToCart(product, "minus")}
                  className="cursor-pointer flex justify-center items-center"
                >
                  <Minus size={18} className="text-red-500/60" />
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.button
              key="add"
              layout="position"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.2 }}
              type="button"
              onClick={() => addToCart(product, "plus")}
              className="cursor-pointer flex justify-center items-center border text-sm md:text-base text-(--text-muted) hover:bg-(--btn-color)/60 transition-colors font-bold border-(--btn-color) rounded px-3 md:px-4"
            >
              Добавить
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}