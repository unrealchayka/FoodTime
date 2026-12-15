"use client";
import { useRef } from "react";
import HistorySlider from "../../components/sliders/HistorySlider";
import RadialSlider from "../../components/sliders/NewSlider";
import Title from "../../components/tItle/Title";
import { useProducts } from "../../state/Products";
import PromoSection from "../../components/promo/Promo";

export default function Discount() {
  const paginationA = useRef<HTMLDivElement>(null);
  const paginationB = useRef<HTMLDivElement>(null);
  const products = useProducts((state) => state.products);

  return (
    <section className="container mx-auto pl-4 md:pl-30 md:pt-10 pr-4 md:pr-10 py-5 w-full">
      <div>
        <div>
          <Title title="Новинки и акции !" className="text-3xl md:text-5xl" />
        </div>

        <div className="mt-10 md:mt-20 relative">
          <RadialSlider products={products} paginationEl={paginationA} />
        </div>

        <div className="mt-16 md:mt-20">
          <Title
            title="Тебе как обычно?"
            className="text-3xl md:text-5xl mb-6 md:mb-10 text-center md:text-left"
          />
          <HistorySlider products={products} paginationEl={paginationB} />
          
          <div className="mt-16 md:mt-24">
            <PromoSection />
          </div>
        </div>
      </div>
    </section>
  );
}