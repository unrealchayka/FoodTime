"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Settings,
  MapPin,
  CreditCard,
  Heart,
  LogOut,
  ChevronRight,
  Star,
  Award,
} from "lucide-react";
import { UserProfile } from "@/app/data/profile";
import { Product } from "@/app/types/PizzaProduct";

interface ProfileProps {
  profile: UserProfile;
  favoriteProducts: Product[];
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 25 } },
};

export default function Profile({ profile, favoriteProducts }: ProfileProps) {
  return (
    <section className="container m-auto pl-4 md:pl-30 md:pt-10 pr-4 md:pr-10 py-5 w-full">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col gap-6"
      >
        <motion.div
          variants={itemVariants}
          className="relative bg-(--background-second) border border-white/5 rounded-3xl p-6 md:p-8 overflow-hidden"
        >
          <div
            className="absolute top-0 left-0 w-full h-32 opacity-20 pointer-events-none"
            style={{ background: "linear-gradient(to bottom, var(--btn-color), transparent)" }}
          />

          <div className="relative flex flex-col md:flex-row items-center md:items-start gap-6">
            <div className="relative shrink-0">
              <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-(--background-second) shadow-xl relative z-10">
                <Image
                  src={profile.avatar}
                  alt={profile.name}
                  width={112}
                  height={112}
                  className="object-cover w-full h-full"
                />
              </div>
              <button className="absolute bottom-0 right-0 z-20 w-8 h-8 rounded-full bg-(--btn-color) text-(--background) flex items-center justify-center border-2 border-(--background-second) hover:scale-110 transition-transform">
                <Settings size={14} />
              </button>
            </div>

            <div className="flex-1 text-center md:text-left pt-2">
              <h1 className="text-3xl font-bold text-(--text) mb-1">{profile.name}</h1>
              <p className="text-(--text-muted) text-sm mb-1">{profile.email}</p>
              <p className="text-(--text-muted) text-sm mb-4">С нами с {profile.joinDate}</p>

              <div className="flex justify-center md:justify-start gap-6">
                <div className="text-center md:text-left">
                  <p className="text-2xl font-bold text-(--btn-color)">{profile.stats.orders}</p>
                  <p className="text-xs text-(--text-muted)">Заказов</p>
                </div>
                <div className="text-center md:text-left">
                  <p className="text-2xl font-bold text-(--btn-color)">{profile.stats.reviews}</p>
                  <p className="text-xs text-(--text-muted)">Отзывов</p>
                </div>
                <div className="text-center md:text-left">
                  <p className="text-2xl font-bold text-(--btn-color)">{profile.stats.bonuses}</p>
                  <p className="text-xs text-(--text-muted)">Бонусов</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div variants={itemVariants} className="lg:col-span-1 flex flex-col gap-4">
            <div className="bg-(--background-second) border border-white/5 rounded-2xl p-2">
              <MenuItem icon={MapPin} label="Адреса доставки" />
              <MenuItem icon={CreditCard} label="Способы оплаты" />
              <MenuItem icon={Heart} label="Избранное" />
            </div>

            <div className="bg-(--background-second) border border-white/5 rounded-2xl p-2">
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-rose-500 hover:bg-rose-500/10 transition-colors">
                <LogOut size={18} />
                Выйти из аккаунта
              </button>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="lg:col-span-2 flex flex-col gap-6">
            
            <div className="bg-(--background-second) border border-white/5 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-(--text)">Любимые блюда</h3>
                <Link href="/" className="text-sm text-(--btn-color) hover:underline">
                  Смотреть все
                </Link>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {favoriteProducts.map((product) => (
                  <div key={product.id} className="group cursor-pointer">
                    <div className="aspect-square rounded-xl overflow-hidden bg-(--background) relative mb-2">
                      <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <p className="text-sm font-medium text-(--text) truncate">{product.title}</p>
                    <p className="text-xs text-(--btn-color)">$ {product.price}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-(--background-second) border border-white/5 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-(--text)">Достижения</h3>
              </div>
              
              <div className="flex gap-4 overflow-x-auto pb-2">
                <Badge icon={Award} title="Гурман" desc="10+ заказов" active />
                <Badge icon={Star} title="Критик" desc="5+ отзывов" active />
                <Badge icon={Heart} title="Верный друг" desc="Год с нами" active={false} />
              </div>
            </div>

          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

function MenuItem({ icon: Icon, label }: { icon: any; label: string }) {
  return (
    <button className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-white/5 transition-colors group">
      <div className="flex items-center gap-3">
        <Icon size={18} className="text-(--text-muted) group-hover:text-(--btn-color) transition-colors" />
        <span className="text-sm font-medium text-(--text)">{label}</span>
      </div>
      <ChevronRight size={16} className="text-(--text-muted) group-hover:translate-x-1 transition-transform" />
    </button>
  );
}

function Badge({ icon: Icon, title, desc, active }: { icon: any; title: string; desc: string; active: boolean }) {
  return (
    <div className={`flex flex-col items-center p-3 min-w-25 rounded-xl border text-center transition-all ${
      active 
        ? "bg-(--btn-color)/10 border-(--btn-color)/30 text-(--text)" 
        : "bg-(--background) border-white/5 text-(--text-muted) opacity-50 grayscale"
    }`}>
      <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
        active ? "bg-(--btn-color) text-(--background)" : "bg-white/10 text-white/30"
      }`}>
        <Icon size={20} />
      </div>
      <p className="text-xs font-bold">{title}</p>
      <p className="text-[10px] mt-1">{desc}</p>
    </div>
  );
}