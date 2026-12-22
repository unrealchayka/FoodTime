import { useModal } from "@/app/state/Modal";
import { Product } from "@/app/types/PizzaProduct";
import { scale } from "framer-motion";
import { motion } from "motion/react";
import Image from "next/image";

const cardVariants = {
  open: {
    y: 0,
    opacity: 1,
    transition: {
      y: { stiffness: 1000, velocity: -100 },
    },
  },
  closed: {
    y: 50,
    opacity: 0,
    transition: {
      y: { stiffness: 1000 },
    },
  },
};

export default function ProductCard({
  product,
  cardSize,
}: {
  product: Product;
  cardSize: string;
}) {
  const open = useModal((state) => state.open);
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ scale: 1.05 }}
      onClick={() => open("product", { productId: product.id })}
      className={
        cardSize +
        ` py-2 flex flex-col items-center justify-between text-center text-(--text) cursor-pointer`
      }
    >
      <Image
        className="w-full ml-2"
        src={product.image}
        width={292}
        height={292}
        alt={product.title}
      />
      <h1 className="flex-1 text-[8px] min-[350px]:text-[10px] min-[450px]:text-[12px] sm:text-sm sm:px-1 mb-1 min-[450px]:mb-2">
        {product.title}
      </h1>
      <span className="bg-(--background) text-xs py-1 px-3 rounded-full border border-(--text)/20">
        от {product.price}
      </span>
    </motion.div>
  );
}
