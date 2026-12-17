"use client";

import { useEffect, useState } from "react";
import { useModal } from "@/app/state/Modal";
import SearchModal from "./SearchModal";
import ProductModal from "./ProductModal";
// import CartModal from "./modals/CartModal";

export default function ModalHost() {
  const type = useModal((state) => state.type);
  const payload = useModal((state) => state.payload);
  const close = useModal((state) => state.close);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!type) return;

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = prev;
    };
  }, [type]);

  if (!mounted) return null;
  if (!type) return null;

  const content = (() => {
    switch (type) {
      case "search":
        return <SearchModal />;
      case "product":
        return <ProductModal productId={(payload as { productId: string }).productId} />;
      case "cart":
        return <>CART</>;
      default:
        return null;
    }
  })();

  return (
    <div
      className="fixed inset-0 z-100 bg-black/60 backdrop-blur-sm"
      onClick={close}
      role="dialog"
      aria-modal="true"
    >
       <div className="w-full h-full flex items-center justify-center">
        {content}
       </div>
    </div>
  );
}
