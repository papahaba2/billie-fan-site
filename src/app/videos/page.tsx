import type { Metadata } from "next";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { VideoGrid } from "@/components/videos/VideoGrid";

export const metadata: Metadata = {
  title: "Видео",
  description:
    "Клипы Billie Eilish на YouTube: bad guy, birds of a feather, lunch и другие — с встроенным плеером.",
};

/** Страница видео (Этап 7) */
export default function VideosPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
      <AnimatedSection>
        <p className="font-mono text-xs tracking-widest text-neon uppercase">
          / Stage 7 — Videos
        </p>
        <h1 className="mt-3 font-display text-5xl font-extrabold tracking-tight text-glow sm:text-7xl">
          Видео
        </h1>
        <p className="mt-4 max-w-2xl text-muted-strong">
          Официальные клипы с YouTube — ID сверены с Wikipedia. Клик по
          превью открывает плеер в модальном окне.
        </p>
      </AnimatedSection>

      <AnimatedSection className="mt-12" delay={0.1}>
        <VideoGrid />
      </AnimatedSection>
    </div>
  );
}
