/** Метаданные галереи (Этап 6) — изображения в public/images/gallery */

export type PhotoCategory = "concerts" | "backstage" | "portraits" | "all";

export interface Photo {
  id: string;
  src: string;
  alt: { ru: string; en: string };
  category: Exclude<PhotoCategory, "all">;
  /** Для masonry — примерная высота (aspect-ratio) */
  ratio: string;
}

export const PHOTO_CATEGORIES: { key: PhotoCategory; label: { ru: string; en: string } }[] = [
  { key: "all", label: { ru: "Все", en: "All" } },
  { key: "concerts", label: { ru: "Концерты", en: "Concerts" } },
  { key: "backstage", label: { ru: "Бэкстейдж", en: "Backstage" } },
  { key: "portraits", label: { ru: "Портреты", en: "Portraits" } },
];

export const PHOTOS: Photo[] = [
  { id: "p1", src: "/images/gallery/photo-01.jpg", alt: { ru: "Сцена в неоновом свете", en: "Stage in neon light" }, category: "concerts", ratio: "4/5" },
  { id: "p2", src: "/images/gallery/photo-02.jpg", alt: { ru: "Атмосфера тура", en: "Tour atmosphere" }, category: "backstage", ratio: "4/3" },
  { id: "p3", src: "/images/gallery/photo-03.jpg", alt: { ru: "Портрет в зелёном свете", en: "Portrait in green light" }, category: "portraits", ratio: "1/1" },
  { id: "p4", src: "/images/gallery/photo-04.jpg", alt: { ru: "Вертикальный кадр со сцены", en: "Vertical stage shot" }, category: "concerts", ratio: "2/3" },
  { id: "p5", src: "/images/gallery/photo-05.jpg", alt: { ru: "Панорама площадки", en: "Venue panorama" }, category: "backstage", ratio: "16/11" },
  { id: "p6", src: "/images/gallery/photo-06.jpg", alt: { ru: "Силуэт на бис", en: "Encore silhouette" }, category: "concerts", ratio: "8/9" },
  { id: "p7", src: "/images/gallery/photo-07.jpg", alt: { ru: "Студийный портрет", en: "Studio portrait" }, category: "portraits", ratio: "4/5" },
  { id: "p8", src: "/images/gallery/photo-08.jpg", alt: { ru: "За кулисами", en: "Behind the scenes" }, category: "backstage", ratio: "4/3" },
  { id: "p9", src: "/images/gallery/photo-09.jpg", alt: { ru: "Крупный план", en: "Close-up" }, category: "portraits", ratio: "1/1" },
  { id: "p10", src: "/images/gallery/photo-10.jpg", alt: { ru: "Финал выступления", en: "Show finale" }, category: "concerts", ratio: "2/3" },
  { id: "p11", src: "/images/gallery/photo-11.jpg", alt: { ru: "Свет прожекторов", en: "Spotlights" }, category: "backstage", ratio: "16/11" },
  { id: "p12", src: "/images/gallery/photo-12.jpg", alt: { ru: "Образ артиста", en: "Artist look" }, category: "portraits", ratio: "8/9" },
];
