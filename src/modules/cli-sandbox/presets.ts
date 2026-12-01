export type PresetId = "astro-modular" | "nextjs-hexagonal" | "angular-hexagonal";
export type PresetShortcut = "1" | "2" | "3";

export interface TreeLine {
  readonly prefix: string;
  readonly name: string;
  readonly comment?: string;
  readonly highlight?: "primary" | "secondary" | "tertiary";
}

export interface CliPreset {
  readonly id: PresetId;
  readonly shortcut: PresetShortcut;
  readonly label: string;
  readonly shortLabel: string;
  readonly framework: "Astro" | "Next.js" | "Angular";
  readonly architecture: "Modular" | "Hexagonal";
  readonly aiProfile: "Low-Token" | "Strict TDD + Agentic Guardrails";
  readonly command: string;
  readonly steps: readonly string[];
  readonly readyLine: string;
  readonly tree: readonly TreeLine[];
}

export const DEFAULT_PRESET_ID: PresetId = "astro-modular";

export const CLI_PRESETS: readonly CliPreset[] = [
  {
    id: "astro-modular",
    shortcut: "1",
    label: "Astro + Modular + Low-Token",
    shortLabel: "Astro · Modular · Low-Token",
    framework: "Astro",
    architecture: "Modular",
    aiProfile: "Low-Token",
    command: "npx create-fe-arch my-astro-app --framework astro --arch modular --ai low-token",
    steps: [
      "[1/4] Selecting framework: Astro (static-first, zero-JS by default)",
      "[2/4] Applying Modular architecture with strict TypeScript & Biome",
      "[3/4] Writing Low-Token AI context files (CLAUDE.md, AGENTS.md)",
      "[4/4] Configuring Vitest unit test runner & GitHub Actions CI",
    ],
    readyLine: "Scaffold ready. Functional Core, Imperative Shell structure created:",
    tree: [
      { prefix: "├── ", name: "src/" },
      {
        prefix: "│   ├── ",
        name: "modules/",
        comment: "feature modules with pure domain core",
        highlight: "secondary",
      },
      {
        prefix: "│   ├── ",
        name: "components/",
        comment: "zero-JS Astro UI components",
        highlight: "primary",
      },
      { prefix: "│   ├── ", name: "layouts/", comment: "shared semantic page shells" },
      { prefix: "│   └── ", name: "pages/", comment: "file-based static routes" },
      {
        prefix: "├── ",
        name: "CLAUDE.md & AGENTS.md",
        comment: "concise low-token guardrails",
        highlight: "tertiary",
      },
      { prefix: "├── ", name: "biome.json & vitest.config.ts" },
      {
        prefix: "└── ",
        name: ".github/workflows/ci.yml",
        comment: "lint + typecheck + test + build",
      },
    ],
  },
  {
    id: "nextjs-hexagonal",
    shortcut: "2",
    label: "Next.js + Hexagonal + Strict TDD",
    shortLabel: "Next.js · Hexagonal · Strict TDD",
    framework: "Next.js",
    architecture: "Hexagonal",
    aiProfile: "Strict TDD + Agentic Guardrails",
    command: "npx create-fe-arch my-next-app --framework nextjs --arch hexagonal --ai strict-tdd",
    steps: [
      "[1/4] Selecting framework: Next.js (TypeScript strict mode + ESM)",
      "[2/4] Scaffolding Hexagonal Architecture (domain, ports, adapters)",
      "[3/4] Injecting Strict TDD + Agentic Guardrails (CLAUDE.md, AGENTS.md, .mcp.json)",
      "[4/4] Configuring Biome, Vitest, GentleAI workflow & GitHub Actions CI",
    ],
    readyLine: "Scaffold ready. Hexagonal boundaries and TDD guardrails initialized:",
    tree: [
      { prefix: "├── ", name: "src/" },
      {
        prefix: "│   ├── ",
        name: "domain/",
        comment: "entities, value objects & port interfaces",
        highlight: "secondary",
      },
      {
        prefix: "│   ├── ",
        name: "application/",
        comment: "pure use-cases (TDD first)",
        highlight: "primary",
      },
      { prefix: "│   ├── ", name: "infrastructure/", comment: "HTTP & persistence adapters" },
      { prefix: "│   └── ", name: "app/", comment: "Next.js routes & presentation shell" },
      {
        prefix: "├── ",
        name: ".mcp.json",
        comment: "Model Context Protocol + GentleAI config",
        highlight: "tertiary",
      },
      { prefix: "├── ", name: "CLAUDE.md & AGENTS.md", comment: "strict TDD agentic rules" },
      { prefix: "└── ", name: ".github/workflows/ci.yml", comment: "Biome + Vitest + Next build" },
    ],
  },
  {
    id: "angular-hexagonal",
    shortcut: "3",
    label: "Angular + Hexagonal + Strict TDD",
    shortLabel: "Angular · Hexagonal · Strict TDD",
    framework: "Angular",
    architecture: "Hexagonal",
    aiProfile: "Strict TDD + Agentic Guardrails",
    command:
      "npx create-fe-arch my-angular-app --framework angular --arch hexagonal --ai strict-tdd",
    steps: [
      "[1/4] Selecting framework: Angular (strict TypeScript + standalone architecture)",
      "[2/4] Scaffolding Hexagonal layers with RxJS state facades & port tokens",
      "[3/4] Injecting Strict TDD + Agentic Guardrails (CLAUDE.md, AGENTS.md, .mcp.json)",
      "[4/4] Configuring Biome, Vitest, GentleAI workflow & GitHub Actions CI",
    ],
    readyLine: "Scaffold ready. Enterprise Angular hexagonal workspace created:",
    tree: [
      { prefix: "├── ", name: "src/app/" },
      {
        prefix: "│   ├── ",
        name: "domain/",
        comment: "pure models & repository ports",
        highlight: "secondary",
      },
      {
        prefix: "│   ├── ",
        name: "application/",
        comment: "use-cases & RxJS facades",
        highlight: "primary",
      },
      { prefix: "│   ├── ", name: "infrastructure/", comment: "Angular DI adapter providers" },
      { prefix: "│   └── ", name: "presentation/", comment: "smart/dumb UI components" },
      {
        prefix: "├── ",
        name: ".mcp.json",
        comment: "Model Context Protocol + GentleAI config",
        highlight: "tertiary",
      },
      { prefix: "├── ", name: "CLAUDE.md & AGENTS.md", comment: "strict TDD agentic rules" },
      {
        prefix: "└── ",
        name: ".github/workflows/ci.yml",
        comment: "Biome + Vitest + Angular build",
      },
    ],
  },
] as const;

export function getPresetById(id: string): CliPreset {
  const found = CLI_PRESETS.find((preset) => preset.id === id);
  // CLI_PRESETS is a non-empty readonly tuple of 3 presets
  return found ?? (CLI_PRESETS[0] as CliPreset);
}

export function getPresetByShortcut(key: string): CliPreset | undefined {
  return CLI_PRESETS.find((preset) => preset.shortcut === key);
}
