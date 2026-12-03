import { Product } from "@/app/state/Products";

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
    total: 45.8,
    items: [
      {
        id: 1,
        title: "Spicy seasoned seafood noodles",
        image: "/image1.jpg",
        price: 2.29,
        category: "Hot Dishes",
        quantity: 2,
      },
      {
        id: 16,
        title: "Mango sticky rice",
        image: "/image4.jpg",
        price: 3.49,
        category: "Dessert",
        quantity: 1,
      },
    ],
  },
  {
    id: "ORD-7392",
    date: "14 мая 2026, 12:30",
    status: "on-way",
    total: 12.58,
    items: [
      {
        id: 5,
        title: "Grilled beef skewers with peppers",
        image: "/image3.jpg",
        price: 4.49,
        category: "Grill",
        quantity: 2,
      },
      {
        id: 8,
        title: "Healthy noodle with spinach leaf",
        image: "/image4.jpg",
        price: 3.99,
        category: "Soup",
        quantity: 1,
      },
    ],
  },
  {
    id: "ORD-7388",
    date: "10 мая 2026, 20:15",
    status: "cancelled",
    total: 8.97,
    items: [
      {
        id: 2,
        title: "Salted Pasta with mushroom sauce",
        image: "/image2.jpg",
        price: 2.69,
        category: "Hot Dishes",
        quantity: 3,
      },
    ],
  },
];