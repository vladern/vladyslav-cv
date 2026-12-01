import { cvData } from "@/data/cv";
import {
  type CliPreset,
  DEFAULT_PRESET_ID,
  getPresetById,
  getPresetByShortcut,
} from "@/modules/cli-sandbox/presets";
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

  let activePresetId: string = DEFAULT_PRESET_ID;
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

  // --- CLI Sandbox renderer ---
  function renderPreset(preset: CliPreset): void {
    activePresetId = preset.id;

    const cmdEl = document.getElementById("cli-command-text");
    const stepsEl = document.getElementById("cli-steps-list");
    const readyEl = document.getElementById("cli-ready-line");
    const treeEl = document.getElementById("cli-tree-list");

    if (cmdEl) {
      cmdEl.textContent = preset.command;
    }

    if (stepsEl) {
      stepsEl.replaceChildren(
        ...preset.steps.map((step) => {
          const line = document.createElement("div");
          line.className = "text-terminal-muted";
          line.textContent = step;
          return line;
        }),
      );
    }

    if (readyEl) {
      readyEl.textContent = `✓ ${preset.readyLine}`;
    }

    if (treeEl) {
      treeEl.replaceChildren(
        ...preset.tree.map((item) => {
          const row = document.createElement("div");
          row.className = "whitespace-pre";

          const prefixSpan = document.createElement("span");
          prefixSpan.className = "text-terminal-muted";
          prefixSpan.textContent = item.prefix;
          row.appendChild(prefixSpan);

          const nameSpan = document.createElement("span");
          if (item.highlight === "primary") {
            nameSpan.className = "text-[#ff2d78] font-semibold";
          } else if (item.highlight === "secondary") {
            nameSpan.className = "text-[#00ffcc] font-semibold";
          } else if (item.highlight === "tertiary") {
            nameSpan.className = "text-[#ffe04a] font-semibold";
          } else {
            nameSpan.className = "text-[#e5e7eb]";
          }
          nameSpan.textContent = item.name;
          row.appendChild(nameSpan);

          if (item.comment) {
            const commentSpan = document.createElement("span");
            commentSpan.className = "text-[#8e88a6]";
            commentSpan.textContent = `  # ${item.comment}`;
            row.appendChild(commentSpan);
          }

          return row;
        }),
      );
    }

    const presetButtons = document.querySelectorAll<HTMLButtonElement>("[data-cli-preset]");
    for (const btn of presetButtons) {
      const isSelected = btn.dataset.cliPreset === preset.id;
      btn.dataset.active = String(isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    }
  }

  function selectPresetById(id: string, announce = false): void {
    const preset = getPresetById(id);
    renderPreset(preset);
    if (announce) {
      showToast(`CLI Preset [${preset.shortcut}]: ${preset.label}`);
    }
  }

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

  // --- Copy CLI command helper ---
  async function copyCliCommand(): Promise<void> {
    const preset = getPresetById(activePresetId);
    try {
      await writeClipboard(preset.command);
      showToast("Copied create-fe-arch command");
      const label = document.getElementById("cli-copy-label");
      if (label) {
        label.textContent = "Copied!";
        setTimeout(() => {
          label.textContent = "Copy Cmd";
        }, 1800);
      }
    } catch {
      showToast(preset.command);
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
      return;
    }

    const presetBtn = target.closest<HTMLButtonElement>("[data-cli-preset]");
    if (presetBtn?.dataset.cliPreset) {
      selectPresetById(presetBtn.dataset.cliPreset, false);
      return;
    }

    if (target.closest("#cli-reset-btn")) {
      selectPresetById(DEFAULT_PRESET_ID, true);
      return;
    }

    if (target.closest("#cli-copy-btn")) {
      void copyCliCommand();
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
      return;
    }

    if (action.type === "select-preset") {
      const preset = getPresetByShortcut(action.shortcut);
      if (preset) {
        selectPresetById(preset.id, true);
      }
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
