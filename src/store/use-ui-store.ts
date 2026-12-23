import { create } from "zustand";
import { DEFAULT_LOCALE, type Locale } from "@/types";

interface UiState {
  /** Текущий язык интерфейса */
  locale: Locale;
  setLocale: (locale: Locale) => void;
  /** Открыто ли мобильное меню */
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  closeMobileMenu: () => void;
}

export const useUiStore = create<UiState>((set) => ({
  locale: DEFAULT_LOCALE,
  setLocale: (locale) => set({ locale }),
  mobileMenuOpen: false,
  setMobileMenuOpen: (mobileMenuOpen) => set({ mobileMenuOpen }),
  closeMobileMenu: () => set({ mobileMenuOpen: false }),
}));
