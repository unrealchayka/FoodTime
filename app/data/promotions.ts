// app/data/promotions.ts
export type Promotion = {
  id: number;
  title: string;
  subtitle: string;
  discount: string;       // "-30%" / "2 + 1"
  expires: string;        // "до 31 декабря"
  gradient: string;       // tailwind-классы для фона
  accent: string;         // цвет акцента (hex/rgb)
  badge?: string;         // "Хит" / "Новинка"
};

export const promotions: Promotion[] = [
  {
    id: 1,
    title: "Счастливые часы",
    subtitle: "Скидка на всё меню с 15:00 до 18:00",
    discount: "-30%",
    expires: "каждый будний день",
    gradient: "from-orange-500/30 to-pink-500/20",
    accent: "#ff8f44",
    badge: "Хит",
  },
  {
    id: 2,
    title: "Комбо на двоих",
    subtitle: "Два блюда + напитки по специальной цене",
    discount: "2 + 1",
    expires: "до конца месяца",
    gradient: "from-emerald-500/25 to-teal-500/15",
    accent: "#4ade80",
    badge: "Новинка",
  },
  {
    id: 3,
    title: "Первый заказ",
    subtitle: "Скидка новым гостям на доставку",
    discount: "-20%",
    expires: "по промокоду WELCOME",
    gradient: "from-sky-500/25 to-indigo-500/20",
    accent: "#38bdf8",
  },
  {
    id: 4,
    title: "Десерт в подарок",
    subtitle: "При заказе от 1500 ₽",
    discount: "0 ₽",
    expires: "до 15 числа",
    gradient: "from-rose-500/25 to-fuchsia-500/20",
    accent: "#f43f5e",
  },
];