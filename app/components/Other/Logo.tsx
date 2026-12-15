import Link from "next/link";

export default function Logo() {
  return (
    <div className="flex-1 w-full">
      <Link href="/" className="inline-flex items-center gap-3 mb-2">
        <div className="w-11 h-11 rounded-xl bg-(--btn-color) flex items-center justify-center text-(--background) font-black text-xl">
          F
        </div>
        <span className="text-2xl font-bold text-(--text)">
          Food<span style={{ color: "var(--btn-color)" }}>Time</span>
        </span>
      </Link>
      <p className="text-base text-(--text-muted)">Tuesday, 2 Feb 2026</p>
    </div>
  );
}
