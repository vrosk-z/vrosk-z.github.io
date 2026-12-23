import { describe, expect, test } from "bun:test";
import { COLOR_THEMES, DEFAULT_COLOR_THEME, parseColorThemeHash } from "../src/config/theme";
import { resolveLocaleFromLanguages } from "../src/i18n/messages";
import { COLOR_PALETTES, contrastRatio } from "../src/lib/contrast";

describe("color theme palettes contrast", () => {
  for (const color of COLOR_THEMES) {
    for (const mode of ["dark", "light"] as const) {
      test(`${color} ${mode} meets WCAG AA for text and accent pairs`, () => {
        const p = COLOR_PALETTES[color][mode];
        expect(contrastRatio(p.ink, p.canvas)).toBeGreaterThanOrEqual(4.5);
        expect(contrastRatio(p.inkSecondary, p.canvas)).toBeGreaterThanOrEqual(4.5);
        expect(contrastRatio(p.inkMuted, p.canvas)).toBeGreaterThanOrEqual(4.5);
        expect(contrastRatio(p.ink, p.surface)).toBeGreaterThanOrEqual(4.5);
        expect(contrastRatio(p.accentInk, p.accent)).toBeGreaterThanOrEqual(4.5);
        expect(contrastRatio(p.accent, p.surface)).toBeGreaterThanOrEqual(4.5);
      });
    }
  }

  test("default color theme is part of the available themes", () => {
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

describe("locale detection", () => {
  test("picks first supported language and falls back to en", () => {
    expect(resolveLocaleFromLanguages(["ru-RU", "en-US"])).toBe("ru");
    expect(resolveLocaleFromLanguages(["en-GB", "ru"])).toBe("en");
    expect(resolveLocaleFromLanguages(["de-DE", "ru"])).toBe("ru");
    expect(resolveLocaleFromLanguages(["de-DE", "fr-FR"])).toBe("en");
    expect(resolveLocaleFromLanguages([])).toBe("en");
  });
});
