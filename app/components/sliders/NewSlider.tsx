"use client";
import { RefObject, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { Navigation, Pagination, Autoplay, EffectCoverflow } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";
import { Product } from "@/app/types/PizzaProduct";

interface Props {
  products: Product[];
  paginationEl?: RefObject<HTMLDivElement | null>;
}

export default function NewSlider({ products, paginationEl }: Props) {
  // только новинки
  const newProducts = products.filter((p) => p.new === true);

  const [activeIndex, setActiveIndex] = useState(0);
  const countProduct = newProducts.length;

  if (countProduct === 0) return null; // нечего показывать

  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay, EffectCoverflow]}
      breakpoints={{
        0: { slidesPerView: 1.2, spaceBetween: 10 },
        500: { slidesPerView: 1.5, spaceBetween: 20 },
        770: { slidesPerView: 1.8, spaceBetween: 30 },
        900: { slidesPerView: 2, spaceBetween: 40 },
        1280: { slidesPerView: 2.5, spaceBetween: 80 },
        1500: { slidesPerView: 3, spaceBetween: 90 },
      }}
      centeredSlides
      initialSlide={Math.floor(countProduct / 2)}
      speed={700}
      loop={countProduct > 2} // loop ломается при 1-2 слайдах
      loopAdditionalSlides={Math.max(5, countProduct)}
      effect="coverflow"
      coverflowEffect={{ rotate: 10, stretch: 50, depth: 100, scale: 0.9 }}
      navigation
      pagination={{ clickable: true }}
      autoplay={{ delay: 2000 }}
      onBeforeInit={(swiper: SwiperType) => {
        if (paginationEl?.current) {
          // @ts-expect-error — типы swiper строже рантайма
          swiper.params.pagination.el = paginationEl.current;
        }
      }}
      onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
      onSwiper={(swiper) =>
        setActiveIndex(swiper.realIndex >= 0 ? swiper.realIndex : 0)
      }
      className="pb-10"
    >
      {newProducts.map((product, i) => (
        <SwiperSlide key={product.id}>
          <NewCard product={product} isActive={i === activeIndex} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

function NewCard({ product, isActive }: { product: Product; isActive: boolean }) {
  return (
    <div
      className={`h-100 md:h-150 lg:h-170 rounded-md overflow-hidden border transition-all duration-300 bg-(--background-second) ${
        isActive
          ? "border-(--btn-color) shadow-[0_15px_30px_-10px_color-mix(in_srgb,var(--btn-color)_20%,transparent)]"
          : "border-white/10 opacity-60"
      }`}
    >
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-[70%] object-cover"
        draggable={false}
      />
      <div className="p-4 text-center">
        <p className="text-lg md:text-2xl text-(--text) truncate">{product.title}</p>
        {product.price != null && (
          <p className="text-base md:text-xl text-(--btn-color)">$ {product.price}</p>
        )}
      </div>
    </div>
  );
}