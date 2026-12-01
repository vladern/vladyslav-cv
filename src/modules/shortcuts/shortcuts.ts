import type { PresetShortcut } from "../cli-sandbox/presets";

export interface ShortcutKeyInput {
  readonly key: string;
  readonly ctrlKey?: boolean;
  readonly metaKey?: boolean;
  readonly altKey?: boolean;
  readonly isEditableTarget?: boolean;
}

export type ShortcutAction =
  | { readonly type: "print" }
  | { readonly type: "copy-email" }
  | { readonly type: "select-preset"; readonly shortcut: PresetShortcut };

export function resolveShortcutAction(input: ShortcutKeyInput): ShortcutAction | null {
  if (input.isEditableTarget || input.ctrlKey || input.metaKey || input.altKey) {
    return null;
  }

  const normalized = input.key.toLowerCase();

  if (normalized === "p") {
    return { type: "print" };
  }

  if (normalized === "c") {
    return { type: "copy-email" };
  }

  if (normalized === "1" || normalized === "2" || normalized === "3") {
    return { type: "select-preset", shortcut: normalized };
  }

  return null;
}
