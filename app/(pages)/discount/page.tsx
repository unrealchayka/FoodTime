"use client";
import { useRef } from "react";
import HistorySlider from "../../components/sliders/HistorySlider";
import RadialSlider from "../../components/sliders/NewSlider";
import Title from "../../components/title/Title";
import { useProducts } from "../../state/Products";
import PromoSection from "../../components/promo/Promo";

export default function Discount() {
  const paginationA = useRef<HTMLDivElement>(null);
  const paginationB = useRef<HTMLDivElement>(null);
  const products = useProducts((state) => state.products);

  return (
    <section className="container mx-auto  md:pl-30 md:pt-10 md:pr-10 w-full">
        <Title
          title="АКЦИИ И НОВИНКИ !"
          text="Свежие вкусы уже ждут! Пробуйте первыми, пока действует специальная цена — успейте заказать, пока предложение не закончилось."
          className="px-5 mt-10"
        />

      <div className="mt-10 md:mt-20 relative">
        <RadialSlider products={products} paginationEl={paginationA} />
      </div>

      <div className="mt-16 md:mt-20">
        <Title
          title="Тебе как обычно?"
          text="Всё, что вы уже пробовали — здесь. Любимое можно повторить в один клик, а новинки попробовать со скидкой."
          className="px-5 mb-10"
        />
        <HistorySlider products={products} paginationEl={paginationB} />

        <div className="mt-10 md:mt-24 bg-(--background-second)  sm:px-5 sm:rounded-xl">
          <PromoSection />
        </div>
      </div>
    </section>
  );
}
