"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { BIO_SECTIONS } from "@/data/bio";
import { GlassCard } from "@/components/ui/GlassCard";
import { cn } from "@/lib/utils";
import { useUiStore } from "@/store/use-ui-store";

/**
 * Раскрывающиеся блоки биографии (аккордеон).
 * Открыт по умолчанию первый блок; переключение — плавная высота.
 */
export function BioAccordion() {
  const locale = useUiStore((s) => s.locale);
  const [openId, setOpenId] = useState<string | null>(BIO_SECTIONS[0]?.id ?? null);

  return (
    <div className="flex flex-col gap-4">
      {BIO_SECTIONS.map((section) => {
        const isOpen = openId === section.id;
        return (
          <GlassCard key={section.id} className="overflow-hidden">
            <h3>
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : section.id)}
                aria-expanded={isOpen}
                aria-controls={`bio-panel-${section.id}`}
                className="focus-visible-neon flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span>
                  <span className="block font-mono text-[11px] tracking-widest text-neon uppercase">
                    {section.label[locale]}
                  </span>
                  <span className="mt-1 block font-display text-xl font-bold">
                    {section.title[locale]}
                  </span>
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-neon/40 font-mono text-neon transition-transform duration-300",
                    isOpen && "rotate-45 bg-neon/10",
                  )}
                >
                  +
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`bio-panel-${section.id}`}
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
                  className="overflow-hidden"
                >
                  <div className="space-y-4 px-6 pb-6">
                    {section.paragraphs.map((p, i) => (
                      <p key={i} className="leading-relaxed text-muted-strong">
                        {p[locale]}
                      </p>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </GlassCard>
        );
      })}
    </div>
  );
}
