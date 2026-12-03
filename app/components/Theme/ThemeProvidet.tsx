"use client";
import { useEffect } from "react";
import { useTheme } from "@/app/state/Theme";

export default function ThemeProvider() {
  const theme = useTheme((s) => s.theme);
  const applyTheme = useTheme((s) => s.applyTheme);

  useEffect(() => {
    applyTheme(theme);
  }, [theme, applyTheme]);

  return null;
}