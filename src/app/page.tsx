/**
 * Главная страница — заглушка Этапа 1.
 * Полноценный Hero + секции появятся на Этапе 3.
 */
export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-24 text-center">
      <p className="font-mono text-sm tracking-widest text-neon uppercase">
        / Stage 1 — Project setup
      </p>
      <h1 className="font-display text-5xl font-extrabold tracking-tight text-glow text-neon sm:text-7xl">
        Billie Eilish
      </h1>
      <p className="max-w-md text-muted-strong">
        Фан-сайт в стиле liquid glass. Проект инициализирован — дальше базовые
        компоненты и главная страница.
      </p>
      <div className="glass rounded-card px-6 py-3 font-mono text-xs text-muted">
        next 16 · react 19 · tailwind 4 · framer-motion · gsap · zustand
      </div>
    </main>
  );
}
