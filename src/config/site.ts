import nometaEnDark from "../assets/nometa-en-dark.webp";
import nometaEnLight from "../assets/nometa-en-light.webp";
import nometaRuDark from "../assets/nometa-ru-dark.webp";
import nometaRuLight from "../assets/nometa-ru-light.webp";

import argumentEnDark from "../assets/argument-en-dark.webp";
import argumentEnLight from "../assets/argument-en-light.webp";
import argumentRuDark from "../assets/argument-ru-dark.webp";
import argumentRuLight from "../assets/argument-ru-light.webp";

import avitoPlainDark from "../assets/avito-plain-dark.webp";
import avitoPlainLight from "../assets/avito-plain-light.webp";
import avitoJsonDark from "../assets/avito-json-dark.webp";
import avitoJsonLight from "../assets/avito-json-light.webp";

export type Locale = "en" | "ru";
export type ThemeMode = "dark" | "light";

export interface SiteConfig {
  readonly handle: string;
  readonly license: string;
  readonly githubUrl: string;
  readonly telegramHandle: string;
  readonly telegramUrl: string;
  readonly lolzUrl: string;
}

export const SITE: SiteConfig = {
  handle: "vrosk",
  license: "MIT",
  githubUrl: "https://github.com/vrosk-z",
  telegramHandle: "@vrosk",
  telegramUrl: "https://t.me/vrosk",
  lolzUrl: "https://lolz.team/members/11150239/",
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
  readonly stack: readonly string[];
  readonly liveUrl: string | null;
  readonly repoUrl: string | null;
  readonly media: ThemeMediaMatrix;
  readonly extraSlides?: Record<ThemeMode, readonly ProjectImage[]>;
}

export function getActiveImage(project: ProjectEntry, locale: Locale, theme: ThemeMode): ProjectImage {
  return project.media[locale][theme];
}

