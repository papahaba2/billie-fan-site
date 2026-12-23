import Link from "next/link";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  /** Моно-метка вида "/ LATEST NEWS" */
  label: string;
  title: string;
  /** Ссылка «смотреть всё» справа */
  href?: string;
  linkText?: string;
  className?: string;
}

/** Заголовок секции в стиле референсов: mono-метка + крупный тайтл + ссылка */
export function SectionHeader({ label, title, href, linkText, className }: SectionHeaderProps) {
  return (
    <div className={cn("mb-8 flex flex-wrap items-end justify-between gap-4", className)}>
      <div>
        <p className="font-mono text-xs tracking-widest text-neon uppercase">{label}</p>
        <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          {title}
        </h2>
      </div>
      {href && linkText && (
        <Link
          href={href}
          className="focus-visible-neon group inline-flex items-center gap-2 font-mono text-xs tracking-widest text-muted-strong uppercase transition-colors hover:text-neon"
        >
          {linkText}
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </Link>
      )}
    </div>
  );
}
