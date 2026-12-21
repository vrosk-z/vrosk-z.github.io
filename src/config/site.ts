import maralysEnDark from "../assets/maralys-en-dark.webp";
import maralysEnLight from "../assets/maralys-en-light.webp";
import maralysRuDark from "../assets/maralys-ru-dark.webp";
import maralysRuLight from "../assets/maralys-ru-light.webp";

import argumentEnDark from "../assets/argument-en-dark.webp";
import argumentEnLight from "../assets/argument-en-light.webp";
import argumentRuDark from "../assets/argument-ru-dark.webp";
import argumentRuLight from "../assets/argument-ru-light.webp";

export type Locale = "en" | "ru";
export type ThemeMode = "dark" | "light";

export interface SiteConfig {
  readonly handle: string;
  readonly createdAtIso: string;
  readonly license: string;
  readonly githubUrl: string;
  readonly telegramHandle: string;
  readonly telegramUrl: string;
  readonly lolzUrl: string;
  readonly tgChannelUrl: string;
}

export const SITE: SiteConfig = {
  handle: "vrosk",
  createdAtIso: "2026-12-20",
  license: "MIT",
  githubUrl: "https://github.com/vrosk-z",
  telegramHandle: "@vrosk",
  telegramUrl: "https://t.me/vrosk",
  lolzUrl: "https://lolz.team/members/11150239/",
  tgChannelUrl: "https://t.me/vrosk_z",
};

export interface ProjectImage {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: Record<Locale, string>;
}

export type ThemeMediaMatrix = Record<Locale, Record<ThemeMode, ProjectImage>>;

export interface ProjectEntry {
  readonly id: string;
  readonly index: string;
  readonly category: "web" | "service" | "tool";
  readonly title: Record<Locale, string>;
  readonly kind: Record<Locale, string>;
  readonly provenance: Record<Locale, string>;
  readonly year: string;
  readonly license: string;
  readonly summary: Record<Locale, string>;
  readonly highlights: Record<Locale, readonly string[]>;
  readonly stack: readonly string[];
  readonly liveUrl: string | null;
  readonly repoUrl: string | null;
  readonly media: ThemeMediaMatrix;
}

export function getActiveImage(project: ProjectEntry, locale: Locale, theme: ThemeMode): ProjectImage {
  return project.media[locale][theme];
}

export function getAllProjectImages(
  project: ProjectEntry,
  activeLocale: Locale,
  activeTheme: ThemeMode
): readonly ProjectImage[] {
  const ordered: ProjectImage[] = [project.media[activeLocale][activeTheme]];
  const locales: readonly Locale[] = activeLocale === "en" ? ["en", "ru"] : ["ru", "en"];
  const themes: readonly ThemeMode[] = activeTheme === "dark" ? ["dark", "light"] : ["light", "dark"];
  for (const loc of locales) {
    for (const mode of themes) {
      if (loc === activeLocale && mode === activeTheme) {
        continue;
      }
      ordered.push(project.media[loc][mode]);
    }
  }
  return ordered;
}

