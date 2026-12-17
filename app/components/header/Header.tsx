"use client";

import { selectTotalItems, useCart, useCartWindow } from "@/app/state/Cart";
import { Search, ShoppingCart } from "lucide-react";
import CategoryTabs from "./CategoryTabs";
import Logo from "../Other/Logo";
import { useModal } from "@/app/state/Modal";

export default function Header() {
  const cartItems = useCart((state) => state);
  const open = useModal((s) => s.open);

  const countCart = selectTotalItems(cartItems);
  const toggle = useCartWindow((state) => state.toggle);

  return (
    <header>
      <div className="flex justify-between items-center gap-2 md:gap-3">
        <Logo />
        <div className="flex items-center gap-4 w-full justify-end">
          <Search className="text-(--text)" onClick={() => open("search")}/>
          <div className="relative shrink-0">
            <ShoppingCart
              className="text-(--text) hover:text-(--btn-color) transition-colors cursor-pointer"
              onClick={toggle}
              size={26}
            />
            {countCart > 0 && (
              <p className="w-5 h-5 text-xs font-bold absolute -top-2 -right-3 bg-(--btn-color) text-(--background) rounded-full flex items-center justify-center">
                {countCart}
              </p>
            )}
          </div>
        </div>
      </div>
      <CategoryTabs />
    </header>
  );
}
