"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Book,
  Mail,
  Phone,
  MapPin,
  Send,
  Focus,
  Bird,
  MonitorPlay,
} from "lucide-react";

const footerLinks = {
  menu: [
    { label: "Главная", href: "/" },
    { label: "Меню", href: "/menu" },
    { label: "Акции", href: "/discount" },
    { label: "История", href: "/history" },
  ],
  company: [
    { label: "О нас", href: "/about" },
    { label: "Доставка", href: "/delivery" },
    { label: "Вакансии", href: "/careers" },
    { label: "Контакты", href: "/contacts" },
  ],
  support: [
    { label: "Помощь", href: "/help" },
    { label: "FAQ", href: "/faq" },
    { label: "Политика", href: "/privacy" },
    { label: "Условия", href: "/terms" },
  ],
};

const socials = [
  { icon: Focus , label: "Instagram", href: "#" },
  { icon: Bird, label: "Twitter", href: "#" },
  { icon: Book, label: "Facebook", href: "#" },
  { icon: MonitorPlay, label: "YouTube", href: "#" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Footer() {
  return (
    <footer className="relative mt-20 bg-(--background-second) border-t border-white/10 overflow-hidden">
      <div
        aria-hidden
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-150 h-80 rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ background: "var(--btn-color)" }}
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="relative max-w-7xl mx-auto px-6 pt-16 pb-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-(--btn-color) flex items-center justify-center text-(--background) font-black text-xl">
                F
              </div>
              <span className="text-2xl font-bold text-(--text)">
                Food<span style={{ color: "var(--btn-color)" }}>Time</span>
              </span>
            </Link>
            <p className="text-(--text-muted) text-sm leading-relaxed max-w-sm mb-6">
              Свежая еда с доставкой за 30 минут. Готовим из локальных продуктов,
              доставляем горячим.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-2 max-w-sm"
            >
              <input
                type="email"
                placeholder="Ваш email"
                className="flex-1 h-11 px-4 rounded-xl bg-(--background) border border-white/10 text-(--text) placeholder:text-(--text-muted) outline-none focus:border-(--btn-color) transition-colors"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                aria-label="Подписаться"
                className="w-11 h-11 rounded-xl bg-(--btn-color) text-(--background) flex items-center justify-center"
              >
                <Send size={18} />
              </motion.button>
            </form>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 className="text-(--text) font-semibold mb-4">Меню</h4>
            <ul className="space-y-2.5">
              {footerLinks.menu.map((link) => (
                <li key={link.href}>
                  <FooterLink href={link.href}>{link.label}</FooterLink>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 className="text-(--text) font-semibold mb-4">Компания</h4>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <FooterLink href={link.href}>{link.label}</FooterLink>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 className="text-(--text) font-semibold mb-4">Поддержка</h4>
            <ul className="space-y-2.5">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <FooterLink href={link.href}>{link.label}</FooterLink>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          variants={itemVariants}
          className="flex flex-col md:flex-row md:items-center justify-between gap-6 py-6 border-t border-white/10"
        >
          <div className="flex flex-wrap gap-6 text-sm text-(--text-muted)">
            <a
              href="tel:+79990000000"
              className="flex items-center gap-2 hover:text-(--btn-color) transition-colors"
            >
              <Phone size={16} /> +7 (999) 000-00-00
            </a>
            <a
              href="mailto:hello@foodtime.ru"
              className="flex items-center gap-2 hover:text-(--btn-color) transition-colors"
            >
              <Mail size={16} /> hello@foodtime.ru
            </a>
            <span className="flex items-center gap-2">
              <MapPin size={16} /> Москва, ул. Примерная, 1
            </span>
          </div>

          <div className="flex gap-2">
            {socials.map(({ icon: Icon, label, href }) => (
              <motion.a
                key={label}
                href={href}
                aria-label={label}
                whileHover={{ y: -3, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-xl bg-(--background) border border-white/10 flex items-center justify-center text-(--text-muted) hover:text-(--btn-color) hover:border-(--btn-color) transition-colors"
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 text-xs text-(--text-muted)"
        >
          <p>© {new Date().getFullYear()} FoodTime. Все права защищены.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-(--btn-color) transition-colors">
              Политика конфиденциальности
            </Link>
            <Link href="/terms" className="hover:text-(--btn-color) transition-colors">
              Условия использования
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group relative inline-block text-sm text-(--text-muted) hover:text-(--text) transition-colors"
    >
      {children}
      <span className="absolute left-0 -bottom-0.5 h-px w-0 bg-(--btn-color) group-hover:w-full transition-all duration-300" />
    </Link>
  );
}