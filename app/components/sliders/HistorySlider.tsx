"use client";
import { RefObject } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Product } from "@/app/types/PizzaProduct";

interface Props {
  products: Product[];
  paginationEl?: RefObject<HTMLDivElement | null>;
}

export default function HistorySlider({ products, paginationEl }: Props) {
  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      breakpoints={{
        0: { slidesPerView: 1, spaceBetween: 5 },
        450: { slidesPerView: 1.5, spaceBetween: 10 },
        640: { slidesPerView: 2, spaceBetween: 10 },
        900: { slidesPerView: 3, spaceBetween: 10 },
        1280: { slidesPerView: 4, spaceBetween: 20 },
        1500: { slidesPerView: 5, spaceBetween: 30 },
      }}
      slidesPerView={4}
      centeredSlides
      spaceBetween={20}
      loop
      navigation
      pagination={{ clickable: true }}
      autoplay={{ delay: 2000 }}
      onBeforeInit={(swiper: SwiperType) => {
        if (paginationEl?.current) {
          // @ts-expect-error — типы swiper строже рантайма
          swiper.params.pagination.el = paginationEl.current;
        }
      }}
    >
      {products.map((product) => (
        <SwiperSlide key={product.id}>
          <div className="bg-(--background-second) py-15 rounded-xl overflow-hidden">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-48 object-cover"
              draggable={false}
            />
            <div className="p-3 text-center">
              <p className="text-(--text) truncate">{product.title}</p>
              <p className="text-(--btn-color)">$ {product.price}</p>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
