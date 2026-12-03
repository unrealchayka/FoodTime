"use client";
import { motion } from "framer-motion";
import { promotions } from "@/app/data/promotions";
import { PromoCard } from "./PromoCard";
import UnderLine from "../underLine/UnderLine";

export default function PromoSection() {
  return (
    <section className="w-full py-16">
      <div className="flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <motion.span
            className="inline-block text-xs uppercase tracking-[0.2em] font-semibold mb-3"
            style={{ color: "var(--btn-color)" }}
          >
            Специальные предложения
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold text-(--text)">
            Промо и акции
          </h2>
          <p className="text-(--text-muted) mt-3 max-w-xl mx-auto mb-5">
            Выгодные предложения, которые действуют прямо сейчас
          </p>
          <UnderLine/>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {promotions.map((promo, i) => (
            <PromoCard key={promo.id} promo={promo} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}