export function getAllProjectImages(
  project: ProjectEntry,
  activeLocale: Locale,
  activeTheme: ThemeMode
): readonly ProjectImage[] {
  if (project.extraSlides) {
    const otherTheme: ThemeMode = activeTheme === "dark" ? "light" : "dark";
    return [
      project.media[activeLocale][activeTheme],
      ...project.extraSlides[activeTheme],
      project.media[activeLocale][otherTheme],
      ...project.extraSlides[otherTheme],
    ];
  }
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
    id: "nometa",
    index: "01",
    category: "web",
    title: {
      en: "NoMeta by vrosk",
      ru: "NoMeta by vrosk",
    },
    kind: {
      en: "Web app · DEMO",
      ru: "Веб-приложение · DEMO",
    },
    provenance: {
      en: "Demo web app · UI refreshed · MIT",
      ru: "Демо-приложение · UI обновлён · MIT",
    },
    year: "2026",
    license: "MIT",
    summary: {
      en: "Inspect, edit, and clean metadata in JPEG, PNG, WebP, PDF, and DOCX entirely inside the browser via Web Workers. Nothing leaves the device; GPS plots on an offline map with verified before/after receipts.",
      ru: "Просмотр, редактирование и очистка метаданных JPEG, PNG, WebP, PDF и DOCX целиком в браузере через Web Workers. Файлы не загружаются на сервер, GPS показан на офлайн-карте, очистка подтверждается квитанцией «до\u00a0/\u00a0после».",
    },
    stack: ["TypeScript", "Next.js 16", "React 19", "Web Workers", "Docker"],
    liveUrl: "https://meta.xook.duckdns.org",
    repoUrl: "https://github.com/vrosk-z/nometa",
    media: {
      en: {
        dark: {
          src: nometaEnDark,
          width: 1280,
          height: 800,
          alt: { en: "NoMeta (EN, Dark mode)", ru: "NoMeta (EN, тёмная тема)" },
        },
        light: {
          src: nometaEnLight,
          width: 1280,
          height: 800,
          alt: { en: "NoMeta (EN, Light mode)", ru: "NoMeta (EN, светлая тема)" },
        },
      },
      ru: {
        dark: {
          src: nometaRuDark,
          width: 1280,
          height: 800,
          alt: { en: "NoMeta (RU, Dark mode)", ru: "NoMeta (RU, тёмная тема)" },
        },
        light: {
          src: nometaRuLight,
          width: 1280,
          height: 800,
          alt: { en: "NoMeta (RU, Light mode)", ru: "NoMeta (RU, светлая тема)" },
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
      en: "Demo site with synthetic data · MIT",
      ru: "Демо-сайт с вымышленными данными · MIT",
    },
    year: "2026",
    license: "MIT",
    summary: {
      en: "Server-rendered multipage website for a fictional legal practice. Includes service catalog, practice-area pricing, lawyer profiles, FAQ, validated consultation forms, and an authenticated client area.",
      ru: "Многостраничный SSR-сайт вымышленной юридической компании: каталог услуг, прайс-лист по направлениям, карточки юристов, FAQ, формы заявок с валидацией и личный кабинет.",
    },
    stack: ["Bun", "Hono", "SQLite", "Zod", "SSR"],
    liveUrl: "https://law.xook.duckdns.org",
    repoUrl: "https://github.com/vrosk-z/argument-law-demo",
    media: {
      en: {
        dark: {
          src: argumentEnDark,
          width: 1280,
          height: 800,
          alt: { en: "Argument Law (EN, Dark mode)", ru: "Аргумент (EN, тёмная тема)" },
        },
        light: {
          src: argumentEnLight,
          width: 1280,
          height: 800,
          alt: { en: "Argument Law (EN, Light mode)", ru: "Аргумент (EN, светлая тема)" },
        },
      },
      ru: {
        dark: {
          src: argumentRuDark,
          width: 1280,
          height: 800,
          alt: { en: "Argument Law (RU, Dark mode)", ru: "Аргумент (RU, тёмная тема)" },
        },
        light: {
          src: argumentRuLight,
          width: 1280,
          height: 800,
          alt: { en: "Argument Law (RU, Light mode)", ru: "Аргумент (RU, светлая тема)" },
        },
      },
    },
  },
  {
    id: "avito-search-cli",
    index: "03",
    category: "tool",
    title: {
      en: "avito-search-cli",
      ru: "avito-search-cli",
    },
    kind: {
      en: "CLI parser · OPEN SOURCE",
      ru: "CLI-парсер · OPEN SOURCE",
    },
    provenance: {
      en: "Stateless search scraper · MIT",
      ru: "Парсер выдачи без состояния · MIT",
    },
    year: "2026",
    license: "MIT",
    summary: {
      en: "Stateless CLI parser for Avito search pages using Camoufox headless Firefox. Handles browser checks, deduplicates listings across pages, normalizes Russian prices, and outputs plain lines or JSON.",
      ru: "Консольный парсер выдачи Авито на базе Camoufox (headless Firefox). Проходит проверку браузера, убирает дубли между страницами, нормализует цены РФ и отдаёт вывод в plain или JSON.",
    },
    stack: ["Python 3.14", "Camoufox", "CLI", "JSON", "uv"],
    liveUrl: null,
    repoUrl: "https://github.com/vrosk-z/avito-search-cli",
    media: {
      en: {
        dark: {
          src: avitoPlainDark,
          width: 1280,
          height: 800,
          alt: {
            en: "avito-search-cli --plain output (Dark mode)",
            ru: "Вывод avito-search-cli --plain (тёмная тема)",
          },
        },
        light: {
          src: avitoPlainLight,
          width: 1280,
          height: 800,
          alt: {
            en: "avito-search-cli --plain output (Light mode)",
            ru: "Вывод avito-search-cli --plain (светлая тема)",
          },
        },
      },
      ru: {
        dark: {
          src: avitoPlainDark,
          width: 1280,
          height: 800,
          alt: {
            en: "avito-search-cli --plain output (Dark mode)",
            ru: "Вывод avito-search-cli --plain (тёмная тема)",
          },
        },
        light: {
          src: avitoPlainLight,
          width: 1280,
          height: 800,
          alt: {
            en: "avito-search-cli --plain output (Light mode)",
            ru: "Вывод avito-search-cli --plain (светлая тема)",
          },
        },
      },
    },
    extraSlides: {
      dark: [
        {
          src: avitoJsonDark,
          width: 1280,
          height: 800,
          alt: {
            en: "avito-search-cli --json output (Dark mode)",
            ru: "Вывод avito-search-cli --json (тёмная тема)",
          },
        },
      ],
      light: [
        {
          src: avitoJsonLight,
          width: 1280,
          height: 800,
          alt: {
            en: "avito-search-cli --json output (Light mode)",
            ru: "Вывод avito-search-cli --json (светлая тема)",
          },
        },
      ],
    },
  },
];
