import type { Metadata } from "next";
import { StagePlaceholder } from "@/components/sections/StagePlaceholder";

export const metadata: Metadata = {
  title: "Биография",
  description: "История, достижения и таймлайн Billie Eilish.",
};

export default function BioPage() {
  return (
    <StagePlaceholder
      stage="Stage 4 — Biography"
      title="Биография"
      description="Ранняя жизнь, карьера и награды с анимированным таймлайном — появятся на Этапе 4."
    />
  );
}
