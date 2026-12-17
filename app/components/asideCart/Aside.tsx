"use client";
import { motion } from "framer-motion";
import Cart from "./Cart";
import { useCartWindow } from "@/app/state/Cart";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";

export default function AsideCart() {
  const isOpen = useCartWindow((state) => state.isOpen);
  const close = useCartWindow((state) => state.close);

  const cartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isOpen &&
        cartRef.current &&
        !cartRef.current.contains(event.target as Node)
      ) {
        close();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.body.classList.add('overflow-y-hidden')
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.classList.remove('overflow-y-hidden')

    };
  }, [isOpen, close]);

  return (
    <motion.div
      ref={cartRef}
      initial={{ x: "100%" }}
      animate={{ x: isOpen ? 0 : "100%" }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="fixed bottom-0 z-50 w-full md:w-[80%] lg:w-120 h-screen bg-(--background-second) right-0 rounded-l-none md:rounded-l-2xl shadow-2xl overflow-hidden"
    >
      <X
        size={30}
        className="absolute z-10 top-5 right-5 text-(--btn-color) cursor-pointer"
        onClick={close}
      />
      <Cart />
    </motion.div>
  );
}
