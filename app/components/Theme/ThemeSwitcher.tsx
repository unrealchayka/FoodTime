"use client";
import { useTheme, themes, ThemeName } from "@/app/state/Theme";

export default function ThemeSwitcher() {
  const theme = useTheme((s) => s.theme);
  const setTheme = useTheme((s) => s.setTheme);

  return (
    <div className="flex gap-10 flex-wrap w-110 mt-10">
      {(Object.keys(themes) as ThemeName[]).map((name) => (
        <button
          key={name}
          onClick={() => setTheme(name)}
          className={`w-20 h-20 rounded-xl border-2 capitalize font-extrabold ${
            theme === name ? "border-white" : "border-transparent"
          }`}
          style={{ background: themes[name].colors.btnColor }}
          aria-label={`Theme ${themes[name].label}`}
        >
          {name}
        </button>
      ))}
    </div>
  );
}
