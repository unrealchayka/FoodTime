import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import AsideNav from "./components/asideNav/Aside";
import MobileAside from "./components/asideNav/MobileAside";
import AsideOrder from "./components/asideOrder/Aside";
import AsideCart from "./components/asideCart/Aside";
import ThemeProvider from "./components/Theme/ThemeProvidet";
import Footer from "./components/footer/Footer";
import ModalHost from "./components/modals/ModalHost";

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
        {/* Десктопный сайдбар (скрыт на мобилках через класс внутри AsideNav) */}
        <ThemeProvider />

        {/* Десктопный сайдбар (скрыт на мобилках через класс внутри AsideNav) */}
        <AsideNav />
        
        {/* Мобильный нижний сайдбар (скрыт на десктопе через md:hidden) */}
        <MobileAside />

      
        
          <main>{children}</main>
          <Footer />


        {/* Оверлеи (корзина, заказ) */}
        <AsideCart />
        <AsideOrder />

        {/* Модальные окна */}
        <ModalHost />
      </body>
    </html>
  );
}