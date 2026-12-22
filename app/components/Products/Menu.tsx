"use client";
import { useProducts } from "@/app/state/Products";
import { CATEGORIES } from "../header/CategoryTabs";
import UnderLine from "../underLine/UnderLine";
import ProductList from "./ProductList";

export default function MainMenu() {
  const products = useProducts((s) => s.products);
  const selectedCategory = useProducts((s) => s.selectedCategory);

  const visibleCategories =
    selectedCategory === "all"
      ? CATEGORIES
      : CATEGORIES.filter((c) => c.id === selectedCategory);

  return (
    <div className="flex flex-col gap-16">
      {visibleCategories.map((category) => {
        const items = products.filter((p) => p.category === category.id);
        if (items.length === 0) return null;

        return (
          <section className='bg-(--background-second) p-5 md:px-10 md:py-15 mt-10 rounded-2xl' key={category.id} id={category.id}>
            <h2 className="md:ml-10 text-2xl md:text-5xl text-(--text) font-bold mb-6">
              {category.label}
              <div className="md:ml-10">
                <UnderLine />
              </div>
            </h2>

            <ProductList
              products={items}
              flexGap="sm:gap-2"
              cardSize="w-[calc(33.3%-2px)] sm:w-[calc(25%-8px)] lg:w-[calc(16.6%-8px)] xl:w-[calc(12.5%-8px)] "
            />
          </section>
        );
      })}
    </div>
  );
}
