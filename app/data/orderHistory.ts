import type { Product } from "@/app/types/PizzaProduct";

export type OrderStatus = "delivered" | "on-way" | "cancelled";

export type Order = {
  id: string;
  date: string;
  status: OrderStatus;
  items: (Product & { quantity: number })[];
  total: number;
};

export const mockOrders: Order[] = [
  {
    id: "ORD-7391",
    date: "12 мая 2026, 18:45",
    status: "delivered",
    total: 1149 + 279 * 2 + 199, // считаем руками или из корзины
    items: [
      {
        id: "11ed1efd9425cba93fdd30c21aede1b0",
        title: "Гавайская",
        image: "/dodo/025_Гавайская.png",
        price: 375,
        category: "pizza",
        badge: "Хит",
        quantity: 1,
      },
      {
        id: "11ef3d89bc7e7b6b4af8f1bbea600570",
        title: "Молочный коктейль с печеньем Орео",
        image: "/dodo/127_Молочный_коктейль_с_печеньем_Орео.png",
        price: 279,
        category: "drinks",
        quantity: 2,
      },
      {
        id: "11eeb9ae8386cffcb936e5374ed14650",
        title: "Чизкейк Нью-Йорк",
        image: "/dodo/157_Чизкейк_Нью-Йорк.png",
        price: 199,
        category: "desserts",
        quantity: 1,
      },
    ],
  },
  {
    id: "ORD-7392",
    date: "14 мая 2026, 12:30",
    status: "on-way",
    total: 649 + 89 * 2 + 165, // 649 + 178 + 165 = 992
    items: [
      {
        id: "11f1cb88899129217d2d95ea5f9de490",
        title: "Буба Пепперони Фреш",
        image: "/dodo/004_Буба_Пепперони_Фреш.png",
        price: 649,
        category: "pizza",
        action: true,
        badge: "давай играть",
        quantity: 1,
      },
      {
        id: "11eca10baa50b7070578bebc47b85e20",
        title: "2 соуса",
        image: "/dodo/055_2_соуса.png",
        price: 89,
        category: "sauces",
        quantity: 2,
      },
      {
        id: "11ed34c8b728478196f53285cb7c2dd0",
        title: "Добрый Кола",
        image: "/dodo/131_Добрый_Кола.png",
        price: 165,
        category: "drinks",
        quantity: 1,
      },
    ],
  },
  {
    id: "ORD-7388",
    date: "10 мая 2026, 20:15",
    status: "cancelled",
    total: 399 * 3, // 1197
    items: [
      {
        id: "11ebc74f8b5963217bb5645371d2db40",
        title: "Чикен бомбони",
        image: "/dodo/003_Чикен_бомбони.jpg",
        price: 399,
        category: "pizza",
        quantity: 3,
      },
    ],
  },
];