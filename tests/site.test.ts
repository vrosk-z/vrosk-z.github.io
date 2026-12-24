import { describe, expect, test } from "bun:test";
import { COLOR_THEMES, DEFAULT_COLOR_THEME, parseColorThemeHash } from "../src/config/theme";
import {
  PROJECTS,
  getActiveImage,
  getAllProjectImages,
  withColorThemeHash,
  type ProjectEntry,
} from "../src/config/site";
import { resolveLocaleFromLanguages } from "../src/i18n/messages";
import { COLOR_PALETTES, contrastRatio } from "../src/lib/contrast";

describe("color theme palettes contrast", () => {
  for (const color of COLOR_THEMES) {
    for (const mode of ["dark", "light"] as const) {
      test(`${color} ${mode} meets WCAG AA for text and accent pairs`, () => {
        const p = COLOR_PALETTES[color][mode];
        const textPairs: readonly [string, string][] = [
          [p.ink, p.canvas],
          [p.inkSecondary, p.canvas],
          [p.inkMuted, p.canvas],
          [p.ink, p.surface],
          [p.ink, p.surfaceElevated],
          [p.ink, p.surfaceMuted],
          [p.inkSecondary, p.surface],
          [p.inkSecondary, p.surfaceElevated],
          [p.inkSecondary, p.surfaceMuted],
          [p.inkMuted, p.surface],
          [p.inkMuted, p.surfaceElevated],
          [p.inkMuted, p.surfaceMuted],
        ];
        for (const [foreground, background] of textPairs) {
          expect(contrastRatio(foreground, background)).toBeGreaterThanOrEqual(4.5);
        }

        const accentPairs: readonly [string, string][] = [
          [p.accent, p.canvas],
          [p.accent, p.surface],
          [p.accent, p.surfaceElevated],
          [p.accent, p.surfaceMuted],
          [p.accentInk, p.accent],
          [p.accentInk, p.accentHover],
        ];
        for (const [foreground, background] of accentPairs) {
          expect(contrastRatio(foreground, background)).toBeGreaterThanOrEqual(4.5);
        }
      });
    }
  }

  test("default color theme is blue and part of the available themes", () => {
    expect(DEFAULT_COLOR_THEME).toBe("blue");
    expect(COLOR_THEMES).toContain(DEFAULT_COLOR_THEME);
  });

  test("parses shareable color theme hashes", () => {
    expect(parseColorThemeHash("#orange")).toBe("orange");
    expect(parseColorThemeHash("#blue")).toBe("blue");
    expect(parseColorThemeHash("#GREEN")).toBe("green");
    expect(parseColorThemeHash("#red")).toBeNull();
    expect(parseColorThemeHash("")).toBeNull();
  });
});

function projectById(id: string): ProjectEntry {
  const project = PROJECTS.find((entry) => entry.id === id);
  if (!project) {
    throw new Error(`Missing project: ${id}`);
  }
  return project;
}

function fileName(src: string): string {
  return src.slice(src.lastIndexOf("/") + 1);
}

