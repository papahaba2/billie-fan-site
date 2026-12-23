import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { NeonButton } from "@/components/ui/NeonButton";

interface StagePlaceholderProps {
  /** Номер этапа, на котором появится страница */
  stage: string;
  title: string;
  description: string;
}

/** Единая заглушка для страниц, контент которых появится на своём этапе */
export function StagePlaceholder({ stage, title, description }: StagePlaceholderProps) {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-7xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <AnimatedSection>
        <p className="font-mono text-xs tracking-widest text-neon uppercase">
          / {stage}
        </p>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-glow sm:text-6xl">
          {title}
        </h1>
        <p className="mx-auto mt-6 max-w-md text-muted-strong">{description}</p>
        <div className="mt-8">
          <NeonButton href="/" variant="outline">
            ← На главную
          </NeonButton>
        </div>
      </AnimatedSection>
    </div>
  );
}
