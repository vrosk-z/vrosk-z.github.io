export type ColorTheme = "orange" | "blue" | "green";

export const COLOR_THEMES: readonly ColorTheme[] = ["orange", "blue", "green"];

export const DEFAULT_COLOR_THEME: ColorTheme = "orange";

export function isColorTheme(value: string): value is ColorTheme {
  return (COLOR_THEMES as readonly string[]).includes(value);
}

export function parseColorThemeHash(hash: string): ColorTheme | null {
  const value = hash.replace(/^#/, "").trim().toLowerCase();
  return isColorTheme(value) ? value : null;
}
