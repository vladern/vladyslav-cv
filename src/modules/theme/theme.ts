export type ThemeMode = "dark" | "light";

export const DEFAULT_THEME: ThemeMode = "dark";
export const THEME_STORAGE_KEY = "vk-cv-theme";

export function resolveStoredTheme(raw: string | null | undefined): ThemeMode {
  if (raw === "light" || raw === "dark") {
    return raw;
  }
  return DEFAULT_THEME;
}

export function nextTheme(current: ThemeMode): ThemeMode {
  return current === "dark" ? "light" : "dark";
}
