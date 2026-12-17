"use client";
import { useProducts } from "@/app/state/Products";
import ProductCard from "./ProductCard";
import { motion } from "framer-motion";
import { CATEGORIES } from "../header/CategoryTabs";
import UnderLine from "../underLine/UnderLine";
import { useModal } from "@/app/state/Modal";

export default function MainMenu() {
  const products = useProducts((s) => s.products);
  const selectedCategory = useProducts((s) => s.selectedCategory);
  const open = useModal((state) => state.open);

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
          <section key={category.id} id={category.id}>
            <h2 className="text-2xl md:text-5xl text-(--btn-color) font-bold mb-6 mt-15">
              {category.label}
              <UnderLine/>
            </h2>

            <div className="grid min-[600px]:grid-cols-2 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-x-5 gap-y-40 mt-50">
              {items.map((product, i) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  onClick={() => open("product", { productId: product.id })}
                  transition={{
                    layout: { type: "spring", stiffness: 300, damping: 30 },
                    duration: 0.2,
                  }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                >
                  <ProductCard
                    id={product.id}
                    title={product.title}
                    category={product.category}
                    image={product.image}
                    price={product.price}
                  />
                </motion.div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
