"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { NAV_ITEMS, d } from "@/lib/i18n";
import { useUiStore } from "@/store/use-ui-store";

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/billieeilish/" },
  { label: "YouTube", href: "https://www.youtube.com/@billieeilish" },
  { label: "X", href: "https://x.com/billieeilish" },
  { label: "TikTok", href: "https://www.tiktok.com/@billieeilish" },
] as const;

export function Footer() {
  const locale = useUiStore((s) => s.locale);
  // Год читаем в effect: new Date() в клиентском рендере нельзя при prerender (Next 16)
  const [year, setYear] = useState("2026");
  useEffect(() => {
    setYear(String(new Date().getFullYear()));
  }, []);

  return (
    <footer className="glass-strong mt-auto border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          {/* Бренд */}
          <div className="max-w-xs">
            <p className="font-display text-2xl font-extrabold tracking-tight">
              BILLIE<span className="text-neon">.</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {d("footer.tagline", locale)} — {d("footer.rights", locale)}.
            </p>
          </div>

          {/* Навигация */}
          <nav aria-label="Футер-навигация">
            <p className="font-mono text-xs tracking-widest text-neon uppercase">/ navigation</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="focus-visible-neon text-sm text-muted-strong transition-colors hover:text-neon"
                  >
                    {d(item.key, locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Соцсети — ссылки на официальные аккаунты артиста */}
          <div>
            <p className="font-mono text-xs tracking-widest text-neon uppercase">/ social</p>
            <ul className="mt-4 flex gap-4">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="focus-visible-neon glass inline-flex h-10 w-10 items-center justify-center rounded-full font-mono text-xs text-muted-strong transition-all hover:text-neon hover:glow-neon"
                  >
                    {s.label.slice(0, 2).toUpperCase()}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6">
          <p className="text-xs leading-relaxed text-muted">
            © {year} Billie Eilish Fan Site. {d("footer.disclaimer", locale)}
          </p>
        </div>
      </div>
    </footer>
  );
}
