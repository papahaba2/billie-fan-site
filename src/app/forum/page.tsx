import type { Metadata } from "next";
import { StagePlaceholder } from "@/components/sections/StagePlaceholder";

export const metadata: Metadata = {
  title: "Форум",
  description: "Темы и обсуждения фанатов Billie Eilish.",
};

export default function ForumPage() {
  return (
    <StagePlaceholder
      stage="Stage 9 — Forum"
      title="Форум"
      description="Темы, обсуждения и комментарии в реальном времени — появятся на Этапе 9."
    />
  );
}
