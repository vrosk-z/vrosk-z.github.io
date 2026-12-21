export interface RgbColor {
  readonly r: number;
  readonly g: number;
  readonly b: number;
}

export function parseHex(hex: string): RgbColor | null {
  const clean = hex.trim().replace(/^#/, "");
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) {
    return null;
  }
  return {
    r: Number.parseInt(clean.slice(0, 2), 16),
    g: Number.parseInt(clean.slice(2, 4), 16),
    b: Number.parseInt(clean.slice(4, 6), 16),
  };
}

export function relativeLuminance(rgb: RgbColor): number {
  const linear = (channel: number): number => {
    const s = channel / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * linear(rgb.r) + 0.7152 * linear(rgb.g) + 0.0722 * linear(rgb.b);
}

export function contrastRatio(hexA: string, hexB: string): number {
  const a = parseHex(hexA);
  const b = parseHex(hexB);
  if (!a || !b) {
    return 1;
  }
  const lumA = relativeLuminance(a);
  const lumB = relativeLuminance(b);
  return (Math.max(lumA, lumB) + 0.05) / (Math.min(lumA, lumB) + 0.05);
}

export const ATELIER_PALETTE = {
  dark: {
    canvas: "#151311",
    surface: "#1E1B18",
    surfaceElevated: "#26221E",
    surfaceMuted: "#2D2823",
    ink: "#F3EEE6",
    inkSecondary: "#C1B8AA",
    inkMuted: "#9A9184",
    accent: "#E08462",
    accentInk: "#151311",
  },
  light: {
    canvas: "#F6F3EC",
    surface: "#EFEAE0",
    surfaceElevated: "#FCFBF8",
    surfaceMuted: "#E7E1D4",
    ink: "#1A1714",
    inkSecondary: "#4D473E",
    inkMuted: "#635C51",
    accent: "#A84A2D",
    accentInk: "#FCFBF8",
  },
} as const;
