import type { Metadata } from "next";
import { StagePlaceholder } from "@/components/sections/StagePlaceholder";

export const metadata: Metadata = {
  title: "Дискография",
  description: "Альбомы, треки и интерактивный плеер Billie Eilish.",
};

export default function DiscographyPage() {
  return (
    <StagePlaceholder
      stage="Stage 5 — Discography"
      title="Дискография"
      description="Альбомы, треки, фильтры и аудио-превью — появятся на Этапе 5."
    />
  );
}
