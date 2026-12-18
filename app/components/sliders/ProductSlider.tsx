"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Product } from "@/app/types/PizzaProduct";
import ProductCard from "./ProductCard"; // твой компонент карточки
import { useModal } from "@/app/state/Modal";

interface ProductSliderProps {
  products: Product[];
  /** Автопрокрутка (по умолчанию вкл.) */
  autoplay?: boolean;
  /** Задержка автопрокрутки, мс */
  autoplayDelay?: number;
  /** Зацикливать */
  loop?: boolean;
}

export default function ProductSlider({
  products,
  autoplay = true,
  autoplayDelay = 2500,
  loop,
}: ProductSliderProps) {
  const count = products.length;
  if (count === 0) return null;

  // loop ломается на 1–2 слайдах
  const shouldLoop = loop ?? count > 3;

  const open = useModal((state) => state.open);

  return (
    <Swiper
      modules={[Navigation, Autoplay]}
      breakpoints={{
        0: { slidesPerView: 1.5, spaceBetween: 5 },
        500: { slidesPerView: 2, spaceBetween: 16 },
        640: { slidesPerView: 2.5, spaceBetween: 16 },
        768: { slidesPerView: 3, spaceBetween: 14 },
        1000: { slidesPerView: 4, spaceBetween: 18 },
        1500: { slidesPerView: 4.5, spaceBetween: 20 },
      }}
      loop={shouldLoop}
      navigation
      centeredSlides
      autoplay={
        autoplay
          ? { delay: autoplayDelay, disableOnInteraction: false, pauseOnMouseEnter: true }
          : false
      }
    >
      {products.map((product) => (
        <SwiperSlide 
        onClick={() => open("product", { productId: product.id })}
        key={product.id}>
          <ProductCard
            id={product.id}
            title={product.title}
            category={product.category}
            image={product.image}
            price={product.price}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}