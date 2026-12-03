export interface ProfileLink {
  readonly label: string;
  readonly display: string;
  readonly url: string;
}

export interface Profile {
  readonly name: string;
  readonly firstName: string;
  readonly lastName: string;
  readonly headline: string;
  readonly specialization: string;
  readonly fullRole: string;
  readonly location: string;
  readonly availability: string;
  readonly email: string;
  readonly links: {
    readonly github: ProfileLink;
    readonly linkedin: ProfileLink;
    readonly manfred: ProfileLink;
  };
}

export interface ExperienceHighlight {
  readonly lead?: string;
  readonly text: string;
}

export interface ExperienceItem {
  readonly id: string;
  readonly company: string;
  readonly location: string;
  readonly role: string;
  readonly period: string;
  readonly current: boolean;
  readonly tags: readonly string[];
  readonly highlights: readonly ExperienceHighlight[];
}

export interface ProjectLink {
  readonly label: string;
  readonly url: string;
  readonly primary?: boolean;
}

export interface ProjectSpec {
  readonly label: string;
  readonly value: string;
  readonly accent: "primary" | "secondary" | "tertiary";
}

export interface ProjectItem {
  readonly id: string;
  readonly name: string;
  readonly subtitle: string;
  readonly categoryTag: string;
  readonly accent: "primary" | "secondary";
  readonly coverImage: string;
  readonly coverAlt: string;
  readonly url: string;
  readonly urlDisplay: string;
  readonly command?: string;
  readonly links: readonly ProjectLink[];
  readonly specs?: readonly ProjectSpec[];
  readonly description: string;
  readonly badges: readonly string[];
}

export interface SkillGroup {
  readonly id: string;
  readonly category: string;
  readonly accent: "primary" | "secondary" | "tertiary";
  readonly items: readonly string[];
}

export interface EducationItem {
  readonly institution: string;
  readonly location: string;
  readonly degree: string;
  readonly period: string;
}

export interface LanguageItem {
  readonly name: string;
  readonly level: string;
}

export interface CvData {
  readonly profile: Profile;
  readonly summary: string;
  readonly experience: readonly ExperienceItem[];
  readonly projects: readonly ProjectItem[];
  readonly skills: readonly SkillGroup[];
  readonly education: EducationItem;
  readonly languages: readonly LanguageItem[];
}

