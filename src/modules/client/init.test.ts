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
    <button data-cli-preset="astro-modular" data-active="true" type="button">Preset 1</button>
    <button data-cli-preset="nextjs-hexagonal" data-active="false" type="button">Preset 2</button>
    <button data-cli-preset="angular-hexagonal" data-active="false" type="button">Preset 3</button>
    <button id="cli-copy-btn" type="button"><span id="cli-copy-label">Copy Cmd</span></button>
    <button id="cli-reset-btn" type="button">Reset</button>
    <code id="cli-command-text">npx create-fe-arch my-astro-app --framework astro --arch modular --ai low-token</code>
    <div id="cli-steps-list"></div>
    <div id="cli-ready-line"></div>
    <div id="cli-tree-list"></div>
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

  it("switches CLI presets via click and keyboard shortcuts 1-3 and copies command", async () => {
    const writeClipboard = vi.fn().mockResolvedValue(undefined);
    cleanup = initCvClient({
      printFn: vi.fn(),
      writeClipboard,
      storage: createMemoryStorage(),
    });

    window.dispatchEvent(new KeyboardEvent("keydown", { key: "2" }));
    expect(document.getElementById("cli-command-text")?.textContent).toContain(
      "--framework nextjs",
    );
    expect(document.getElementById("cli-tree-list")?.textContent).toContain("domain/");
    expect(document.getElementById("cv-toast-message")?.textContent).toContain("Next.js");

    window.dispatchEvent(new KeyboardEvent("keydown", { key: "3" }));
    expect(document.getElementById("cli-command-text")?.textContent).toContain(
      "--framework angular",
    );

    document.getElementById("cli-copy-btn")?.click();
    await Promise.resolve();
    expect(writeClipboard).toHaveBeenCalledWith(
      "npx create-fe-arch my-angular-app --framework angular --arch hexagonal --ai strict-tdd",
    );

    document.getElementById("cli-reset-btn")?.click();
    expect(document.getElementById("cli-command-text")?.textContent).toContain("--framework astro");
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
