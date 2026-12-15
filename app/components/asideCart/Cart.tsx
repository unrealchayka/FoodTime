"use client";

import { motion } from "framer-motion";
import CartItem from "./CartItem";
import { useOrderBtnStore } from "@/app/state/Order";
import { useCart } from "@/app/state/Cart";

export default function Cart() {
  const products = useCart((state) => state.cart);
  const asideOrder = useOrderBtnStore((state) => state.toggle);

  return (
    <motion.div className="w-full z-5 h-screen bg-(--background-second) right-0 pl-8 pr-3 py-5 text-(--text) border-r border-white/20 rounded-l-[20px]">
      <div className="flex flex-col justify-between h-full">
        <div className="pb-5">
          <div>
            <h2 className="text-[40px]">Корзина</h2>
          </div>
        </div>

        <div className="flex flex-col gap-10 py-2 pr-5 overflow-y-scroll flex-1">
          {products.map((product) => (
            <CartItem
              key={product.id}
              id={product.id}
              title={product.title}
              image={product.image}
              price={product.price}
              quantity={product.quantity}
              category={product.category}
            />
          ))}
        </div>

        <div className="flex flex-col gap-5 pt-10 pb-10">
          <div className="flex justify-between">
            <p className="text-(--text-muted)">Discount</p>
            <p>$0</p>
          </div>
          <div className="flex justify-between">
            <p className="text-(--text-muted)">Sub total</p>
            <p>$21.3</p>
          </div>
        </div>
        <div
          onClick={asideOrder}
          className="w-full flex justify-center items-center rounded-lg (--text) font-bold text-md bg-(--btn-color) py-3"
        >
          Confirm Payment
        </div>
      </div>
    </motion.div>
  );
}