describe("color-aware project previews", () => {
  test("selects default blue previews and color variants", () => {
    const nometa = projectById("nometa");
    expect(fileName(getActiveImage(nometa, "en", "dark", "blue").src)).toBe("nometa-en-dark.webp");
    expect(fileName(getActiveImage(nometa, "en", "dark", "orange").src)).toBe(
      "nometa-en-orange-dark.webp"
    );
    expect(fileName(getActiveImage(nometa, "ru", "light", "green").src)).toBe(
      "nometa-ru-green-light.webp"
    );
    expect(getActiveImage(nometa, "en", "dark", "orange").alt).toEqual({
      en: "NoMeta (EN, Dark mode, Orange theme)",
      ru: "NoMeta (EN, тёмная тема, оранжевая тема)",
    });

    const lolzBot = projectById("lolz-bot-rs");
    expect(fileName(getActiveImage(lolzBot, "en", "dark", "blue").src)).toBe(
      "lolz-bot-en-dark.webp"
    );
    expect(fileName(getActiveImage(lolzBot, "ru", "light", "orange").src)).toBe(
      "lolz-bot-ru-orange-light.webp"
    );
    expect(fileName(getActiveImage(lolzBot, "en", "light", "green").src)).toBe(
      "lolz-bot-en-green-light.webp"
    );

    const avito = projectById("avito-search-cli");
    expect(fileName(getActiveImage(avito, "en", "dark", "blue").src)).toBe(
      "avito-plain-dark.webp"
    );
    expect(fileName(getActiveImage(avito, "ru", "light", "green").src)).toBe(
      "avito-plain-green-light.webp"
    );

    const argument = projectById("argument-law-demo");
    expect(fileName(getActiveImage(argument, "en", "dark", "blue").src)).toBe(
      "argument-en-dark.webp"
    );
    expect(fileName(getActiveImage(argument, "ru", "light", "orange").src)).toBe(
      "argument-ru-orange-light.webp"
    );
    expect(fileName(getActiveImage(argument, "en", "light", "green").src)).toBe(
      "argument-en-green-light.webp"
    );
  });

  test("falls back to blue previews when a project lacks a color variant", () => {
    const argument = projectById("argument-law-demo");
    const blue = getActiveImage(argument, "en", "dark", "blue");
    const fallback: ProjectEntry = { ...argument, media: { blue: argument.media.blue } };
    for (const color of COLOR_THEMES) {
      expect(getActiveImage(fallback, "en", "dark", color).src).toBe(blue.src);
      expect(getActiveImage(fallback, "en", "dark", color).alt).toEqual(blue.alt);
    }
    expect(getAllProjectImages(fallback, "en", "dark", "orange")).toHaveLength(4);
  });

  test("orders gallery images with the active color first and includes color slides", () => {
    const nometa = projectById("nometa");
    const nometaImages = getAllProjectImages(nometa, "ru", "light", "orange");
    expect(nometaImages).toHaveLength(12);
    expect(fileName(nometaImages[0]?.src ?? "")).toBe("nometa-ru-orange-light.webp");
    expect(nometaImages.slice(0, 4).map((image) => fileName(image.src))).toEqual([
      "nometa-ru-orange-light.webp",
      "nometa-ru-orange-dark.webp",
      "nometa-en-orange-light.webp",
      "nometa-en-orange-dark.webp",
    ]);

    const avito = projectById("avito-search-cli");
    const avitoImages = getAllProjectImages(avito, "en", "light", "green");
    expect(avitoImages).toHaveLength(12);
    expect(avitoImages.slice(0, 4).map((image) => fileName(image.src))).toEqual([
      "avito-plain-green-light.webp",
      "avito-json-green-light.webp",
      "avito-plain-green-dark.webp",
      "avito-json-green-dark.webp",
    ]);
  });

  test("covers all 48 preview files across project color variants", () => {
    const files = new Set<string>();
    for (const project of PROJECTS) {
      for (const image of getAllProjectImages(project, "en", "dark", "blue")) {
        files.add(fileName(image.src));
      }
    }
    expect(files.size).toBe(48);
    expect(files.has("nometa-en-orange-light.webp")).toBe(true);
    expect(files.has("lolz-bot-ru-green-dark.webp")).toBe(true);
    expect(files.has("avito-json-orange-light.webp")).toBe(true);
    expect(files.has("argument-ru-light.webp")).toBe(true);
    expect(files.has("argument-ru-green-dark.webp")).toBe(true);
  });
});

describe("live demo color hash links", () => {
  test("appends the active color hash to live demo URLs", () => {
    const nometa = projectById("nometa");
    const argument = projectById("argument-law-demo");
    expect(nometa.liveUrl).toBe("https://nometa.vrosk.duckdns.org");
    expect(argument.liveUrl).toBe("https://argument.vrosk.duckdns.org");
    expect(withColorThemeHash(nometa.liveUrl ?? "", "blue")).toBe(
      "https://nometa.vrosk.duckdns.org/#blue"
    );
    expect(withColorThemeHash(nometa.liveUrl ?? "", "orange")).toBe(
      "https://nometa.vrosk.duckdns.org/#orange"
    );
    expect(withColorThemeHash(nometa.liveUrl ?? "", "green")).toBe(
      "https://nometa.vrosk.duckdns.org/#green"
    );
    expect(withColorThemeHash(argument.liveUrl ?? "", "orange")).toBe(
      "https://argument.vrosk.duckdns.org/#orange"
    );
    expect(withColorThemeHash(argument.liveUrl ?? "", "green")).toBe(
      "https://argument.vrosk.duckdns.org/#green"
    );
  });

  test("preserves an existing hash on a live demo URL", () => {
    expect(withColorThemeHash("https://example.com/docs#pricing", "orange")).toBe(
      "https://example.com/docs#pricing"
    );
  });
});

describe("locale detection", () => {
  test("picks first supported language and falls back to en", () => {
    expect(resolveLocaleFromLanguages(["ru-RU", "en-US"])).toBe("ru");
    expect(resolveLocaleFromLanguages(["en-GB", "ru"])).toBe("en");
    expect(resolveLocaleFromLanguages(["de-DE", "ru"])).toBe("ru");
    expect(resolveLocaleFromLanguages(["de-DE", "fr-FR"])).toBe("en");
    expect(resolveLocaleFromLanguages([])).toBe("en");
  });
});
