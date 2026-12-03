"use client";
import { useOrderBtnStore } from "@/app/state/Order";
import { motion } from "framer-motion";
import { MoveLeft, Plus } from "lucide-react";
import OrderItem from "./OrderItem";

export default function Order({ onNext }: { onNext: () => void }) {
  const isActive = useOrderBtnStore((state) => state.isActive);
  const close = useOrderBtnStore((state) => state.close);

  return (
    <motion.div className="w-full h-full bg-(--background-second) flex flex-col p-4 md:p-8 text-(--text) border-r border-(--text-muted)/40 rounded-l-none md:rounded-l-[20px]">
      <motion.div
        initial={{ opacity: 0 }}
        transition={{ delay: 0.3 }}
        animate={{ opacity: isActive ? 1 : 0 }}
      >
        <MoveLeft 
          className="absolute top-4 left-4 md:top-5 md:left-5 cursor-pointer hover:text-(--btn-color) transition-colors z-10" 
          size={28} 
          onClick={close} 
        />
      </motion.div>
      
      <div className="flex justify-between pt-8 md:pt-5 pb-4 md:pb-5 items-center">
        <div>
          <h2 className="text-2xl md:text-[40px] font-bold">Confirmation</h2>
          <p className="text-sm md:text-lg text-(--text-muted) pt-1 md:pt-2">Orders #37849</p>
        </div>
        <div className="bg-(--btn-color) rounded-md p-2 md:p-3">
          <Plus size={24} className="md:hidden" />
          <Plus size={30} className="hidden md:block" />
        </div>
      </div>

      <div className="flex flex-col gap-4 md:gap-5 py-4 md:py-5 border-y border-(--text-muted)/50 overflow-y-auto flex-1 scrollbar-hide">
        {[1, 2, 3, 4].map((i) => (
          <OrderItem
            key={i}
            title={"1"}
            price={"1"}
            comment={"1"}
            count={1}
            image={"1"}
          />
        ))}
      </div>

      <div className="flex flex-col gap-3 md:gap-5 pt-6 md:pt-10">
        <div className="flex justify-between text-sm md:text-base">
          <p className="text-(--text-muted)">Discount</p>
          <p>$0</p>
        </div>
        <div className="flex justify-between text-sm md:text-base">
          <p className="text-(--text-muted)">Sub total</p>
          <p>$21.3</p>
        </div>
        
        {/* Кнопка перехода к оплате */}
        <button 
          onClick={onNext}
          className="w-full py-3 md:py-4 mt-2 rounded-xl text-base md:text-lg font-bold bg-(--btn-color) text-(--background) hover:scale-[1.02] transition-transform"
        >
          Continue to Payment
        </button>
      </div>
    </motion.div>
  );
}