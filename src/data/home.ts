import type { LocalizedText } from "@/types";

/** Моковые данные главной страницы (Этап 3) — заменятся на Supabase на Этапе 8 */

export interface NewsItem {
  id: string;
  date: LocalizedText;
  tag: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
}

export interface FeaturedItem {
  id: string;
  index: string;
  year: string;
  type: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  href: string;
}

export interface StatItem {
  value: string;
  label: LocalizedText;
}

/** Статистика — проверенные данные (Wikipedia, 2026) */
export const STATS: StatItem[] = [
  { value: "10", label: { ru: "наград Grammy", en: "Grammy Awards" } },
  { value: "2", label: { ru: "премии «Оскар»", en: "Academy Awards" } },
  { value: "3", label: { ru: "студийных альбома", en: "studio albums" } },
  { value: "2015", label: { ru: "с начала карьеры", en: "active since" } },
];

export const NEWS: NewsItem[] = [
  {
    id: "news-1",
    date: { ru: "17 мая 2024", en: "May 17, 2024" },
    tag: { ru: "Альбом", en: "Album" },
    title: {
      ru: "Hit Me Hard and Soft — третий студийный альбом",
      en: "Hit Me Hard and Soft — third studio album",
    },
    excerpt: {
      ru: "Альбом собрал тысячи просмотров за первые сутки и возглавил чарты по всему миру.",
      en: "The album gathered millions of streams in its first days and topped charts worldwide.",
    },
  },
  {
    id: "news-2",
    date: { ru: "11 августа 2024", en: "August 11, 2024" },
    tag: { ru: "Выступление", en: "Performance" },
    title: {
      ru: "«Birds of a Feather» на церемонии закрытия Олимпиады",
      en: "\"Birds of a Feather\" at the Olympics closing ceremony",
    },
    excerpt: {
      ru: "Выступление в Лонг-Бич стало частью передачи Олимпиады-2028 Лос-Анджелесу.",
      en: "The Long Beach performance was part of the handover to Los Angeles 2028.",
    },
  },
  {
    id: "news-3",
    date: { ru: "8 мая 2026", en: "May 8, 2026" },
    tag: { ru: "Кино", en: "Film" },
    title: {
      ru: "Концертный фильм Hit Me Hard and Soft: The Tour (Live in 3D)",
      en: "Concert film Hit Me Hard and Soft: The Tour (Live in 3D)",
    },
    excerpt: {
      ru: "Совместно с Джеймсом Кэмероном — в кинотеатрах с 8 мая 2026 года.",
      en: "Co-directed with James Cameron — in theaters since May 8, 2026.",
    },
  },
];

export const FEATURED: FeaturedItem[] = [
  {
    id: "feat-1",
    index: "01",
    year: "2019",
    type: { ru: "Альбом", en: "Album" },
    title: {
      ru: "When We All Fall Asleep, Where Do We Go?",
      en: "When We All Fall Asleep, Where Do We Go?",
    },
    description: {
      ru: "Дебютный альбом на вершине Billboard 200 и хит «bad guy».",
      en: "Debut album atop the Billboard 200 with the hit \"bad guy\".",
    },
    href: "/discography",
  },
  {
    id: "feat-2",
    index: "02",
    year: "2021",
    type: { ru: "Альбом", en: "Album" },
    title: { ru: "Happier Than Ever", en: "Happier Than Ever" },
    description: {
      ru: "Второй альбом: «my future», «therefore i am», «your power».",
      en: "Second album: \"my future\", \"therefore i am\", \"your power\".",
    },
    href: "/discography",
  },
  {
    id: "feat-3",
    index: "03",
    year: "2024",
    type: { ru: "Альбом", en: "Album" },
    title: { ru: "Hit Me Hard and Soft", en: "Hit Me Hard and Soft" },
    description: {
      ru: "«birds of a feather» — самая стриминговая песня 2024 года.",
      en: "\"birds of a feather\" — the most-streamed song of 2024.",
    },
    href: "/discography",
  },
  {
    id: "feat-4",
    index: "04",
    year: "2017",
    type: { ru: "EP", en: "EP" },
    title: { ru: "Don't Smile at Me", en: "Don't Smile at Me" },
    description: {
      ru: "Дебютный EP, с которого всё началось: «copycat», «watch».",
      en: "The debut EP where it all began: \"copycat\", \"watch\".",
    },
    href: "/discography",
  },
];
