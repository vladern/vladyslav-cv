export interface ShortcutKeyInput {
  readonly key: string;
  readonly ctrlKey?: boolean;
  readonly metaKey?: boolean;
  readonly altKey?: boolean;
  readonly isEditableTarget?: boolean;
}

export type ShortcutAction = { readonly type: "print" } | { readonly type: "copy-email" };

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

  return null;
}
