import { describe, expect, test } from "bun:test";
import { diffCalendarParts, formatSiteAge } from "../src/lib/age";
import { resolveLocaleFromLanguages } from "../src/i18n/messages";
import { ATELIER_PALETTE, contrastRatio } from "../src/lib/contrast";

describe("site age formatting", () => {
  test("computes calendar elapsed parts accurately", () => {
    expect(diffCalendarParts("2026-12-20", new Date("2026-12-20T12:00:00Z"))).toEqual({
      years: 0,
      months: 0,
      days: 0,
    });
    expect(diffCalendarParts("2026-08-16", new Date("2026-12-20T12:00:00Z"))).toEqual({
      years: 0,
      months: 4,
      days: 4,
    });
    expect(diffCalendarParts("2025-10-18", new Date("2026-12-20T12:00:00Z"))).toEqual({
      years: 1,
      months: 2,
      days: 2,
    });
  });

  test("handles English and Russian pluralization", () => {
    expect(formatSiteAge("2026-12-20", new Date("2026-12-20T00:00:00Z"), "en")).toBe("today");
    expect(formatSiteAge("2026-12-20", new Date("2026-12-20T00:00:00Z"), "ru")).toBe("сегодня");
    expect(formatSiteAge("2026-12-19", new Date("2026-12-20T00:00:00Z"), "en")).toBe("1 day ago");
    expect(formatSiteAge("2026-12-19", new Date("2026-12-20T00:00:00Z"), "ru")).toBe("1 день назад");
    expect(formatSiteAge("2026-08-16", new Date("2026-12-20T00:00:00Z"), "en")).toBe(
      "4 months and 4 days ago"
    );
    expect(formatSiteAge("2026-08-16", new Date("2026-12-20T00:00:00Z"), "ru")).toBe(
      "4 месяца и 4 дня назад"
    );
  });

  test("throws on invalid ISO date strings", () => {
    expect(() => diffCalendarParts("not-a-date", new Date())).toThrow();
  });
});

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
