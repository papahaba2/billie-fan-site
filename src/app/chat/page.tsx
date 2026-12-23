import type { Metadata } from "next";
import { StagePlaceholder } from "@/components/sections/StagePlaceholder";

export const metadata: Metadata = {
  title: "Чат",
  description: "Real-time чат фанатов Billie Eilish.",
};

export default function ChatPage() {
  return (
    <StagePlaceholder
      stage="Stage 10 — Chat"
      title="Чат"
      description="Общение фанатов в реальном времени — появится на Этапе 10."
    />
  );
}
