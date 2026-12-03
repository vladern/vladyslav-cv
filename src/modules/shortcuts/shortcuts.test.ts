import { describe, expect, it } from "vitest";
import { resolveShortcutAction } from "./shortcuts";

describe("keyboard shortcuts resolver", () => {
  it("triggers print on plain P key", () => {
    expect(resolveShortcutAction({ key: "p" })).toEqual({ type: "print" });
    expect(resolveShortcutAction({ key: "P" })).toEqual({ type: "print" });
  });

  it("does not hijack Ctrl+P / Cmd+P so native browser print still works", () => {
    expect(resolveShortcutAction({ key: "p", ctrlKey: true })).toBeNull();
    expect(resolveShortcutAction({ key: "p", metaKey: true })).toBeNull();
  });

  it("triggers copy-email on plain C key, ignoring Ctrl+C / Cmd+C", () => {
    expect(resolveShortcutAction({ key: "c" })).toEqual({ type: "copy-email" });
    expect(resolveShortcutAction({ key: "C" })).toEqual({ type: "copy-email" });
    expect(resolveShortcutAction({ key: "c", ctrlKey: true })).toBeNull();
    expect(resolveShortcutAction({ key: "c", metaKey: true })).toBeNull();
  });

  it("ignores number keys 1, 2, 3 and other unmapped keys", () => {
    expect(resolveShortcutAction({ key: "1" })).toBeNull();
    expect(resolveShortcutAction({ key: "2" })).toBeNull();
    expect(resolveShortcutAction({ key: "3" })).toBeNull();
    expect(resolveShortcutAction({ key: "x" })).toBeNull();
  });

  it("ignores events when typing in editable elements or holding alt/ctrl/meta", () => {
    expect(resolveShortcutAction({ key: "c", isEditableTarget: true })).toBeNull();
    expect(resolveShortcutAction({ key: "p", isEditableTarget: true })).toBeNull();
    expect(resolveShortcutAction({ key: "c", altKey: true })).toBeNull();
  });
});
