import type { Metadata } from "next";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { BioAccordion } from "@/components/sections/bio/BioAccordion";
import { ParallaxBlock } from "@/components/sections/bio/ParallaxBlock";
import { Timeline } from "@/components/sections/bio/Timeline";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { BIO_SECTIONS, TIMELINE } from "@/data/bio";
import { DEFAULT_LOCALE } from "@/types";

export const metadata: Metadata = {
  title: "Биография",
  description:
    "История Billie Eilish: ранняя жизнь, карьера, награды и таймлайн с 2001 по 2026 год.",
};

/** Страница биографии (Этап 4): hero-заголовок, parallax, таймлайн, аккордеон */
export default function BioPage() {
  const locale = DEFAULT_LOCALE; // SSR-метаданные; интерактив ниже читает язык из стора

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
      {/* Заголовок страницы */}
      <AnimatedSection>
        <p className="font-mono text-xs tracking-widest text-neon uppercase">
          / Stage 4 — Biography
        </p>
        <h1 className="mt-3 font-display text-5xl font-extrabold tracking-tight text-glow sm:text-7xl">
          {locale === "ru" ? "Биография" : "Biography"}
        </h1>
        <p className="mt-4 max-w-2xl text-muted-strong">
          {locale === "ru"
            ? "От Хайленд-Парка до стадионов мира — путь, который прошли Билли и Финеас вместе."
            : "From Highland Park to the world's stages — the road Billie and Finneas walked together."}
        </p>
      </AnimatedSection>

      {/* Parallax-визуал */}
      <AnimatedSection className="mt-12" delay={0.1}>
        <ParallaxBlock />
      </AnimatedSection>

      {/* Таймлайн */}
      <AnimatedSection className="mt-24" delay={0.05}>
        <SectionHeader
          label="/ Timeline"
          title={locale === "ru" ? "Таймлайн" : "Timeline"}
        />
        <Timeline />
      </AnimatedSection>

      {/* Раскрывающиеся блоки */}
      <AnimatedSection className="mt-24">
        <SectionHeader
          label="/ Story"
          title={locale === "ru" ? "История подробно" : "The story in detail" }
        />
        <div className="max-w-3xl">
          <BioAccordion />
        </div>
      </AnimatedSection>

      {/* Данные для SEO/структуры — тихие ссылки на секции */}
      <nav aria-label="Разделы биографии" className="sr-only">
        <ul>
          {BIO_SECTIONS.map((s) => (
            <li key={s.id}>{s.title.ru}</li>
          ))}
          <li>Таймлайн: {TIMELINE.length} событий</li>
        </ul>
      </nav>
    </div>
  );
}
