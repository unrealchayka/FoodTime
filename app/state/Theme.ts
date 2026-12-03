// app/state/Theme.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ThemeColors = {
  background: string;
  backgroundSecond: string;
  btnColor: string;
  text: string;
  textMuted: string;
};

export type ThemeMode = "dark" | "light";

export type ThemeName =
  // dark
  | "midnight"
  | "coffee"
  | "forest"
  | "wine"
  | "graphite"
  // light
  | "snow"
  | "sand"
  | "mint"
  | "sky"
  | "rose";

export type Theme = {
  name: ThemeName;
  label: string;
  mode: ThemeMode;
  colors: ThemeColors;
};

export const themes: Record<ThemeName, Theme> = {
  // ---------- DARK ----------
  midnight: {
    name: "midnight",
    label: "Midnight",
    mode: "dark",
    colors: {
      background: "#14151b",
      backgroundSecond: "#100f11",
      btnColor: "#ff8f44",
      text: "#ededed",
      textMuted: "rgba(237, 237, 237, 0.6)",
    },
  },
  coffee: {
    name: "coffee",
    label: "Coffee",
    mode: "dark",
    colors: {
      background: "#2b1d16",
      backgroundSecond: "#1f1410",
      btnColor: "#d4a373",
      text: "#ededed",
      textMuted: "rgba(237, 237, 237, 0.6)",
    },
  },
  forest: {
    name: "forest",
    label: "Forest",
    mode: "dark",
    colors: {
      background: "#0f1a14",
      backgroundSecond: "#0a120e",
      btnColor: "#4ade80",
      text: "#ededed",
      textMuted: "rgba(237, 237, 237, 0.6)",
    },
  },
  wine: {
    name: "wine",
    label: "Wine",
    mode: "dark",
    colors: {
      background: "#1a0f14",
      backgroundSecond: "#120a0e",
      btnColor: "#e05a7a",
      text: "#ededed",
      textMuted: "rgba(237, 237, 237, 0.6)",
    },
  },
  graphite: {
    name: "graphite",
    label: "Graphite",
    mode: "dark",
    colors: {
      background: "#1c1c1e",
      backgroundSecond: "#141416",
      btnColor: "#a1a1aa",
      text: "#ededed",
      textMuted: "rgba(237, 237, 237, 0.6)",
    },
  },

  // ---------- LIGHT ----------
  snow: {
    name: "snow",
    label: "Snow",
    mode: "light",
    colors: {
      background: "#eaeaea",
      backgroundSecond: "#c6d9ff",
      btnColor: "#60aeff",
      text: "#2f2f2f",
      textMuted: "#454545cc",
    },
  },
  sand: {
    name: "sand",
    label: "Sand",
    mode: "light",
    colors: {
      background: "#f5e7c7",
      backgroundSecond: "#e5d3ad",
      btnColor: "#c08552",
      text: "#1f1f1f",
      textMuted: "rgba(31,31,31,0.6)",
    },
  },
  mint: {
    name: "mint",
    label: "Mint",
    mode: "light",
    colors: {
      background: "#d3e7d7",
      backgroundSecond: "#618471",
      btnColor: "#30463a",
      text: "#131C17",
      textMuted: "#414b45",
    },
  },
  sky: {
    name: "sky",
    label: "Sky",
    mode: "light",
    colors: {
      background: "#c3d4e7",
      backgroundSecond: "#a4c9f2",
      btnColor: "#3b82f6",
      text: "#1f1f1f",
      textMuted: "rgba(31, 31, 31, 0.6)",
    },
  },
  rose: {
    name: "rose",
    label: "Rose",
    mode: "light",
    colors: {
      background: "#fedce3",
      backgroundSecond: "#fec8d3",
      btnColor: "#f43f5e",
      text: "#1f1f1f",
      textMuted: "rgba(31, 31, 31, 0.6)",
    },
  },
};

export const darkThemes = (Object.values(themes) as Theme[]).filter(
  (t) => t.mode === "dark",
);
export const lightThemes = (Object.values(themes) as Theme[]).filter(
  (t) => t.mode === "light",
);

interface ThemeState {
  theme: ThemeName;
  setTheme: (name: ThemeName) => void;
  applyTheme: (name: ThemeName) => void;
}

export const useTheme = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: "midnight",

      setTheme: (name) => {
        get().applyTheme(name);
        set({ theme: name });
      },

      applyTheme: (name) => {
        const { colors, mode } = themes[name];
        const root = document.documentElement;
        root.style.setProperty("--background", colors.background);
        root.style.setProperty("--background-second", colors.backgroundSecond);
        root.style.setProperty("--btn-color", colors.btnColor);
        root.style.setProperty("--text", colors.text);
        root.style.setProperty("--text-muted", colors.textMuted);
        root.dataset.theme = name;
        root.dataset.mode = mode; // удобно для CSS: [data-mode="light"] { ... }
      },
    }),
    {
      name: "theme-storage",
      version: 1,
      onRehydrateStorage: () => (state) => {
        if (state) state.applyTheme(state.theme);
      },
    },
  ),
);
