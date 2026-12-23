import type { Locale, LocalizedText } from "@/types";

/** Словарь для двуязычности — пополняется по мере роста контента */
const dict = {
  nav: {
    home: { ru: "Главная", en: "Home" },
    bio: { ru: "Биография", en: "Biography" },
    discography: { ru: "Дискография", en: "Discography" },
    gallery: { ru: "Галерея", en: "Gallery" },
    videos: { ru: "Видео", en: "Videos" },
    forum: { ru: "Форум", en: "Forum" },
    chat: { ru: "Чат", en: "Chat" },
  },
  footer: {
    disclaimer: {
      ru: "Неофициальный фан-проект. Все права на материалы принадлежат их владельцам.",
      en: "Unofficial fan project. All rights to materials belong to their owners.",
    },
    rights: { ru: "Сделано с любовью к музыке", en: "Made with love for the music" },
    tagline: { ru: "Фан-сайт Billie Eilish", en: "Billie Eilish Fan Site" },
  },
  header: {
    menu: { ru: "Меню", en: "Menu" },
    close: { ru: "Закрыть", en: "Close" },
  },
} as const satisfies Record<string, Record<string, LocalizedText>>;

type Dict = typeof dict;

/** Составные ключи вида "nav.home", "footer.disclaimer" — выводятся из структуры словаря */
export type DictKey = {
  [G in keyof Dict]: `${G & string}.${keyof Dict[G] & string}`;
}[keyof Dict];

/** Локализованная строка: d("nav.home", "ru") → "Главная" */
export function d(key: DictKey, locale: Locale): string {
  const dotIndex = key.indexOf(".");
  const group = key.slice(0, dotIndex) as keyof Dict;
  const item = key.slice(dotIndex + 1) as keyof Dict[keyof Dict];
  return dict[group][item][locale];
}

/** Навигационные пункты — единый источник для Header и Footer */
export const NAV_ITEMS: { href: string; key: DictKey }[] = [
  { href: "/", key: "nav.home" },
  { href: "/bio", key: "nav.bio" },
  { href: "/discography", key: "nav.discography" },
  { href: "/gallery", key: "nav.gallery" },
  { href: "/videos", key: "nav.videos" },
  { href: "/forum", key: "nav.forum" },
  { href: "/chat", key: "nav.chat" },
];
