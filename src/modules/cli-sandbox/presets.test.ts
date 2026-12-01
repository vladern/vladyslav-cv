import { describe, expect, it } from "vitest";
import { CLI_PRESETS, DEFAULT_PRESET_ID, getPresetById, getPresetByShortcut } from "./presets";

describe("CLI Sandbox presets (create-fe-arch)", () => {
  it("defines the 3 exact presets required by SPEC.md", () => {
    expect(CLI_PRESETS).toHaveLength(3);
    expect(CLI_PRESETS.map((p) => p.label)).toEqual([
      "Astro + Modular + Low-Token",
      "Next.js + Hexagonal + Strict TDD",
      "Angular + Hexagonal + Strict TDD",
    ]);
  });

  it("provides valid npx create-fe-arch commands for every preset", () => {
    for (const preset of CLI_PRESETS) {
      expect(preset.command.startsWith("npx create-fe-arch")).toBe(true);
      expect(preset.tree.length).toBeGreaterThanOrEqual(5);
      expect(preset.steps.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("resolves presets by id and falls back to default", () => {
    expect(getPresetById("astro-modular").id).toBe("astro-modular");
    expect(getPresetById("nextjs-hexagonal").id).toBe("nextjs-hexagonal");
    expect(getPresetById("angular-hexagonal").id).toBe("angular-hexagonal");
    expect(getPresetById("unknown-id").id).toBe(DEFAULT_PRESET_ID);
  });

  it("maps keyboard shortcuts 1, 2, 3 to the three presets", () => {
    expect(getPresetByShortcut("1")?.id).toBe("astro-modular");
    expect(getPresetByShortcut("2")?.id).toBe("nextjs-hexagonal");
    expect(getPresetByShortcut("3")?.id).toBe("angular-hexagonal");
    expect(getPresetByShortcut("4")).toBeUndefined();
  });

  it("does not include fabricated metrics or fake millisecond timings", () => {
    const serialized = JSON.stringify(CLI_PRESETS);
    expect(serialized).not.toMatch(/\d+ms/);
    expect(serialized).not.toContain("telecare");
    expect(serialized).not.toContain("v1.4.2");
    expect(serialized).not.toContain("prisma");
    expect(serialized).not.toContain("redis");
  });
});
