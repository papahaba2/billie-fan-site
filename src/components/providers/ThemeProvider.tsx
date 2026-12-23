"use client";

import { useEffect, type ReactNode } from "react";

/**
 * Тема по умолчанию — тёмная (стиль Billie: чёрный фон).
 * Гарантирует color-scheme и класс dark на <html>
 * для корректной работы нативных скроллбаров/форм.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("dark");
    root.style.colorScheme = "dark";
  }, []);

  return <>{children}</>;
}
