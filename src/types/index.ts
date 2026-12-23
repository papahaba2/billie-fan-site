/** Двуязычность сайта */
export type Locale = "ru" | "en";

/** Текст с переводами — базовый контракт для всего контента */
export type LocalizedText = Record<Locale, string>;

export const DEFAULT_LOCALE: Locale = "ru";
export const LOCALES: Locale[] = ["ru", "en"];
