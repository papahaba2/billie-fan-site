/** Полная дискография — трек-листы сверены с Wikipedia (2026) */

export type AlbumType = "album" | "ep";

export interface Track {
  n: number;
  title: string;
  /** Длительность в секундах — для симуляции превью-плеера */
  duration: number;
}

export interface Album {
  id: string;
  title: string;
  year: number;
  type: AlbumType;
  /** Короткое описание для карточки */
  description: string;
  /** Градиент «обложки» */
  cover: string;
  tracks: Track[];
}

const t = (n: number, title: string, duration: string): Track => {
  const [m, s] = duration.split(":").map(Number);
  return { n, title, duration: m * 60 + s };
};

export const DISCOGRAPHY: Album[] = [
  {
    id: "mhs",
    title: "Hit Me Hard and Soft",
    year: 2024,
    type: "album",
    description: "Третий студийный альбом. 10 треков, №1 в 20+ странах.",
    cover: "linear-gradient(145deg,#0a2f55 0%,#001b33 45%,#00ff88 160%)",
    tracks: [
      t(1, "Skinny", "3:39"),
      t(2, "Lunch", "3:00"),
      t(3, "Chihiro", "5:03"),
      t(4, "Birds of a Feather", "3:30"),
      t(5, "Wildflower", "4:21"),
      t(6, "The Greatest", "4:53"),
      t(7, "L'Amour de Ma Vie", "5:33"),
      t(8, "The Diner", "3:06"),
      t(9, "Bittersuite", "4:58"),
      t(10, "Blue", "5:43"),
    ],
  },
  {
    id: "hte",
    title: "Happier Than Ever",
    year: 2021,
    type: "album",
    description: "Второй студийный альбом. 16 треков, №1 Billboard 200.",
    cover: "linear-gradient(145deg,#c9a46a 0%,#6b4f2a 50%,#1a1208 100%)",
    tracks: [
      t(1, "Getting Older", "4:04"),
      t(2, "I Didn't Change My Number", "2:38"),
      t(3, "Billie Bossa Nova", "3:16"),
      t(4, "My Future", "3:30"),
      t(5, "Oxytocin", "3:30"),
      t(6, "Goldwing", "2:31"),
      t(7, "Lost Cause", "3:32"),
      t(8, "Halley's Comet", "3:54"),
      t(9, "Not My Responsibility", "3:47"),
      t(10, "Overheated", "3:34"),
      t(11, "Everybody Dies", "3:26"),
      t(12, "Your Power", "4:05"),
      t(13, "NDA", "3:15"),
      t(14, "Therefore I Am", "2:53"),
      t(15, "Happier Than Ever", "4:58"),
      t(16, "Male Fantasy", "3:14"),
    ],
  },
  {
    id: "wwafsdwg",
    title: "When We All Fall Asleep, Where Do We Go?",
    year: 2019,
    type: "album",
    description: "Дебютный альбом. 14 треков, «bad guy» — Diamond (RIAA).",
    cover: "linear-gradient(145deg,#1c1c1c 0%,#000 55%,#00ff88 180%)",
    tracks: [
      t(1, "!!!!!!!", "0:14"),
      t(2, "Bad Guy", "3:14"),
      t(3, "Xanny", "4:04"),
      t(4, "You Should See Me in a Crown", "3:01"),
      t(5, "All the Good Girls Go to Hell", "3:14"),
      t(6, "Wish You Were Gay", "3:42"),
      t(7, "When the Party's Over", "3:16"),
      t(8, "8", "2:53"),
      t(9, "My Strange Addiction", "3:00"),
      t(10, "Bury a Friend", "3:13"),
      t(11, "Ilomilo", "2:36"),
      t(12, "Listen Before I Go", "4:06"),
      t(13, "I Love You", "4:20"),
      t(14, "Goodbye", "1:59"),
    ],
  },
  {
    id: "dsam",
    title: "Don't Smile at Me",
    year: 2017,
    type: "ep",
    description: "Дебютный EP, с которого всё началось. 8 треков.",
    cover: "linear-gradient(145deg,#3d1c4f 0%,#12061c 55%,#ff3d8a 190%)",
    tracks: [
      t(1, "Copycat", "3:15"),
      t(2, "Idontwannabeyouanymore", "3:23"),
      t(3, "My Boy", "2:50"),
      t(4, "Watch", "2:57"),
      t(5, "Party Favor", "3:24"),
      t(6, "Bellyache", "3:00"),
      t(7, "Ocean Eyes", "3:20"),
      t(8, "Hostage", "2:37"),
    ],
  },
];

export const fmtTime = (sec: number): string => {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
};
