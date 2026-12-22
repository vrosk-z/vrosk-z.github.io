import { describe, expect, test } from "bun:test";
import { resolveLocaleFromLanguages } from "../src/i18n/messages";
import { ATELIER_PALETTE, contrastRatio } from "../src/lib/contrast";

describe("Warm Atelier palette contrast", () => {
  for (const mode of ["dark", "light"] as const) {
    test(`${mode} mode meets WCAG AA for text and accent pairs`, () => {
      const p = ATELIER_PALETTE[mode];
      expect(contrastRatio(p.ink, p.canvas)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(p.inkSecondary, p.canvas)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(p.inkMuted, p.canvas)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(p.ink, p.surface)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(p.accentInk, p.accent)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(p.accent, p.surface)).toBeGreaterThanOrEqual(4.5);
    });
  }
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
