"use client";
import { IAside } from "../../types/Aside";
import { BadgePercent, House, RotateCcwClock, Settings, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useAsideBtnStore } from "../../state/Aside";
import { motion } from "framer-motion";

export default function MobileAside() {
  const pathname = usePathname();
  const activeId = useAsideBtnStore((state) => state.activeId);
  const setActiveId = useAsideBtnStore((state) => state.setActiveId);

  const BtnLink: IAside[] = [
    { id: 1, title: "Home", icon: House, link: "/" },
    { id: 2, title: "Discount", icon: BadgePercent, link: "/discount" },
    { id: 3, title: "History", icon: RotateCcwClock, link: "/history" },
    { id: 4, title: "Settings", icon: Settings, link: "/settings" },
    { id: 5, title: "Profile", icon: User, link: "/profile" },
  ];

  useEffect(() => {
    const current = BtnLink.find((btn) => btn.link === pathname);
    if (current) setActiveId(current.id);
  }, [pathname, setActiveId]);

  return (
    <aside className="md:hidden fixed bottom-0 left-0 right-0 z-50 h-20 bg-(--background-second) rounded-t-[20px] overflow-hidden shadow-[0_-5px_20px_rgba(0,0,0,0.2)]">
      <nav className="h-full flex justify-around items-center px-2">
        {BtnLink.map((btn) => (
          <Link
            href={btn.link}
            onClick={() => setActiveId(btn.id)}
            key={btn.id}
            className={`relative flex flex-col items-center justify-center w-16 h-16 transition-colors ${
              btn.id === activeId ? "text-(--background)" : "text-(--btn-color)"
            }`}
          >
            {btn.id === activeId && <MobileAsideBtn />}
            <btn.icon size={22} className="z-10 relative" />
            <span className="text-[10px] mt-1 z-10 relative font-medium">
              {btn.title}
            </span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}

function MobileAsideBtn() {
  return (
    <motion.div
      layoutId="mobile-aside-btn"
      className="absolute inset-0 flex items-center justify-center pointer-events-none"
    >
      <motion.div
        layoutId="mobile-aside-bg"
        className="w-17 h-17 absolute bg-(--background) rounded-full z-0"
        style={{
          boxShadow: "0 0 0 100px var(--background)",
        }}
      />
      
      <motion.div
        layoutId="mobile-aside-orange"
        className="w-13 h-13 bg-(--btn-color) rounded-full z-10 shadow-lg shadow-black/20"
      />
    </motion.div>
  );
}