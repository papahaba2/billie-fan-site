import type { LocalizedText } from "@/types";

/** Официальные клипы — ID сверены с Wikipedia (External music video) */

export type VideoCategory = "all" | "clips" | "live" | "interviews";

export interface Video {
  id: string;
  youtubeId: string;
  title: string;
  year: number;
  category: Exclude<VideoCategory, "all">;
  duration: string;
}

export const VIDEO_CATEGORIES: { key: VideoCategory; label: LocalizedText }[] = [
  { key: "all", label: { ru: "Все", en: "All" } },
  { key: "clips", label: { ru: "Клипы", en: "Music videos" } },
  { key: "live", label: { ru: "Live", en: "Live" } },
  { key: "interviews", label: { ru: "Интервью", en: "Interviews" } },
];

export const VIDEOS: Video[] = [
  { id: "v1", youtubeId: "DyDfgMOUjCI", title: "bad guy", year: 2019, category: "clips", duration: "3:14" },
  { id: "v2", youtubeId: "HUHC9tYz8ik", title: "bury a friend", year: 2019, category: "clips", duration: "3:31" },
  { id: "v3", youtubeId: "pbMwTqkKSps", title: "when the party's over", year: 2018, category: "clips", duration: "3:32" },
  { id: "v4", youtubeId: "EgBJmlPo8Xw", title: "everything i wanted", year: 2019, category: "clips", duration: "4:05" },
  { id: "v5", youtubeId: "fzeWc3zh01g", title: "your power", year: 2021, category: "clips", duration: "4:50" },
  { id: "v6", youtubeId: "RUQl6YcMalg", title: "therefore i am", year: 2020, category: "clips", duration: "3:15" },
  { id: "v7", youtubeId: "5GJWxDKyk3A", title: "happier than ever", year: 2021, category: "clips", duration: "5:00" },
  { id: "v8", youtubeId: "V9PVRfjEBTI", title: "birds of a feather", year: 2024, category: "clips", duration: "3:45" },
  { id: "v9", youtubeId: "MB3VkzPdgLA", title: "lunch", year: 2024, category: "clips", duration: "3:05" },
  { id: "v10", youtubeId: "cW8VLC9nnTo", title: "what was i made for?", year: 2023, category: "clips", duration: "3:42" },
  { id: "v11", youtubeId: "LZyybvVx-js", title: "xanny", year: 2019, category: "clips", duration: "4:04" },
  { id: "v12", youtubeId: "coLerbRvgsQ", title: "you should see me in a crown", year: 2018, category: "clips", duration: "3:01" },
];

/** Превью-обложка YouTube (hqdefault всегда доступен) */
export const thumb = (youtubeId: string) =>
  `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
