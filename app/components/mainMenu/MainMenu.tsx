"use client";
import { useProducts } from "@/app/state/Products";
import ProductCard from "./ProductCard";
import { motion } from "framer-motion";
import { FaceSlightlyFrowning } from "lucide-react";

export default function MainMenu() {
  const products = useProducts((state) => state.products);
  const searchQuery = useProducts((state) => state.searchQuery);
  const selectedCategory = useProducts((state) => state.selectedCategory);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="w-full">
      <motion.div
        layout
        className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 pt-10 md:pt-20 relative"
      >
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              transition={{
                layout: { type: "spring", stiffness: 300, damping: 30 },
                duration: 0.2,
              }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="w-full flex justify-center"
            >
              <ProductCard
                id={product.id}
                title={product.title}
                image={product.image}
                price={product.price}
                category={product.category}
              />
            </motion.div>
          ))
        ) : (
          <motion.p
            key="empty"
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-(--text-muted) text-lg w-full justify-center gap-4 mt-10 flex col-span-full"
          >
            По запросу "{searchQuery}" ничего не найдено
            <FaceSlightlyFrowning />
          </motion.p>
        )}
      </motion.div>
    </div>
  );
}