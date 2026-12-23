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
  readonly accentHover: string;
  readonly accentInk: string;
}

export const COLOR_PALETTES: Record<"orange" | "blue" | "green", Record<"dark" | "light", ContrastPalette>> = {
  orange: {
    dark: {
      canvas: "#17130F",
      surface: "#211B16",
      surfaceElevated: "#2B221D",
      surfaceMuted: "#352A24",
      ink: "#F4EEE7",
      inkSecondary: "#C5B8AB",
      inkMuted: "#A7988D",
      accent: "#E48854",
      accentHover: "#F0A174",
      accentInk: "#17130F",
    },
    light: {
      canvas: "#F7F3EC",
      surface: "#F1EAE2",
      surfaceElevated: "#FDFBF8",
      surfaceMuted: "#E8DED1",
      ink: "#1D1712",
      inkSecondary: "#504135",
      inkMuted: "#685A4E",
      accent: "#9D471B",
      accentHover: "#853A12",
      accentInk: "#FDFBF8",
    },
  },
  blue: {
    dark: {
      canvas: "#0E1114",
      surface: "#161A1F",
      surfaceElevated: "#1E2329",
      surfaceMuted: "#262C34",
      ink: "#F1F4F7",
      inkSecondary: "#B3BCC8",
      inkMuted: "#909AA8",
      accent: "#72A6D8",
      accentHover: "#8BB7E2",
      accentInk: "#0E1114",
    },
    light: {
      canvas: "#F2F3F5",
      surface: "#E9EBEF",
      surfaceElevated: "#FBFBFD",
      surfaceMuted: "#E0E3E8",
      ink: "#14181D",
      inkSecondary: "#464E59",
      inkMuted: "#525B67",
      accent: "#1F4F78",
      accentHover: "#173E60",
      accentInk: "#FBFBFD",
    },
  },
  green: {
    dark: {
      canvas: "#0E1410",
      surface: "#151D18",
      surfaceElevated: "#1D2720",
      surfaceMuted: "#253229",
      ink: "#EEF4EF",
      inkSecondary: "#B4C0B8",
      inkMuted: "#93A198",
      accent: "#4CBB83",
      accentHover: "#67CB98",
      accentInk: "#0E1410",
    },
    light: {
      canvas: "#F2F5F1",
      surface: "#E8EDE8",
      surfaceElevated: "#FBFCFA",
      surfaceMuted: "#DFE5DF",
      ink: "#121813",
      inkSecondary: "#3D4942",
      inkMuted: "#55625A",
      accent: "#215F42",
      accentHover: "#184B33",
      accentInk: "#FCFBF8",
    },
  },
};
