import { cvData } from "@/data/cv";
import { resolveShortcutAction } from "@/modules/shortcuts/shortcuts";
import {
  THEME_STORAGE_KEY,
  type ThemeMode,
  nextTheme,
  resolveStoredTheme,
} from "@/modules/theme/theme";

export interface CvClientOptions {
  readonly email?: string;
  readonly printFn?: () => void;
  readonly writeClipboard?: (text: string) => Promise<void>;
  readonly storage?: Pick<Storage, "getItem" | "setItem">;
}

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
}

async function defaultWriteClipboard(text: string): Promise<void> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  throw new Error("Clipboard API unavailable");
}

export function initCvClient(options: CvClientOptions = {}): () => void {
  const email = options.email ?? cvData.profile.email;
  const printFn = options.printFn ?? (() => window.print());
  const writeClipboard = options.writeClipboard ?? defaultWriteClipboard;
  const storage = options.storage;

  function readStorage(key: string): string | null {
    try {
      if (storage) return storage.getItem(key);
      return window.localStorage?.getItem(key) ?? null;
    } catch {
      return null;
    }
  }

  function writeStorage(key: string, value: string): void {
    try {
      if (storage) {
        storage.setItem(key, value);
        return;
      }
      window.localStorage?.setItem(key, value);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  let toastTimer: ReturnType<typeof setTimeout> | undefined;

  const toastEl = document.getElementById("cv-toast");
  const toastMsgEl = document.getElementById("cv-toast-message");

  function showToast(message: string): void {
    if (!toastEl || !toastMsgEl) return;
    toastMsgEl.textContent = message;
    toastEl.dataset.visible = "true";
    if (toastTimer !== undefined) {
      clearTimeout(toastTimer);
    }
    toastTimer = setTimeout(() => {
      toastEl.dataset.visible = "false";
    }, 2400);
  }

  // --- Theme controller ---
  function readCurrentTheme(): ThemeMode {
    return document.documentElement.classList.contains("dark") ? "dark" : "light";
  }

  function applyTheme(mode: ThemeMode, persist: boolean): void {
    const isDark = mode === "dark";
    document.documentElement.classList.toggle("dark", isDark);
    document.documentElement.dataset.theme = mode;

    if (persist) {
      writeStorage(THEME_STORAGE_KEY, mode);
    }

    const toggles = document.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]");
    for (const btn of toggles) {
      btn.setAttribute("aria-pressed", String(!isDark));
      btn.setAttribute(
        "aria-label",
        isDark ? "Switch to Light Editorial theme" : "Switch to Neon Tokyo Dark theme",
      );
      btn.setAttribute(
        "title",
        isDark ? "Switch to Light Editorial theme" : "Switch to Neon Tokyo Dark theme",
      );
    }
  }

  const stored = readStorage(THEME_STORAGE_KEY);
  applyTheme(resolveStoredTheme(stored), false);

  // --- Copy Email helper ---
  async function copyEmail(): Promise<void> {
    try {
      await writeClipboard(email);
      showToast(`Copied ${email}`);
      const labels = document.querySelectorAll<HTMLElement>("[data-copy-email-label]");
      for (const label of labels) {
        const original = label.dataset.originalLabel ?? label.textContent ?? "Email";
        label.dataset.originalLabel = original;
        label.textContent = "Copied!";
        setTimeout(() => {
          label.textContent = original;
        }, 1800);
      }
    } catch {
      showToast(`Email: ${email}`);
    }
  }

  // --- Event delegation ---
  const onClick = (event: MouseEvent): void => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const themeBtn = target.closest<HTMLButtonElement>("[data-theme-toggle]");
    if (themeBtn) {
      const next = nextTheme(readCurrentTheme());
      applyTheme(next, true);
      showToast(next === "dark" ? "Theme: Neon Tokyo Dark" : "Theme: Light Editorial");
      return;
    }

    const printBtn = target.closest<HTMLElement>("[data-print-btn]");
    if (printBtn) {
      printFn();
      return;
    }

    const emailBtn = target.closest<HTMLElement>("[data-copy-email]");
    if (emailBtn) {
      void copyEmail();
    }
  };

  const onKeyDown = (event: KeyboardEvent): void => {
    const action = resolveShortcutAction({
      key: event.key,
      ctrlKey: event.ctrlKey,
      metaKey: event.metaKey,
      altKey: event.altKey,
      isEditableTarget: isEditableElement(event.target),
    });

    if (!action) return;

    if (action.type === "print") {
      event.preventDefault();
      printFn();
      return;
    }

    if (action.type === "copy-email") {
      event.preventDefault();
      void copyEmail();
    }
  };

  document.addEventListener("click", onClick);
  window.addEventListener("keydown", onKeyDown);

  return () => {
    document.removeEventListener("click", onClick);
    window.removeEventListener("keydown", onKeyDown);
    if (toastTimer !== undefined) {
      clearTimeout(toastTimer);
    }
  };
}
