import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import AsideNav from "./components/asideNav/Aside";
import MobileAside from "./components/asideNav/MobileAside"; // <-- Добавили мобильное меню
import AsideOrder from "./components/asideOrder/Aside";
import AsideCart from "./components/asideCart/Aside";
import ThemeProvider from "./components/Theme/ThemeProvidet";
import Footer from "./components/footer/Footer";

const nunito = Nunito({
  variable: "--font-nunito",
  weight: ["200", "400", "600", "800", "1000"],
});

export const metadata: Metadata = {
  title: "FoodTime — доставка еды",
  description: "Свежая еда с доставкой за 30 минут",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={`${nunito.variable} antialiased`}>
      <body className="bg-(--background) font-(--font-nunito) min-h-screen flex flex-col">
        <ThemeProvider />

        {/* Десктопный сайдбар (скрыт на мобилках через класс внутри AsideNav) */}
        <AsideNav />
        
        {/* Мобильный нижний сайдбар (скрыт на десктопе через md:hidden) */}
        <MobileAside />

        {/* Обертка для контента и футера */}
        {/* ml-25 только для десктопа. pb-24 для мобилки, чтобы меню не перекрывало футер */}
        <div className="md:ml-25 pb-24 md:pb-0 flex-1 flex flex-col">
          <main className="flex-1 min-w-0">{children}</main>
          <Footer />
        </div>

        {/* Оверлеи (корзина, заказ) */}
        <AsideCart />
        <AsideOrder />
      </body>
    </html>
  );
}