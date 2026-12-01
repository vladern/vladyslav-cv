import { describe, expect, it } from "vitest";
import { DEFAULT_THEME, THEME_STORAGE_KEY, nextTheme, resolveStoredTheme } from "./theme";

describe("theme module", () => {
  it("defaults to dark (Neon Tokyo) when storage is empty or invalid", () => {
    expect(DEFAULT_THEME).toBe("dark");
    expect(resolveStoredTheme(null)).toBe("dark");
    expect(resolveStoredTheme("")).toBe("dark");
    expect(resolveStoredTheme("neon-invalid")).toBe("dark");
  });

  it("resolves persisted light and dark themes", () => {
    expect(resolveStoredTheme("light")).toBe("light");
    expect(resolveStoredTheme("dark")).toBe("dark");
  });

  it("toggles cleanly between dark and light", () => {
    expect(nextTheme("dark")).toBe("light");
    expect(nextTheme("light")).toBe("dark");
  });

  it("uses a stable storage key", () => {
    expect(THEME_STORAGE_KEY).toBe("vk-cv-theme");
  });
});
