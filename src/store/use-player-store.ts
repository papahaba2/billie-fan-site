import { create } from "zustand";
import type { Album, Track } from "@/data/discography";

interface PlayerState {
  /** Альбом текущего трека (для модалки/контекста) */
  album: Album | null;
  track: Track | null;
  isPlaying: boolean;
  /** Прогресс 0–1 */
  progress: number;
  play: (album: Album, track: Track) => void;
  toggle: () => void;
  stop: () => void;
  setProgress: (p: number) => void;
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
  album: null,
  track: null,
  isPlaying: false,
  progress: 0,
  play: (album, track) => {
    const same = get().track?.n === track.n && get().album?.id === album.id;
    if (same) {
      set({ isPlaying: !get().isPlaying });
    } else {
      set({ album, track, isPlaying: true, progress: 0 });
    }
  },
  toggle: () => set({ isPlaying: !get().isPlaying }),
  stop: () => set({ album: null, track: null, isPlaying: false, progress: 0 }),
  setProgress: (progress) => set({ progress }),
}));
