import { describe, expect, test } from "bun:test";
import { COLOR_THEMES, DEFAULT_COLOR_THEME, parseColorThemeHash } from "../src/config/theme";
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
