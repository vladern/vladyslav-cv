import { THEME_STORAGE_KEY } from "@/modules/theme/theme";
// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { initCvClient } from "./init";

function createMemoryStorage() {
  const store = new Map<string, string>();
  return {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
  };
}

function setupDom(): void {
  document.documentElement.className = "dark";
  document.body.innerHTML = `
    <div id="cv-toast" data-visible="false">
      <span id="cv-toast-message"></span>
    </div>
    <button data-theme-toggle type="button">Toggle</button>
    <button data-print-btn type="button">Print</button>
    <button data-copy-email type="button">
      <span data-copy-email-label>Email</span>
    </button>
  `;
}

describe("initCvClient DOM integration", () => {
  let cleanup: (() => void) | undefined;

  beforeEach(() => {
    setupDom();
  });

  afterEach(() => {
    cleanup?.();
    cleanup = undefined;
  });

  it("toggles between dark and light themes and persists to storage", () => {
    const storage = createMemoryStorage();
    cleanup = initCvClient({
      printFn: vi.fn(),
      writeClipboard: vi.fn().mockResolvedValue(undefined),
      storage,
    });

    const toggle = document.querySelector<HTMLButtonElement>("[data-theme-toggle]");
    expect(document.documentElement.classList.contains("dark")).toBe(true);

    toggle?.click();
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(storage.getItem(THEME_STORAGE_KEY)).toBe("light");

    toggle?.click();
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(storage.getItem(THEME_STORAGE_KEY)).toBe("dark");
  });

  it("handles P shortcut for print and C shortcut for copying real email with toast", async () => {
    const printFn = vi.fn();
    const writeClipboard = vi.fn().mockResolvedValue(undefined);
    cleanup = initCvClient({
      printFn,
      writeClipboard,
      storage: createMemoryStorage(),
    });

    window.dispatchEvent(new KeyboardEvent("keydown", { key: "p" }));
    expect(printFn).toHaveBeenCalledTimes(1);

    window.dispatchEvent(new KeyboardEvent("keydown", { key: "c" }));
    await Promise.resolve();
    expect(writeClipboard).toHaveBeenCalledWith("vladys.3234@gmail.com");
    expect(document.getElementById("cv-toast")?.dataset.visible).toBe("true");
    expect(document.getElementById("cv-toast-message")?.textContent).toBe(
      "Copied vladys.3234@gmail.com",
    );
  });
});