export const cvData: CvData = {
  profile: {
    name: "Vladyslav Kuchmenko",
    firstName: "Vladyslav",
    lastName: "Kuchmenko",
    headline: "Lead Frontend & Product Engineer",
    specialization: "Frontend Architecture & AI-Augmented Delivery",
    fullRole: "Lead Frontend & Product Engineer | Frontend Architecture & AI-Augmented Delivery",
    location: "Elche, Spain (Remote - Spain / EMEA)",
    availability: "Remote - Spain / EMEA",
    email: "vladys.3234@gmail.com",
    links: {
      github: {
        label: "GitHub",
        display: "github.com/vladern",
        url: "https://github.com/vladern",
      },
      linkedin: {
        label: "LinkedIn",
        display: "linkedin.com/in/vladyslav-kuchmenko",
        url: "https://www.linkedin.com/in/vladyslav-kuchmenko-%F0%9F%87%BA%F0%9F%87%A6-966a82151",
      },
      manfred: {
        label: "Manfred",
        display: "mnf.red/fc4eeff2-69b5-4cbd-a7fb-69dd1d4ce4d7",
        url: "https://mnf.red/fc4eeff2-69b5-4cbd-a7fb-69dd1d4ce4d7",
      },
    },
  },
  summary:
    "Product-minded Lead Frontend Engineer with 9+ years of experience designing, migrating, and scaling high-performance web ecosystems. Proven track record leading end-to-end frontend architecture—from public-facing platforms (Astro, Next.js) to complex enterprise backoffices (Angular, TypeScript)—backed by strong backend integration skills (Java, SQL, .NET/C#) and strict engineering practices (TDD, automated testing, CI/CD). Early adopter of structured AI-augmented engineering workflows (Claude Code, MCP, GentleAI) to accelerate delivery speed while preserving code maintainability and system reliability.",
  experience: [
    {
      id: "durcal-lead",
      company: "Durcal",
      location: "Spain (Remote)",
      role: "Lead Frontend Developer",
      period: "Apr 2025 – Present",
      current: true,
      tags: ["Astro", "Angular", "TypeScript", "TDD", "Claude Code", "MCP", "GentleAI"],
      highlights: [
        {
          lead: "End-to-End Technical Leadership",
          text: "Own the architecture and technical roadmap of the company's entire frontend ecosystem, spanning high-performance public-facing web properties and internal management platforms.",
        },
        {
          lead: "Strategic Stack Optimization (Gatsby to Astro)",
          text: "Led the migration of corporate sites from Gatsby to Astro, improving page load performance, Core Web Vitals, build times, and overall Developer Experience (DX).",
        },
        {
          lead: "Backoffice Modernization (Angular)",
          text: "Spearheaded the design and deployment of a new internal backoffice using the latest version of Angular, introducing modular design patterns and a scalable state architecture.",
        },
        {
          lead: "Quality, Reliability & AI-Augmented Workflows",
          text: "Enforced system stability across mission-critical environments through comprehensive unit and integration testing strategies, combining strict TDD with structured agentic workflows (Claude Code, MCP, GentleAI).",
        },
      ],
    },
    {
      id: "neuromobile-lead",
      company: "Neuromobile (Marketing Activo Inteligente, S.L.)",
      location: "Spain",
      role: "Frontend Team Lead",
      period: "Feb 2022 – Mar 2025",
      current: false,
      tags: ["Next.js", "TypeScript", "Ember.js", "SCSS"],
      highlights: [
        {
          text: "Analyzed product requirements alongside customer and organizational needs, defining technical tasks, managing team workflows, and setting delivery priorities.",
        },
        {
          text: "Led the rebuild and migration of the Neuromobile platform to Next.js, including a complete UX/UI redesign to improve performance, accessibility, and usability.",
        },
        {
          text: "Implemented cross-device and cross-browser frontend features using TypeScript, Next.js, Ember.js, and SCSS.",
        },
      ],
    },
    {
      id: "neuromobile-senior",
      company: "Neuromobile (Marketing Activo Inteligente, S.L.)",
      location: "Spain",
      role: "Senior Frontend Developer",
      period: "Apr 2021 – Feb 2022",
      current: false,
      tags: ["JavaScript", "Ember.js", "HTML", "CSS"],
      highlights: [
        {
          text: "Maintained and improved the performance and accessibility of Neuromobile's web back-office using JavaScript, Ember.js, HTML, and CSS, ensuring an optimal experience for administrative users.",
        },
      ],
    },
    {
      id: "iv-solutions",
      company: "IV Solutions (Instituto de Valoraciones)",
      location: "Spain",
      role: "Frontend Developer",
      period: "Jul 2019 – Apr 2021",
      current: false,
      tags: ["Angular", "TypeScript", "SCSS", "MaterialUI"],
      highlights: [
        {
          text: "Built a real estate asset valuation web application using Angular, TypeScript, SCSS, and MaterialUI, enabling architects to perform appraisals with online analysis and reporting.",
        },
      ],
    },
    {
      id: "everilion-solutions",
      company: "Everilion (Everis Group)",
      location: "Spain",
      role: "Solutions Assistant",
      period: "Aug 2018 – Jun 2019",
      current: false,
      tags: ["Angular", "TypeScript", "C#", ".NET Core"],
      highlights: [
        {
          text: "Developed a dynamic, responsive Point-of-Sale (POS) terminal web application for service stations enabling merchants to manage sales, inventory, and customers using Angular, TypeScript, C#, and .NET Core.",
        },
      ],
    },
    {
      id: "everilion-intern",
      company: "Everilion (Everis Group)",
      location: "Spain",
      role: "Frontend Intern",
      period: "Oct 2017 – Jul 2018",
      current: false,
      tags: ["Angular", "TypeScript", "HTML", "SCSS"],
      highlights: [
        {
          text: "Implemented frontend features and integrations using Angular, TypeScript, HTML, and SCSS in collaboration with senior engineers.",
        },
      ],
    },
  ],
  projects: [
    {
      id: "vr-minigames-multiplayer",
      name: "VR MiniGames Multiplayer",
      subtitle: "Angular 19 + A-Frame WebXR + GraphQL Yoga v5",
      categoryTag: "WEBXR 3D · FULL-STACK",
      accent: "secondary",
      coverImage: "/projects/vr-minigames-cover.jpg",
      coverAlt:
        "VR MiniGames Multiplayer — WebXR Neon Arcade showing 3D Neon Tetris blocks and 3D stereoscopic Cyber Pong court",
      url: "https://vr-mini-games-client.vercel.app/",
      urlDisplay: "vr-mini-games-client.vercel.app",
      links: [
        {
          label: "Play Live (VR / PC)",
          url: "https://vr-mini-games-client.vercel.app/",
          primary: true,
        },
        {
          label: "Client",
          url: "https://github.com/vladern/VRMiniGamesClient",
        },
        {
          label: "Server",
          url: "https://github.com/vladern/VRMiniGameServer",
        },
      ],
      description:
        "Playable 3D stereoscopic WebXR & PC arcade featuring Neon Tetris VR Cockpit and 3D Corridor Cyber Pong. Built with Angular 19 Standalone + Signals, procedural Web Audio synthwave & spatial SFX, and a TypeScript GraphQL Yoga v5 serverless API with offline fallback.",
      badges: [
        "Angular 19",
        "Signals",
        "A-Frame WebXR",
        "Web Audio API",
        "GraphQL Yoga v5",
        "Vitest",
      ],
      specs: [
        {
          label: "Frontend",
          value: "Angular 19 Signals & A-Frame",
          accent: "primary",
        },
        {
          label: "3D & Audio",
          value: "Stereoscopic Court & Web Audio",
          accent: "secondary",
        },
        {
          label: "Backend",
          value: "GraphQL Yoga v5 Serverless",
          accent: "tertiary",
        },
      ],
    },
    {
      id: "create-fe-arch",
      name: "create-fe-arch",
      subtitle: "Frontend Architecture CLI",
      categoryTag: "CLI TOOLKIT · OPEN SOURCE",
      accent: "primary",
      coverImage: "/projects/create-fe-arch-cover.jpg",
      coverAlt:
        "create-fe-arch — Frontend Architecture CLI showing isometric npx command and domain, application, ui hexagonal architecture layers",
      url: "https://github.com/vladern/frontend-arch-cli",
      urlDisplay: "github.com/vladern/frontend-arch-cli",
      command: "npx create-fe-arch",
      links: [
        {
          label: "GitHub Repo",
          url: "https://github.com/vladern/frontend-arch-cli",
          primary: true,
        },
      ],
      description:
        "Interactive TypeScript CLI (ESM, @clack/prompts, Biome, Vitest, GitHub Actions CI) following Functional Core, Imperative Shell that recommends and scaffolds 12 combinations of modern frontend frameworks (Astro, Next.js, Angular), Modular vs. Hexagonal architectures, and Low-Token vs. Strict TDD + Agentic Guardrails (CLAUDE.md, AGENTS.md, .mcp.json, GentleAI).",
      badges: ["TypeScript", "ESM", "@clack/prompts", "Biome", "Vitest", "AI Guardrails"],
      specs: [
        {
          label: "Frameworks",
          value: "Astro, Next.js & Angular",
          accent: "primary",
        },
        {
          label: "Architecture",
          value: "Modular & Hexagonal",
          accent: "secondary",
        },
        {
          label: "AI Guardrails",
          value: "Low-Token & Strict TDD",
          accent: "tertiary",
        },
      ],
    },
  ],
  skills: [
    {
      id: "frontend",
      category: "Frontend & Architecture",
      accent: "primary",
      items: [
        "TypeScript",
        "JavaScript",
        "Astro",
        "Next.js",
        "React",
        "Angular (2+)",
        "RxJS",
        "Ember.js",
        "HTML5",
        "CSS3/SCSS",
        "MaterialUI",
        "Tailwind",
      ],
    },
    {
      id: "testing",
      category: "Testing & Quality",
      accent: "secondary",
      items: [
        "Test-Driven Development (TDD)",
        "Jest",
        "Testing Library",
        "Storybook",
        "Vitest",
        "CI/CD",
      ],
    },
    {
      id: "ai",
      category: "AI-Augmented Engineering",
      accent: "primary",
      items: ["Claude Code", "Model Context Protocol (MCP)", "GentleAI", "Agentic Guardrails"],
    },
    {
      id: "backend",
      category: "Backend & Data",
      accent: "tertiary",
      items: ["Java", "SQL", "C#", ".NET Core", "Laravel"],
    },
    {
      id: "tooling",
      category: "Tooling",
      accent: "secondary",
      items: ["Git", "GitHub"],
    },
  ],
  education: {
    institution: "Universitat d'Alacant",
    location: "Alicante, Spain",
    degree: "B.Sc. in Software Engineering (Grado en Ingeniería de Software)",
    period: "Jan 2014 – Jan 2018",
  },
  languages: [
    { name: "Spanish", level: "Native / Bilingual" },
    { name: "Ukrainian", level: "Native / Bilingual" },
    { name: "English", level: "Fluent (Professional working proficiency)" },
    { name: "Russian", level: "Fluent" },
    { name: "Catalan / Valencian", level: "Fluent" },
  ],
} as const;
