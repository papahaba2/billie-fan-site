import type { Metadata } from "next";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";

export const metadata: Metadata = {
  title: "Галерея",
  description:
    "Фотогалерея фан-сайта Billie Eilish: концерты, бэкстейдж и портреты — masonry-сетка с lightbox.",
};

/** Страница галереи (Этап 6) */
export default function GalleryPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
      <AnimatedSection>
        <p className="font-mono text-xs tracking-widest text-neon uppercase">
          / Stage 6 — Gallery
        </p>
        <h1 className="mt-3 font-display text-5xl font-extrabold tracking-tight text-glow sm:text-7xl">
          Галерея
        </h1>
        <p className="mt-4 max-w-2xl text-muted-strong">
          Категории, masonry-сетка и lightbox со стрелками и клавиатурой
          (Esc / ← / →).
        </p>
      </AnimatedSection>

      <AnimatedSection className="mt-12" delay={0.1}>
        <GalleryGrid />
      </AnimatedSection>
    </div>
  );
}
