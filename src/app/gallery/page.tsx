import type { Metadata } from "next";
import { StagePlaceholder } from "@/components/sections/StagePlaceholder";

export const metadata: Metadata = {
  title: "Галерея",
  description: "Фотографии Billie Eilish: концерты, бэкстейдж, портреты.",
};

export default function GalleryPage() {
  return (
    <StagePlaceholder
      stage="Stage 6 — Gallery"
      title="Галерея"
      description="Masonry-сетка, lightbox и категории фото — появятся на Этапе 6."
    />
  );
}
