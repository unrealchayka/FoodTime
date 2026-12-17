"use client";

import { useEffect, useMemo } from "react";
import { X } from "lucide-react";
import Image from "next/image";
import { useProducts } from "@/app/state/Products";
import { useModal } from "@/app/state/Modal";
import ProductSlider from "../sliders/ProductSlider";

interface ProductModalProps {
  productId: string;
}

export default function ProductModal({ productId }: ProductModalProps) {
  const close = useModal((s) => s.close);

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
      className="relative flex flex-col w-[calc(100vw-1rem)] sm:w-[90vw] md:w-auto md:min-w-160 lg:min-w-190 max-w-5xl max-h-[85vh] md:max-h-[80vh] rounded-2xl p-4 border border-(--text)/50 bg-(--background) shadow-2xl overflow-hidden"
    >
      {/* Кнопка закрытия */}
      <button
        type="button"
        onClick={close}
        aria-label="Закрыть"
        className="absolute right-3 top-3 md:right-8 md:top-4 z-10 p-1 rounded-full bg-(--background)/80 text-(--text-muted) hover:text-(--text) transition-colors"
      >
        <X size={22} />
      </button>

      {/* Скроллящийся контент — занимает всё оставшееся место */}
      <div className="flex-1 overflow-y-auto p-2">
        <div className="flex flex-col md:flex-row gap-3 md:gap-4">
          <Image
            src={product.image}
            width={292}
            height={292}
            alt={product.title}
            className="rounded-xl w-full h-full max-w-72 mx-auto md:mx-0  md:w-56 lg:w-72  sm:h-52 md:h-56 lg:h-72 object-cover shrink-0"
            draggable={false}
          />

          <div className="flex flex-col gap-1 lg:gap-3 flex-1 min-w-0">
            <h2 className="text-lg sm:text-xl md:text-3xl lg:text-4xl text-(--text) font-medium line-clamp-2">
              {product.title}
            </h2>

            <p className="text-xl md:text-2xl lg:text-3xl text-(--btn-color) font-semibold">
              {product.price} ₽
            </p>

            <p className="text-xs md:text-sm text-(--text-muted)">
              Категория: {product.category}
            </p>

            {/* Бейджи */}
            <div className="flex flex-wrap gap-2">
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
            </div>

            {/* Описание */}
            <div className="flex flex-col gap-1 mt-1 md:mt-2">
              <h3 className="text-sm md:text-base lg:text-lg text-(--text) font-medium">
                Описание
              </h3>
              <p className="text-xs sm:text-sm md:text-base text-(--text-muted) leading-relaxed">
                Ароматная пицца на тонком тесте с сочной начинкой. Готовится в
                печи при высокой температуре, подаётся горячей. Отлично подходит
                для ужина в кругу семьи или дружеской компании. Сочетается с
                фирменными соусами и холодными напитками.
              </p>
            </div>
          </div>
        </div>

        {/* Состав */}
        <div className="flex flex-col gap-1 mt-3 md:mt-4">
          <h3 className="text-sm md:text-base lg:text-2xl text-(--text) font-medium">
            Состав
          </h3>
          <p className="text-xs sm:text-sm md:text-base text-(--text-muted) leading-relaxed">
            Пшеничная мука, вода, томатный соус, сыр моцарелла, пепперони,
            ветчина, шампиньоны, сладкий перец, красный лук, оливковое масло,
            соль, сахар, дрожжи, специи и пряности.
          </p>
        </div>

        {/* Похожие товары */}
        {similar.length > 0 && (
          <div className="mt-4 md:mt-6">
            <h3 className="text-sm md:text-base lg:text-2xl text-(--text) font-medium mb-2 md:mb-3">
              Попробуйте эти позиции
            </h3>
            <ProductSlider products={similar} />
          </div>
        )}
      </div>
    </div>
  );
}