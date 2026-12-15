"use client";
import { IAside } from "../../types/Aside";
import Image from "next/image";
import {
  BadgePercent,
  House,
  RotateCcwClock,
  Settings,
  User,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useAsideBtnStore } from "../../state/Aside";
import { motion } from "framer-motion";

export default function AsideNav() {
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
    <aside className="hidden md:block w-25 fixed z-10 h-screen bg-(--background-second) rounded-tr-[20px] overflow-hidden">
      <nav className="h-full flex flex-col items-center pt-5">
        <Image
          src="Vector.svg"
          loading="eager"
          alt="Logo"
          width={20}
          height={20}
          className="mb-2 w-15 h-15 p-2 flex justify-center items-center bg-[#543C3C] rounded-xl transition-colors relative"
        />
        <ul className="h-full flex flex-col gap-5 items-center pt-5 pl-0">
          {BtnLink.map((btn) => (
            <Link
              href={btn.link}
              onClick={() => setActiveId(btn.id)}
              key={btn.id}
              className={`relative w-23 h-20 flex justify-center items-center text-(--btn-color) transition-colors ${
                btn.id === activeId ? "text-(--text)" : ""
              }`}
            >
              {btn.id === activeId && <AsideBtn />}
              <btn.icon size={25} className="z-10" />
            </Link>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

function AsideBtn() {
  return (
    <motion.div
      layoutId="aside-btn"
      className="absolute w-full h-full translate-x-1"
    >
      <motion.div
        layoutId="aside-btn-radius-1"
        className="w-full h-6 absolute top-0 bg-(--background-second) -translate-y-full z-2 flex justify-center items-center rounded-[0_0_20px_0]"
      />
      <motion.div
        layoutId="aside-btn-radius-1-1"
        className="w-full h-6 absolute top-0 -translate-y-full bg-(--background) z-1 flex justify-center items-center"
      />

      <motion.div
        layoutId="aside-btn-bg"
        className="w-full h-full absolute bg-(--background) flex justify-center items-center rounded-l-xl"
      />

      <motion.div
        layoutId="aside-btn-orange"
        className="w-14 h-14 bg-(--btn-color) top-[50%] translate-x-3.5 z-3 translate-y-[-50%] shadow-[0_15px_30px_-10px_color-mix(in_srgb,var(--btn-color),var(--btn-color)_5%)] rounded-lg absolute"
      />
      <motion.div
        layoutId="aside-btn-radius-2"
        className="w-full h-6 absolute bottom-0 bg-(--background-second) translate-y-full z-2 flex justify-center items-center rounded-[0_20px_0_0]"
      />
      <motion.div
        layoutId="aside-btn-radius-2-1"
        className="w-full h-6 absolute bottom-0 translate-y-full bg-(--background) z-1 flex justify-center items-center"
      />
    </motion.div>
  );
}
 