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
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, close]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <motion.div
      ref={cartRef}
      initial={{ x: "100%" }}
      animate={{ x: isOpen ? 0 : "100%" }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="flex flex-col fixed top-0 z-50 lg:w-120 h-screen bg-(--background-second) right-0 rounded-l-none md:rounded-l-2xl shadow-2xl"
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
