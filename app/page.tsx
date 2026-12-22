"use client";
import Header from "./components/header/Header";
import MainMenu from "./components/Products/Menu";
import ProductList from "./components/Products/ProductList";
import Title from "./components/title/Title";
import { useProducts } from "./state/Products";

export default function Home() {
  const products = useProducts((s) => s.products);
  return (
    <div className="container m-auto pl-4 md:pl-30 md:pt-10 pr-4 md:pr-10 py-5 w-full">
      <Header />
      <section>
        <Title
          title="Быстрый выбор для быстрого перекуса"
          text={
            "Мы сможем сделать заказ в самые короткие сроки, чтобы ты успел по своим делам"
          }
          className="mt-10 text-(--btn-color)"
        />
        <ProductList
          products={products}
          max={16}
          flexGap="sm:gap-2"
          cardSize="w-[calc(33.3%-2px)] sm:w-[calc(25%-8px)] lg:w-[calc(16.6%-8px)] xl:w-[calc(12.5%-8px)] "
        />
      </section>

      <section>
        <Title
          title="Основное меню"
          text="Выбери свою уникальную пиццу с ярким, потрясающим вкусом"
          className=" mt-10 md:mt-30"
          right
        />
        <MainMenu />
      </section>
    </div>
  );
}
