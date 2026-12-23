import type { Metadata } from "next";
import { StagePlaceholder } from "@/components/sections/StagePlaceholder";

export const metadata: Metadata = {
  title: "Видео",
  description: "Клипы, live-выступления и интервью Billie Eilish.",
};

export default function VideosPage() {
  return (
    <StagePlaceholder
      stage="Stage 7 — Videos"
      title="Видео"
      description="Клипы, концертные выступления и интервью с видеоплеером — появятся на Этапе 7."
    />
  );
}
