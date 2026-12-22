import { stagger } from "motion/react";
import * as motion from "motion/react-client";
import type { Variants } from "motion/react";

import { Product } from "@/app/types/PizzaProduct";
import Title from "../title/Title";
import ProductCard from "./ProductCard";

interface Props {
  products: Product[];
  flexGap: string;
  cardSize: string;
  max?: number;
}

const listVariants: Variants = {
  open: {
    transition: { delayChildren: stagger(0.07, { startDelay: 0.2 }) },
  },
  closed: {
    transition: { delayChildren: stagger(0.05, { from: "last" }) },
  },
};

export default function ProductList({
  products,
  max,
  flexGap,
  cardSize,
}: Props) {
  const sliceProduct = max ? products.slice(0, max) : products;
  return (
    <>
      <motion.div
        className={`mt-10 flex flex-wrap justify-center gap-0.5 ` + flexGap}
        variants={listVariants}
        initial="closed"
        animate="open"
      >
        {sliceProduct.map((product) => {
          return (
            <ProductCard
              key={product.id}
              product={product}
              cardSize={cardSize}
            />
          );
        })}
      </motion.div>
    </>
  );
}
