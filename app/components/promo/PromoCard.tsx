"use client";
import { motion } from "framer-motion";
import { Promotion } from "@/app/data/promotions";

type PromoCardProps = {
  promo: Promotion;
  index: number;
};

export function PromoCard({ promo, index }: PromoCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -6 }}
      className="group relative rounded-2xl overflow-hidden bg-(--background-second) border border-white/10"
    >
      <div
        className={`absolute inset-0 bg-linear-to-br ${promo.gradient} opacity-70 group-hover:opacity-100 transition-opacity duration-500`}
      />

      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ x: "-120%" }}
        whileHover={{ x: "120%" }}
        transition={{ duration: 0.9, ease: "easeInOut" }}
        style={{
          background:
            "linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.18) 50%, transparent 70%)",
        }}
      />

      <div className="relative p-6 flex flex-col h-full min-h-55">
        <div className="flex items-start justify-between mb-4">
          {promo.badge && (
            <span
              className="text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm"
              style={{
                background: `${promo.accent}22`,
                color: promo.accent,
                border: `1px solid ${promo.accent}55`,
              }}
            >
              {promo.badge}
            </span>
          )}
          <span className="text-xs text-(--text-muted) ml-auto">
            {promo.expires}
          </span>
        </div>

        <div className="mt-auto">
          <motion.p
            className="text-5xl font-black tracking-tight"
            style={{ color: promo.accent }}
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 + 0.2, type: "spring", stiffness: 200 }}
          >
            {promo.discount}
          </motion.p>
          <h3 className="text-xl font-bold text-(--text) mt-1">
            {promo.title}
          </h3>
          <p className="text-sm text-(--text-muted) mt-1">
            {promo.subtitle}
          </p>
        </div>

        <motion.button
          whileHover={{ x: 4 }}
          whileTap={{ scale: 0.97 }}
          className="mt-4 self-start inline-flex items-center gap-2 text-sm font-semibold"
          style={{ color: promo.accent }}
        >
          Подробнее
          <motion.span
            aria-hidden
            initial={{ x: 0 }}
            whileHover={{ x: 4 }}
          >
            →
          </motion.span>
        </motion.button>
      </div>
    </motion.article>
  );
}