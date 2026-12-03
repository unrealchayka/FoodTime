"use client";
import { motion, AnimatePresence } from "framer-motion";
import Order from "./Order";
import Payment from "./Payment";
import { useOrderBtnStore } from "@/app/state/Order";
import { useState, useEffect, useRef } from "react";

export default function AsideOrder() {
  const isActive = useOrderBtnStore((state) => state.isActive);
  const close = useOrderBtnStore((state) => state.close);
  const [step, setStep] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isActive && panelRef.current && !panelRef.current.contains(event.target as Node)) {
        close();
      }
    };
    if (isActive) {
      document.addEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "unset";
    };
  }, [isActive, close]);

  useEffect(() => {
    if (!isActive) {
      const timer = setTimeout(() => setStep(0), 300);
      return () => clearTimeout(timer);
    }
  }, [isActive]);

  return (
    <motion.div
      ref={panelRef}
      initial={{ x: "100%" }}
      animate={{ x: isActive ? "0%" : "100%" }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="fixed top-0 z-50 w-full md:w-[80%] lg:w-120 h-dvh bg-(--background-second) right-0 rounded-l-none md:rounded-l-[20px] shadow-2xl overflow-hidden"
    >
      <div className="relative w-full h-full">
        <AnimatePresence initial={false} mode="wait">
          {step === 0 ? (
            <motion.div
              key="order"
              initial={{ x: "-100%", opacity: 0 }}
              animate={{ x: "0%", opacity: 1 }}
              exit={{ x: "-100%", opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute inset-0 w-full h-full overflow-y-auto"
            >
              <Order onNext={() => setStep(1)} />
            </motion.div>
          ) : (
            <motion.div
              key="payment"
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: "0%", opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute inset-0 w-full h-full overflow-y-auto"
            >
              <Payment onBack={() => setStep(0)} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}