import type { Metadata } from "next";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { AlbumGrid } from "@/components/discography/AlbumGrid";

export const metadata: Metadata = {
  title: "Дискография",
  description:
    "Альбомы и EP Billie Eilish: трек-листы, фильтры по годам и типам, интерактивный плеер.",
};

/** Страница дискографии (Этап 5) */
export default function DiscographyPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
      <AnimatedSection>
        <p className="font-mono text-xs tracking-widest text-neon uppercase">
          / Stage 5 — Discography
        </p>
        <h1 className="mt-3 font-display text-5xl font-extrabold tracking-tight text-glow sm:text-7xl">
          Дискография
        </h1>
        <p className="mt-4 max-w-2xl text-muted-strong">
          Четыре релиза с полными трек-листами. Нажми на альбом — откроется
          список треков с превью-плеером.
        </p>
      </AnimatedSection>

      <AnimatedSection className="mt-12" delay={0.1}>
        <AlbumGrid />
      </AnimatedSection>
    </div>
  );
}
