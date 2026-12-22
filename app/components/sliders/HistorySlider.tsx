"use client";
import { RefObject } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import Image from "next/image";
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
      {products.slice(0, 10).map((product) => (
        <SwiperSlide key={product.id}>
          <div className="bg-(--background-second) flex flex-col justify-center items-center md:py-15 rounded-xl overflow-hidden">
            <Image
              src={product.image}
              alt={product.title}
              width={292}
              height={292}
              className="object-cover rounded-lg ml-2"
            />
              <p className="text-(--text) truncate font-medium">{product.title}</p>
              <p className="text-(--btn-color) text-2xl font-bold">{product.price}</p>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
