export type ProductCategory =
  | "all"
  | "pizza"
  | "combo"
  | "roman-pizza"
  | "snacks"
  | "lunch"
  | "coffee-tea"
  | "drinks"
  | "breakfast"
  | "desserts"
  | "kids"
  | "sauces"
  | "merch";

export type ProductBadge =
  | "Хит"
  | "Новинка"
  | "суперцена"
  | "давай играть"
  | "до –18%"
  | "до –21%"
  | "до –25%"
  | "до –29%";

  

export interface Product {
  id: string;
  title: string;
  image: string;
  price: number;
  category: ProductCategory;

  /** Бейдж «Новинка» */
  new?: boolean;

  /** Бейдж со скидкой / акцией («суперцена», «до –21%», «давай играть») */
  action?: boolean;

  /** Оригинальный текст бейджа для отображения */
  badge?: ProductBadge;

  /** Количество в корзине */
  quantity?: number;
}