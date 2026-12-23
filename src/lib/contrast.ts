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

export interface ContrastPalette {
  readonly canvas: string;
  readonly surface: string;
  readonly surfaceElevated: string;
  readonly surfaceMuted: string;
  readonly ink: string;
  readonly inkSecondary: string;
  readonly inkMuted: string;
  readonly accent: string;
  readonly accentInk: string;
}

export const COLOR_PALETTES: Record<"orange" | "blue" | "green", Record<"dark" | "light", ContrastPalette>> = {
  orange: {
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
  },
  blue: {
    dark: {
      canvas: "#0F1114",
      surface: "#171A1F",
      surfaceElevated: "#1F232A",
      surfaceMuted: "#262B33",
      ink: "#F1F3F6",
      inkSecondary: "#B0B7C2",
      inkMuted: "#8B94A1",
      accent: "#7BB0E2",
      accentInk: "#0F1114",
    },
    light: {
      canvas: "#F1F2F4",
      surface: "#E8EAEF",
      surfaceElevated: "#FAFBFD",
      surfaceMuted: "#DFE2E8",
      ink: "#13161A",
      inkSecondary: "#444B55",
      inkMuted: "#5A626D",
      accent: "#1F537E",
      accentInk: "#FCFBF8",
    },
  },
  green: {
    dark: {
      canvas: "#0F1311",
      surface: "#161C19",
      surfaceElevated: "#1E2622",
      surfaceMuted: "#252F2A",
      ink: "#EFF4F1",
      inkSecondary: "#AAB7B0",
      inkMuted: "#86958D",
      accent: "#5EC393",
      accentInk: "#0F1311",
    },
    light: {
      canvas: "#F3F5F4",
      surface: "#E9EDEB",
      surfaceElevated: "#FBFCFB",
      surfaceMuted: "#DFE5E2",
      ink: "#131815",
      inkSecondary: "#424D47",
      inkMuted: "#58645E",
      accent: "#1B6348",
      accentInk: "#FCFBF8",
    },
  },
};
