import type { Metadata } from "next";
import { FeaturedContent } from "@/components/sections/FeaturedContent";
import { Hero } from "@/components/sections/Hero";
import { LatestNews } from "@/components/sections/LatestNews";

export const metadata: Metadata = {
  title: "Billie Eilish — Official Fan Site",
  description:
    "Фан-сайт Billie Eilish: биография, дискография, галерея, видео, форум и чат фанатов.",
};

/**
 * Главная страница (Этап 3):
 * Hero с анимацией появления → Latest News → Featured Content.
 * Smooth scroll задан глобально в globals.css.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <LatestNews />
      <FeaturedContent />
    </>
  );
}
