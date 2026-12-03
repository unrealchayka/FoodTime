"use client";
import { motion } from "framer-motion";
import { CreditCard, SquareParking, Wallet } from "lucide-react";

export default function Payment({ onBack }: { onBack: () => void }) {
  return (
    <motion.div className="w-full h-full bg-(--background-second) p-4 md:p-8 text-(--text) flex flex-col rounded-l-none md:rounded-l-[20px]">
      <div className="py-4 md:py-5">
        <h2 className="text-2xl md:text-[40px] font-bold text-(--text)">Payment</h2>
        <p className="text-sm md:text-lg text-(--text-muted) pt-1 md:pt-2">3 payment method available</p>
      </div>
      
      <div className="border-y border-(--text-muted)/40 py-5 flex-1">
        <h4 className="text-xl md:text-[30px] text-(--text) mb-4">Payment method</h4>
        
        <div className="grid grid-cols-3 gap-2 md:gap-3">
          <div className="border border-(--text-muted) text-(--text) rounded-xl p-2 md:px-4 md:py-3 flex flex-col justify-center items-center gap-2 md:gap-3 hover:border-(--btn-color) cursor-pointer transition-colors">
            <CreditCard size={20} className="md:hidden" />
            <CreditCard size={25} className="hidden md:block"/>
            <p className="text-xs md:text-[18px] text-center">Credit card</p>
          </div>

          <div className="border border-(--text-muted) text-(--text) rounded-xl p-2 md:px-4 md:py-3 flex flex-col justify-center items-center gap-2 md:gap-3 hover:border-(--btn-color) cursor-pointer transition-colors">
            <SquareParking size={20} className="md:hidden" />
            <SquareParking size={25} className="hidden md:block"/>
            <p className="text-xs md:text-[18px] text-center">PayPal</p>
          </div>

          <div className="border border-(--text-muted) text-(--text) rounded-xl p-2 md:px-4 md:py-3 flex flex-col justify-center items-center gap-2 md:gap-3 hover:border-(--btn-color) cursor-pointer transition-colors">
            <Wallet size={20} className="md:hidden" />
            <Wallet size={25} className="hidden md:block"/>
            <p className="text-xs md:text-[18px] text-center">Cash</p>
          </div>
        </div>
      </div>

      <div className="flex gap-3 md:gap-5 pt-5 mt-auto">
        <button 
          onClick={onBack}
          className="w-[50%] py-3 md:py-4 flex justify-center items-center rounded-xl text-sm md:text-base bg-(--background) text-(--btn-color) border border-(--btn-color) hover:bg-(--btn-color)/10 transition-colors"
        >
          Cancel
        </button>
        <button className="w-[50%] py-3 md:py-4 flex justify-center items-center rounded-xl text-sm md:text-base font-bold bg-(--btn-color) text-(--background) hover:scale-[1.02] transition-transform">
          Confirm Payment
        </button>
      </div>
    </motion.div>
  );
}