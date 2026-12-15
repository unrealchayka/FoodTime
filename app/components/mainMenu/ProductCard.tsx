"use client";
import { useCart } from "@/app/state/Cart";
import { Product } from "@/app/state/Products";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import Image from "next/image";

export default function ProductCard(product: Product) {
  const addToCart = useCart((state) => state.addToCart);
  const quantity = useCart(
    (state) => state.cart.find((item) => item.id === product.id)?.quantity ?? 0,
  );

  return (
    <div className="bg-(--background-second) rounded-xl flex flex-col items-center  pb-6 w-80 sm:w-100 md:w-70 lg:w-90 relative mb-30 lg:mb-40">
      <div className="w-40 h-40 md:w-48 md:h-48 xl:w-56 xl:h-56 flex justify-center items-center overflow-hidden rounded-full -translate-y-1/2 absolute top-0">
        <Image
          src={product.image}
          className="w-full h-full object-cover relative"
          fill
          loading="eager"
          sizes="(max-width: 768px) 200px, (max-width: 1280px) 400px, 400px"
          alt={product.title}
        />
      </div>

      <div className="pt-40 flex flex-col gap-2 items-center w-full px-4">
        <h2 className="text-lg md:text-xl text-center text-(--text) line-clamp-2 h-14">
          {product.title}
        </h2>
        <p className="block text-sm md:text-base text-(--btn-color) my-3 border border-(--btn-color) rounded-sm px-3 py-0.5">
          {product.category}
        </p>
      </div>

      <div className="flex gap-4 justify-center w-full px-6 mt-10 mb-5">
        <p className="text-xl md:text-2xl text-(--text-muted)">$ {product.price}</p>
        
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