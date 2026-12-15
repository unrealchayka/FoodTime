import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Product } from "@/app/types/PizzaProduct";
import { useCart } from "@/app/state/Cart";

export default function CartItem(product: Product) {
  const remove = useCart((state) => state.removeFromCart);
  const addToCart = useCart((state) => state.addToCart);
  return (
    <div>
      <div className="flex-1">
        <div className="flex justify-between items-center mb-3">
          <div className="w-10 h-10 relative rounded-full overflow-hidden">
            <Image
              src={product.image}
              className="w-full h-full object-cover relative"
              fill
              loading="eager"
              sizes="100px"
              alt="pizza time ._."
            />
          </div>
          <p className="text-lg">{product.title}</p>
          <p className="font-semibold text-(--btn-color) text-xl">
            {product.price} $
          </p>
        </div>
      </div>
      <div className="flex justify-end gap-4 items-center pt-3.5">
        <input
          type="text"
          className="w-full px-3 py-1 outline-none border-b text-(--text) transition-colors border-b-(--text)/40 focus:outline-none focus:border-b-(--text) focus:ring-0"
          placeholder="Order note..."
        />
        <div className="text-2xl">{product.quantity}</div>
        <div className="border border-(--text-muted) bg-(--text)/40 rounded px-2 flex items-center gap-2">
          <button
            type="button"
            onClick={() => addToCart(product, "plus")}
            className="cursor-pointer flex justify-center items-centerp-1 text-(--green)"
          >
            <Plus />
          </button>
          <button
            className="cursor-pointer flex justify-center items-center p-1"
            onClick={() => addToCart(product, "minus")}
          >
            <Minus className="text-red-500/60" />
          </button>
        </div>
      </div>
    </div>
  );
}