export const PROJECTS: readonly ProjectEntry[] = [
  {
    id: "maralys-meta-demo",
    index: "01",
    category: "web",
    title: {
      en: "Maralys Meta",
      ru: "Maralys Meta",
    },
    kind: {
      en: "Web app · DEMO",
      ru: "Веб-приложение · DEMO",
    },
    provenance: {
      en: "Earlier demo built with AI assistance · UI refreshed · MIT",
      ru: "Прошлое демо, создано с помощью AI · UI обновлён · MIT",
    },
    year: "2026",
    license: "MIT",
    summary: {
      en: "Inspect, edit, and clean metadata in JPEG, PNG, WebP, PDF, and DOCX entirely inside the browser via Web Workers. Nothing leaves the device; GPS plots on an offline map with verified before/after receipts.",
      ru: "Просмотр, редактирование и очистка метаданных JPEG, PNG, WebP, PDF и DOCX целиком в браузере через Web Workers. Файлы не загружаются на сервер, GPS показан на офлайн-карте, очистка подтверждается квитанцией «до / после».",
    },
    highlights: {
      en: [
        "Lossless image cleaning & content-preserving PDF/DOCX rewrite",
        "Inline per-field editor with EN/RU and dark/light modes",
        "Stateless REST API, Docker setup, and 229 automated tests",
      ],
      ru: [
        "Очистка изображений без потерь и бережная перезапись PDF/DOCX",
        "Редактор полей, EN/RU и светлая/тёмная темы",
        "REST API без состояния, Docker и 229 автотестов",
      ],
    },
    stack: ["TypeScript", "Next.js 16", "React 19", "Web Workers", "Docker"],
    liveUrl: "https://meta.xook.duckdns.org",
    repoUrl: "https://github.com/vrosk-z/maralys-meta-demo",
    media: {
      en: {
        dark: {
          src: maralysEnDark,
          width: 1280,
          height: 800,
          alt: { en: "Maralys Meta — EN, Dark mode", ru: "Maralys Meta — EN, тёмная тема" },
        },
        light: {
          src: maralysEnLight,
          width: 1280,
          height: 800,
          alt: { en: "Maralys Meta — EN, Light mode", ru: "Maralys Meta — EN, светлая тема" },
        },
      },
      ru: {
        dark: {
          src: maralysRuDark,
          width: 1280,
          height: 800,
          alt: { en: "Maralys Meta — RU, Dark mode", ru: "Maralys Meta — RU, тёмная тема" },
        },
        light: {
          src: maralysRuLight,
          width: 1280,
          height: 800,
          alt: { en: "Maralys Meta — RU, Light mode", ru: "Maralys Meta — RU, светлая тема" },
        },
      },
    },
  },
  {
    id: "argument-law-demo",
    index: "02",
    category: "web",
    title: {
      en: "Argument Law",
      ru: "Аргумент (юридическая служба)",
    },
    kind: {
      en: "Multipage site · DEMO",
      ru: "Многостраничный сайт · DEMO",
    },
    provenance: {
      en: "Earlier demo with fictional data, built with AI assistance · MIT",
      ru: "Прошлое демо с вымышленными данными, создано с помощью AI · MIT",
    },
    year: "2026",
    license: "MIT",
    summary: {
      en: "Server-rendered multipage website for a fictional legal practice. Includes service catalog, practice-area pricing, lawyer profiles, FAQ, validated consultation forms, and an authenticated client area.",
      ru: "Многостраничный SSR-сайт вымышленной юридической компании: каталог услуг, прайс-лист по направлениям, карточки юристов, FAQ, формы заявок с валидацией и личный кабинет.",
    },
    highlights: {
      en: [
        "All names, phones, addresses, reviews, and prices are synthetic",
        "Argon2id hashing, hashed session tokens, and Zod validation",
        "Now supports EN/RU and light/dark themes with zero heavy JS",
      ],
      ru: [
        "Все имена, телефоны, адреса, отзывы и цены — вымышленные",
        "Argon2id, хешированные сессии в SQLite и валидация через Zod",
        "Поддержка EN/RU и светлой/тёмной тем без тяжёлого фронтенда",
      ],
    },
    stack: ["Bun", "Hono", "SQLite", "Zod", "Argon2id", "SSR"],
    liveUrl: "https://law.xook.duckdns.org",
    repoUrl: "https://github.com/vrosk-z/argument-law-demo",
    media: {
      en: {
        dark: {
          src: argumentEnDark,
          width: 1280,
          height: 800,
          alt: { en: "Argument Law — EN, Dark mode", ru: "Аргумент — EN, тёмная тема" },
        },
        light: {
          src: argumentEnLight,
          width: 1280,
          height: 800,
          alt: { en: "Argument Law — EN, Light mode", ru: "Аргумент — EN, светлая тема" },
        },
      },
      ru: {
        dark: {
          src: argumentRuDark,
          width: 1280,
          height: 800,
          alt: { en: "Argument Law — RU, Dark mode", ru: "Аргумент — RU, тёмная тема" },
        },
        light: {
          src: argumentRuLight,
          width: 1280,
          height: 800,
          alt: { en: "Argument Law — RU, Light mode", ru: "Аргумент — RU, светлая тема" },
        },
      },
    },
  },
];
