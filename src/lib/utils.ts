import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Объединяет классы Tailwind с учётом конфликтов (DRY для className) */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
