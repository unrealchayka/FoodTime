export type UserProfile = {
  name: string;
  email: string;
  phone: string;
  avatar: string;
  joinDate: string;
  stats: {
    orders: number;
    reviews: number;
    bonuses: number;
  };
};

export const mockProfile: UserProfile = {
  name: "Александр Иванов",
  email: "alex.ivanov@example.com",
  phone: "+7 (999) 123-45-67",
  avatar: "/avatar.jpg",
  joinDate: "Май 2024",
  stats: {
    orders: 42,
    reviews: 18,
    bonuses: 1250,
  },
};