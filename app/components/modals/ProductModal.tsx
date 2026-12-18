"use client";

import { useEffect, useMemo } from "react";
import { Minus, Plus, X } from "lucide-react";
import Image from "next/image";
import { useProducts } from "@/app/state/Products";
import { useModal } from "@/app/state/Modal";
import ProductSlider from "../sliders/ProductSlider";
import { AnimatePresence } from "framer-motion";
import { motion } from "motion/react";
import { useCart } from "@/app/state/Cart";

interface ProductModalProps {
  productId: string;
}

export default function ProductModal({ productId }: ProductModalProps) {
  const close = useModal((s) => s.close);

  const addToCart = useCart((state) => state.addToCart);
  const quantity = useCart(
    (state) => state.cart.find((item) => item.id === productId)?.quantity ?? 0,
  );

  const products = useProducts((s) => s.products);

  const product = useMemo(
    () => products.find((p) => p.id === productId),
    [products, productId],
  );

  // Похожие товары: та же категория, кроме текущего, до 10 штук
  const similar = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 10);
  }, [products, product]);

  // Если товар не найден — закрываем модалку
  useEffect(() => {
    if (!product) close();
  }, [product, close]);

  if (!product) return null;

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="fixed inset-0 flex flex-col justify-between top-[50%] overflow-y-auto left-[50%] z-100 translate-[-50%] w-full h-dvh sm:w-[95vw] sm:h-[95vh] lg:min-w-190 max-w-7xl sm:rounded-md p-2 sm:border border-(--text)/50 bg-(--background) shadow-2xl"
    >
      {/* Кнопка закрытия */}
      <button
        type="button"
        onClick={close}
        aria-label="Закрыть"
        className="absolute right-3 top-3  z-10 p-1 rounded-full bg-(--background)/80 text-(--text-muted) hover:text-(--text) transition-colors"
      >
        <X size={22} />
      </button>

      <div className="flex flex-col md:flex-row gap-1 md:gap-4 md:border-b-(--text)/50 md:border-b md:pb-4">
        <Image
          src={product.image}
          width={292}
          height={292}
          alt={product.title}
          className="rounded max-w-72 mx-auto sm:mx-0"
          draggable={false}
        />

        <div className="flex flex-col md:gap-3 flex-1 min-w-0">
          <div className="flex justify-between gap-3 pb-2 md:pb-0 border-b border-(--text)/50 md:border-0 md:justify-start">
            <h2 className="text-xl md:text-3xl lg:text-3xl text-(--text) font-medium">
              {product.title}
            </h2>

            <p className="text-xl md:text-2xl lg:text-3xl text-(--btn-color) font-semibold">
              {product.price} ₽
            </p>
          </div>

          {/* Бейджи */}
          <div className="flex flex-wrap gap-2 mt-3 ">
            {product.badge && (
              <span className="inline-block px-3 py-1 rounded-full text-xs bg-(--btn-color)/20 text-(--btn-color) border border-(--btn-color)/40">
                {product.badge}
              </span>
            )}

            {product.new && (
              <span className="inline-block px-3 py-1 rounded-full text-xs bg-green-500/20 text-green-400 border border-green-500/40">
                Новинка
              </span>
            )}

            {product.action && (
              <span className="inline-block px-3 py-1 rounded-full text-xs bg-red-500/20 text-red-400 border border-red-500/40">
                Акция
              </span>
            )}

            <AnimatePresence mode="wait" initial={false}>
              {quantity >= 1 ? (
                <motion.div
                  key="counter-detailproduct"
                  layout="position"
                  initial={{ opacity: 0}}
                  animate={{ opacity: 1}}
                  exit={{ opacity: 0}}
                  transition={{ duration: 0.2 }}
                  className="flex h-8 relative gap-4"
                >
              
                  <div className="border border-(--btn-color) bg-(--btn-color)/10 rounded px-1.5 md:px-2 flex items-center justify-between gap-1 md:gap-2 w-30">
                    <button
                      type="button"
                      onClick={() => addToCart(product, "plus")}
                      className="cursor-pointer flex justify-center items-center p-1 text-(--green) w-8"
                    >
                      <Plus size={18} />
                    </button>
                    <motion.p
                      key={quantity}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      className="text-(--btn-color) text-xl h-full"
                    >
                      {quantity}
                    </motion.p>
                    <button
                      type="button"
                      onClick={() => addToCart(product, "minus")}
                      className="cursor-pointer flex justify-center items-center w-8"
                    >
                      <Minus size={18} className="text-red-500/60" />
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.button
                  key="add"
                  layout="position"
                  initial={{ opacity: 0}}
                  animate={{ opacity: 1}}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  type="button"
                  onClick={() => addToCart(product, "plus")}
                  className="cursor-pointer h-8 border text-sm md:text-base text-(--text-muted) hover:bg-(--btn-color)/60 transition-colors font-bold border-(--btn-color) rounded w-30"
                >
                  Добавить
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          <div className="flex flex-col md:flex-1 md:justify-end gap-1 mt-2 md:mt-4">
            <h3 className="text-sm md:text-base lg:text-2xl text-(--text) font-medium">
              Состав
            </h3>
            <p className="text-[10px] sm:text-[12px] md:text-[14px] text-(--text-muted)">
              Пшеничная мука, вода, томатный соус, сыр моцарелла, пепперони,
              ветчина, шампиньоны, сладкий перец, красный лук, оливковое масло,
              соль, сахар, дрожжи, специи и пряности.
            </p>
          </div>
        </div>
      </div>

      {/* Состав */}

      {/* Похожие товары */}
      {similar.length > 0 && (
        <div className="mt-2 md:mt-6 md:pb-10 border-t border-(--text)/50 md:border-t-0">
          <h3 className="text-sm md:text-xl lg:text-2xl text-(--text) font-medium my-2  md:mb-10">
            Попробуйте эти позиции
          </h3>
          <ProductSlider products={similar} />
        </div>
      )}
    </div>
  );
}
