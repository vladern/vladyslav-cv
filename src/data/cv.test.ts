import { describe, expect, it } from "vitest";
import { cvData } from "./cv";

describe("cvData source-of-truth integrity", () => {
  it("contains exact profile contact details from cv-source.md", () => {
    expect(cvData.profile.name).toBe("Vladyslav Kuchmenko");
    expect(cvData.profile.fullRole).toBe(
      "Lead Frontend & Product Engineer | Frontend Architecture & AI-Augmented Delivery",
    );
    expect(cvData.profile.location).toBe("Elche, Spain (Remote - Spain / EMEA)");
    expect(cvData.profile.email).toBe("vladys.3234@gmail.com");
    expect(cvData.profile.links.github.url).toBe("https://github.com/vladern");
    expect(cvData.profile.links.linkedin.url).toBe(
      "https://www.linkedin.com/in/vladyslav-kuchmenko-%F0%9F%87%BA%F0%9F%87%A6-966a82151",
    );
    expect(cvData.profile.links.manfred.url).toBe(
      "https://mnf.red/fc4eeff2-69b5-4cbd-a7fb-69dd1d4ce4d7",
    );
  });

  it("includes all 6 work experience entries with exact dates and roles", () => {
    expect(cvData.experience).toHaveLength(6);
    expect(
      cvData.experience.map((e) => ({
        company: e.company,
        role: e.role,
        period: e.period,
      })),
    ).toEqual([
      {
        company: "Durcal",
        role: "Lead Frontend Developer",
        period: "Apr 2025 – Present",
      },
      {
        company: "Neuromobile (Marketing Activo Inteligente, S.L.)",
        role: "Frontend Team Lead",
        period: "Feb 2022 – Mar 2025",
      },
      {
        company: "Neuromobile (Marketing Activo Inteligente, S.L.)",
        role: "Senior Frontend Developer",
        period: "Apr 2021 – Feb 2022",
      },
      {
        company: "IV Solutions (Instituto de Valoraciones)",
        role: "Frontend Developer",
        period: "Jul 2019 – Apr 2021",
      },
      {
        company: "Everilion (Everis Group)",
        role: "Solutions Assistant",
        period: "Aug 2018 – Jun 2019",
      },
      {
        company: "Everilion (Everis Group)",
        role: "Frontend Intern",
        period: "Oct 2017 – Jul 2018",
      },
    ]);
  });

  it("includes both flagship open source projects with real URLs and 16:9 covers", () => {
    expect(cvData.projects).toHaveLength(2);

    const vrProject = cvData.projects[0];
    expect(vrProject?.id).toBe("vr-minigames-multiplayer");
    expect(vrProject?.name).toBe("VR MiniGames Multiplayer");
    expect(vrProject?.url).toBe("https://vr-mini-games-client.vercel.app/");
    expect(vrProject?.coverImage).toBe("/projects/vr-minigames-cover.jpg");
    expect(vrProject?.links.map((l) => l.url)).toEqual([
      "https://vr-mini-games-client.vercel.app/",
      "https://github.com/vladern/VRMiniGamesClient",
      "https://github.com/vladern/VRMiniGameServer",
    ]);
    expect(vrProject?.specs).toHaveLength(3);

    const cliProject = cvData.projects[1];
    expect(cliProject?.id).toBe("create-fe-arch");
    expect(cliProject?.name).toBe("create-fe-arch");
    expect(cliProject?.url).toBe("https://github.com/vladern/frontend-arch-cli");
    expect(cliProject?.coverImage).toBe("/projects/create-fe-arch-cover.jpg");
    expect(cliProject?.hasCliSandbox).toBe(true);
    expect(cliProject?.description).toContain("12 combinations");
    expect(cliProject?.description).toContain("Functional Core, Imperative Shell");
  });

  it("includes all 5 skill groups from cv-source.md", () => {
    expect(cvData.skills.map((group) => group.category)).toEqual([
      "Frontend & Architecture",
      "Testing & Quality",
      "AI-Augmented Engineering",
      "Backend & Data",
      "Tooling",
    ]);
    expect(cvData.skills[0]?.items).toContain("Astro");
    expect(cvData.skills[0]?.items).toContain("Angular (2+)");
    expect(cvData.skills[2]?.items).toEqual([
      "Claude Code",
      "Model Context Protocol (MCP)",
      "GentleAI",
      "Agentic Guardrails",
    ]);
    expect(cvData.skills[3]?.items).toEqual(["Java", "SQL", "C#", ".NET Core", "Laravel"]);
  });

  it("includes exact education and all 5 languages from cv-source.md", () => {
    expect(cvData.education).toEqual({
      institution: "Universitat d'Alacant",
      location: "Alicante, Spain",
      degree: "B.Sc. in Software Engineering (Grado en Ingeniería de Software)",
      period: "Jan 2014 – Jan 2018",
    });

    expect(cvData.languages).toEqual([
      { name: "Spanish", level: "Native / Bilingual" },
      { name: "Ukrainian", level: "Native / Bilingual" },
      { name: "English", level: "Fluent (Professional working proficiency)" },
      { name: "Russian", level: "Fluent" },
      { name: "Catalan / Valencian", level: "Fluent" },
    ]);
  });

  it("contains ZERO hallucinated metrics or invented facts from Stitch prototypes", () => {
    const serialized = JSON.stringify(cvData);
    const forbiddenHallucinations = [
      "100k",
      "75%",
      "78%",
      "40%",
      "88%",
      "35%",
      "62%",
      "2M+",
      "7 frontend developers",
      "7 Eng",
      "Java EE",
      "Spring Boot",
      "Oracle SQL",
      "PostgreSQL",
      "Redis",
      "Docker",
      "Playwright",
      "Microfrontends",
      "telecom",
      "logistics",
      "retail intelligence",
      "mall operators",
      "telecare",
      "Graduated 2017",
      "2016",
      "vlad@kuchmenko.dev",
      "vladyslav.kuchmenko@gmail.com",
      "v3.4.1",
      "v1.4.2",
      "412ms",
      "628ms",
      "589ms",
      "284ms",
    ];

    for (const forbidden of forbiddenHallucinations) {
      expect(serialized.toLowerCase()).not.toContain(forbidden.toLowerCase());
    }
  });
});
