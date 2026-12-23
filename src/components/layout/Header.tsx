"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { NAV_ITEMS, d } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useUiStore } from "@/store/use-ui-store";
import type { Locale } from "@/types";

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const { locale, setLocale, mobileMenuOpen, setMobileMenuOpen, closeMobileMenu } =
    useUiStore();

  // Блокируем скролл корпуса, пока открыто мобильное меню
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Закрываем меню при смене маршрута
  useEffect(() => {
    closeMobileMenu();
  }, [pathname, closeMobileMenu]);

  const locales: Locale[] = ["ru", "en"];

  return (
    <header className="glass-strong sticky top-0 z-50 border-b border-white/10">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Логотип */}
        <Link
          href="/"
          className="focus-visible-neon font-display text-xl font-extrabold tracking-tight text-foreground transition-colors hover:text-neon"
        >
          BILLIE<span className="text-neon">.</span>
        </Link>

        {/* Десктопная навигация */}
        <nav aria-label="Основная навигация" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "focus-visible-neon relative block px-3 py-2 font-mono text-xs tracking-widest uppercase transition-colors",
                      active ? "text-neon" : "text-muted-strong hover:text-foreground",
                    )}
                  >
                    {d(item.key, locale)}
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-2 -bottom-0.5 h-px bg-neon"
                        style={{ boxShadow: "0 0 8px rgba(0,255,136,0.8)" }}
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          {/* Переключатель языка */}
          <div
            role="group"
            aria-label="Язык / Language"
            className="flex items-center gap-1 font-mono text-xs"
          >
            {locales.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLocale(l)}
                aria-pressed={locale === l}
                className={cn(
                  "focus-visible-neon px-2 py-1 uppercase transition-colors",
                  locale === l
                    ? "text-neon"
                    : "text-muted hover:text-foreground",
                )}
              >
                {l}
              </button>
            ))}
          </div>

          {/* Бургер — только мобильные */}
          <button
            type="button"
            className="focus-visible-neon flex flex-col gap-1.5 p-2 lg:hidden"
            aria-label={mobileMenuOpen ? d("header.close", locale) : d("header.menu", locale)}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span
              className={cn(
                "block h-0.5 w-6 bg-foreground transition-all duration-300",
                mobileMenuOpen && "translate-y-2 rotate-45 bg-neon",
              )}
            />
            <span
              className={cn(
                "block h-0.5 w-6 bg-foreground transition-all duration-300",
                mobileMenuOpen && "opacity-0",
              )}
            />
            <span
              className={cn(
                "block h-0.5 w-6 bg-foreground transition-all duration-300",
                mobileMenuOpen && "-translate-y-2 -rotate-45 bg-neon",
              )}
            />
          </button>
        </div>
      </div>

      {/* Мобильное меню — полноэкранное glass-оверлей */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            aria-label="Мобильная навигация"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-16 bottom-0 z-40 bg-black/90 backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col items-center gap-2 pt-16">
              {NAV_ITEMS.map((item, i) => {
                const active = isActive(pathname, item.href);
                return (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * i, duration: 0.3 }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "focus-visible-neon block px-6 py-3 font-display text-3xl font-bold transition-colors",
                        active ? "text-neon text-glow" : "text-foreground hover:text-neon",
                      )}
                    >
                      {d(item.key, locale)}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
