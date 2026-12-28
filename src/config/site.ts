import { COLOR_THEMES, type ColorTheme } from "./theme";

import nometaEnBlueDark from "../../docs/media/previews/nometa-en-dark.webp";
import nometaEnBlueLight from "../../docs/media/previews/nometa-en-light.webp";
import nometaRuBlueDark from "../../docs/media/previews/nometa-ru-dark.webp";
import nometaRuBlueLight from "../../docs/media/previews/nometa-ru-light.webp";
import nometaEnOrangeDark from "../../docs/media/previews/nometa-en-orange-dark.webp";
import nometaEnOrangeLight from "../../docs/media/previews/nometa-en-orange-light.webp";
import nometaRuOrangeDark from "../../docs/media/previews/nometa-ru-orange-dark.webp";
import nometaRuOrangeLight from "../../docs/media/previews/nometa-ru-orange-light.webp";
import nometaEnGreenDark from "../../docs/media/previews/nometa-en-green-dark.webp";
import nometaEnGreenLight from "../../docs/media/previews/nometa-en-green-light.webp";
import nometaRuGreenDark from "../../docs/media/previews/nometa-ru-green-dark.webp";
import nometaRuGreenLight from "../../docs/media/previews/nometa-ru-green-light.webp";

import argumentEnDark from "../../docs/media/previews/argument-en-dark.webp";
import argumentEnLight from "../../docs/media/previews/argument-en-light.webp";
import argumentRuDark from "../../docs/media/previews/argument-ru-dark.webp";
import argumentRuLight from "../../docs/media/previews/argument-ru-light.webp";
import argumentEnOrangeDark from "../../docs/media/previews/argument-en-orange-dark.webp";
import argumentEnOrangeLight from "../../docs/media/previews/argument-en-orange-light.webp";
import argumentRuOrangeDark from "../../docs/media/previews/argument-ru-orange-dark.webp";
import argumentRuOrangeLight from "../../docs/media/previews/argument-ru-orange-light.webp";
import argumentEnGreenDark from "../../docs/media/previews/argument-en-green-dark.webp";
import argumentEnGreenLight from "../../docs/media/previews/argument-en-green-light.webp";
import argumentRuGreenDark from "../../docs/media/previews/argument-ru-green-dark.webp";
import argumentRuGreenLight from "../../docs/media/previews/argument-ru-green-light.webp";

import avitoPlainBlueDark from "../../docs/media/previews/avito-plain-dark.webp";
import avitoPlainBlueLight from "../../docs/media/previews/avito-plain-light.webp";
import avitoPlainOrangeDark from "../../docs/media/previews/avito-plain-orange-dark.webp";
import avitoPlainOrangeLight from "../../docs/media/previews/avito-plain-orange-light.webp";
import avitoPlainGreenDark from "../../docs/media/previews/avito-plain-green-dark.webp";
import avitoPlainGreenLight from "../../docs/media/previews/avito-plain-green-light.webp";
import avitoJsonBlueDark from "../../docs/media/previews/avito-json-dark.webp";
import avitoJsonBlueLight from "../../docs/media/previews/avito-json-light.webp";
import avitoJsonOrangeDark from "../../docs/media/previews/avito-json-orange-dark.webp";
import avitoJsonOrangeLight from "../../docs/media/previews/avito-json-orange-light.webp";
import avitoJsonGreenDark from "../../docs/media/previews/avito-json-green-dark.webp";
import avitoJsonGreenLight from "../../docs/media/previews/avito-json-green-light.webp";

import lolzBotEnBlueDark from "../../docs/media/previews/lolz-bot-en-dark.webp";
import lolzBotEnBlueLight from "../../docs/media/previews/lolz-bot-en-light.webp";
import lolzBotRuBlueDark from "../../docs/media/previews/lolz-bot-ru-dark.webp";
import lolzBotRuBlueLight from "../../docs/media/previews/lolz-bot-ru-light.webp";
import lolzBotEnOrangeDark from "../../docs/media/previews/lolz-bot-en-orange-dark.webp";
import lolzBotEnOrangeLight from "../../docs/media/previews/lolz-bot-en-orange-light.webp";
import lolzBotRuOrangeDark from "../../docs/media/previews/lolz-bot-ru-orange-dark.webp";
import lolzBotRuOrangeLight from "../../docs/media/previews/lolz-bot-ru-orange-light.webp";
import lolzBotEnGreenDark from "../../docs/media/previews/lolz-bot-en-green-dark.webp";
import lolzBotEnGreenLight from "../../docs/media/previews/lolz-bot-en-green-light.webp";
import lolzBotRuGreenDark from "../../docs/media/previews/lolz-bot-ru-green-dark.webp";
import lolzBotRuGreenLight from "../../docs/media/previews/lolz-bot-ru-green-light.webp";

export type Locale = "en" | "ru";
export type ThemeMode = "dark" | "light";

export interface SiteConfig {
  readonly handle: string;
  readonly license: string;
  readonly githubUrl: string;
  readonly repoUrl: string;
  readonly telegramHandle: string;
  readonly telegramUrl: string;
  readonly lolzUrl: string;
}

export const SITE: SiteConfig = {
  handle: "vrosk",
  license: "MIT",
  githubUrl: "https://github.com/vrosk-z",
  repoUrl: "https://github.com/vrosk-z/vrosk-z.github.io",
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

export interface ColorMediaMatrix {
  readonly blue: ThemeMediaMatrix;
  readonly orange?: ThemeMediaMatrix;
  readonly green?: ThemeMediaMatrix;
}

export type ColorExtraSlides = Partial<
  Record<ColorTheme, Record<ThemeMode, readonly ProjectImage[]>>
>;

export interface ProjectEntry {
  readonly id: string;
  readonly index: string;
  readonly category: "web" | "service" | "tool";
  readonly title: Record<Locale, string>;
  readonly kind: Record<Locale, string>;
  readonly license: string;
  readonly summary: Record<Locale, string>;
  readonly stack: readonly string[];
  readonly liveUrl: string | null;
  readonly repoUrl: string | null;
  readonly media: ColorMediaMatrix;
  readonly extraSlides?: ColorExtraSlides;
}

export function withColorThemeHash(url: string, color: ColorTheme): string {
  if (url.includes("#")) return url;
  const withPath = /^[a-z]+:\/\/[^/]+$/i.test(url) ? `${url}/` : url;
  return `${withPath}#${color}`;
}

export function getColorMedia(project: ProjectEntry, color: ColorTheme): ThemeMediaMatrix {
  return project.media[color] ?? project.media.blue;
}

export function getColorExtraSlides(
  project: ProjectEntry,
  color: ColorTheme
): Record<ThemeMode, readonly ProjectImage[]> | undefined {
  return project.extraSlides?.[color] ?? project.extraSlides?.blue;
}

export function getActiveImage(
  project: ProjectEntry,
  locale: Locale,
  theme: ThemeMode,
  color: ColorTheme
): ProjectImage {
  return getColorMedia(project, color)[locale][theme];
}

export function getThemeProjectImages(
  project: ProjectEntry,
  activeLocale: Locale,
  activeTheme: ThemeMode,
  activeColor: ColorTheme
): readonly ProjectImage[] {
  const ordered: ProjectImage[] = [];
  const seen = new Set<string>();
  const push = (image: ProjectImage): void => {
    if (seen.has(image.src)) {
      return;
    }
    seen.add(image.src);
    ordered.push(image);
  };
  const media = getColorMedia(project, activeColor);
  const slides = getColorExtraSlides(project, activeColor);
  const locales: readonly Locale[] = activeLocale === "en" ? ["en", "ru"] : ["ru", "en"];
  for (const loc of locales) {
    push(media[loc][activeTheme]);
    if (slides) {
      for (const slide of slides[activeTheme]) {
        push(slide);
      }
    }
  }
  return ordered;
}

export function getAllProjectImages(
  project: ProjectEntry,
  activeLocale: Locale,
  activeTheme: ThemeMode,
  activeColor: ColorTheme
): readonly ProjectImage[] {
  const ordered: ProjectImage[] = [];
  const seen = new Set<string>();
  const push = (image: ProjectImage): void => {
    if (seen.has(image.src)) {
      return;
    }
    seen.add(image.src);
    ordered.push(image);
  };
  const colors: readonly ColorTheme[] = [
    activeColor,
    ...COLOR_THEMES.filter((color) => color !== activeColor),
  ];
  const locales: readonly Locale[] = activeLocale === "en" ? ["en", "ru"] : ["ru", "en"];
  const themes: readonly ThemeMode[] = activeTheme === "dark" ? ["dark", "light"] : ["light", "dark"];
  for (const color of colors) {
    const media = getColorMedia(project, color);
    const slides = getColorExtraSlides(project, color);
    for (const loc of locales) {
      for (const mode of themes) {
        push(media[loc][mode]);
        if (slides) {
          for (const slide of slides[mode]) {
            push(slide);
          }
        }
      }
    }
  }
  return ordered;
}

const MODE_TEXT: Record<ThemeMode, Record<Locale, string>> = {
  dark: { en: "Dark mode", ru: "тёмная тема" },
  light: { en: "Light mode", ru: "светлая тема" },
};

const COLOR_TEXT: Record<ColorTheme, Record<Locale, string>> = {
  orange: { en: "Orange theme", ru: "оранжевая тема" },
  blue: { en: "Blue theme", ru: "синяя тема" },
  green: { en: "Green theme", ru: "зелёная тема" },
};

function colorSuffix(color: ColorTheme): Record<Locale, string> {
  if (color === "blue") {
    return { en: "", ru: "" };
  }
  return { en: `, ${COLOR_TEXT[color].en}`, ru: `, ${COLOR_TEXT[color].ru}` };
}

function makeImage(src: string, alt: Record<Locale, string>): ProjectImage {
  return { src, width: 1280, height: 800, alt };
}

function webImage(
  src: string,
  title: Record<Locale, string>,
  locale: Locale,
  mode: ThemeMode,
  color: ColorTheme
): ProjectImage {
  const suffix = colorSuffix(color);
  const localeTag = locale.toUpperCase();
  return makeImage(src, {
    en: `${title.en} (${localeTag}, ${MODE_TEXT[mode].en}${suffix.en})`,
    ru: `${title.ru} (${localeTag}, ${MODE_TEXT[mode].ru}${suffix.ru})`,
  });
}

interface WebPreviewFiles {
  readonly enDark: string;
  readonly enLight: string;
  readonly ruDark: string;
  readonly ruLight: string;
}

function webMediaMatrix(
  files: WebPreviewFiles,
  title: Record<Locale, string>,
  color: ColorTheme
): ThemeMediaMatrix {
  return {
    en: {
      dark: webImage(files.enDark, title, "en", "dark", color),
      light: webImage(files.enLight, title, "en", "light", color),
    },
    ru: {
      dark: webImage(files.ruDark, title, "ru", "dark", color),
      light: webImage(files.ruLight, title, "ru", "light", color),
    },
  };
}

function cliImage(
  src: string,
  label: Record<Locale, string>,
  mode: ThemeMode,
  color: ColorTheme
): ProjectImage {
  const suffix = colorSuffix(color);
  return makeImage(src, {
    en: `${label.en} (${MODE_TEXT[mode].en}${suffix.en})`,
    ru: `${label.ru} (${MODE_TEXT[mode].ru}${suffix.ru})`,
  });
}

interface CliPreviewFiles {
  readonly dark: string;
  readonly light: string;
}

function cliMediaMatrix(
  files: CliPreviewFiles,
  label: Record<Locale, string>,
  color: ColorTheme
): ThemeMediaMatrix {
  const dark = cliImage(files.dark, label, "dark", color);
  const light = cliImage(files.light, label, "light", color);
  return { en: { dark, light }, ru: { dark, light } };
}

const NOMETA_PREVIEW_TITLE: Record<Locale, string> = { en: "NoMeta", ru: "NoMeta" };
const ARGUMENT_PREVIEW_TITLE: Record<Locale, string> = { en: "Argument Law", ru: "Аргумент" };
const LOLZ_BOT_PREVIEW_TITLE: Record<Locale, string> = { en: "lolz-bot-rs", ru: "lolz-bot-rs" };
const AVITO_PLAIN_LABEL: Record<Locale, string> = {
  en: "avito-search-cli --plain output",
  ru: "Вывод avito-search-cli --plain",
};
const AVITO_JSON_LABEL: Record<Locale, string> = {
  en: "avito-search-cli --json output",
  ru: "Вывод avito-search-cli --json",
};

export const PROJECTS: readonly ProjectEntry[] = [
  {
    id: "nometa",
    index: "01",
    category: "web",
    title: {
      en: "NoMeta",
      ru: "NoMeta",
    },
    kind: {
      en: "Web app",
      ru: "Веб-приложение",
    },
    license: "MIT",
    summary: {
      en: "Inspect, edit, and clean metadata in JPEG, PNG, WebP, PDF, and DOCX entirely inside the browser via Web Workers. Nothing leaves the device; GPS plots on an offline map.",
      ru: "Просмотр, редактирование и очистка метаданных JPEG, PNG, WebP, PDF и DOCX целиком в браузере через Web Workers. Файлы не загружаются на сервер, GPS показан на офлайн-карте.",
    },
    stack: ["TypeScript", "Next.js", "Web Workers"],
    liveUrl: "https://nometa.vrosk.duckdns.org",
    repoUrl: "https://github.com/vrosk-z/nometa",
    media: {
      blue: webMediaMatrix(
        {
          enDark: nometaEnBlueDark,
          enLight: nometaEnBlueLight,
          ruDark: nometaRuBlueDark,
          ruLight: nometaRuBlueLight,
        },
        NOMETA_PREVIEW_TITLE,
        "blue"
      ),
      orange: webMediaMatrix(
        {
          enDark: nometaEnOrangeDark,
          enLight: nometaEnOrangeLight,
          ruDark: nometaRuOrangeDark,
          ruLight: nometaRuOrangeLight,
        },
        NOMETA_PREVIEW_TITLE,
        "orange"
      ),
      green: webMediaMatrix(
        {
          enDark: nometaEnGreenDark,
          enLight: nometaEnGreenLight,
          ruDark: nometaRuGreenDark,
          ruLight: nometaRuGreenLight,
        },
        NOMETA_PREVIEW_TITLE,
        "green"
      ),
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
      en: "Multipage site",
      ru: "Многостраничный сайт",
    },
    license: "MIT",
    summary: {
      en: "Server-rendered multipage website for a fictional legal practice. Includes service catalog, practice-area pricing, lawyer profiles, FAQ, validated consultation forms, and an authenticated client area.",
      ru: "Многостраничный SSR-сайт вымышленной юридической компании: каталог услуг, прайс-лист по направлениям, карточки юристов, FAQ, формы заявок с валидацией и личный кабинет.",
    },
    stack: ["TypeScript", "Bun", "Hono", "SQLite"],
    liveUrl: "https://argument.vrosk.duckdns.org",
    repoUrl: "https://github.com/vrosk-z/argument-law-demo",
    media: {
      blue: webMediaMatrix(
        {
          enDark: argumentEnDark,
          enLight: argumentEnLight,
          ruDark: argumentRuDark,
          ruLight: argumentRuLight,
        },
        ARGUMENT_PREVIEW_TITLE,
        "blue"
      ),
      orange: webMediaMatrix(
        {
          enDark: argumentEnOrangeDark,
          enLight: argumentEnOrangeLight,
          ruDark: argumentRuOrangeDark,
          ruLight: argumentRuOrangeLight,
        },
        ARGUMENT_PREVIEW_TITLE,
        "orange"
      ),
      green: webMediaMatrix(
        {
          enDark: argumentEnGreenDark,
          enLight: argumentEnGreenLight,
          ruDark: argumentRuGreenDark,
          ruLight: argumentRuGreenLight,
        },
        ARGUMENT_PREVIEW_TITLE,
        "green"
      ),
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
      en: "CLI parser",
      ru: "CLI-парсер",
    },
    license: "MIT",
    summary: {
      en: "Stateless CLI parser for Avito search pages using Camoufox headless Firefox. Handles browser checks, deduplicates listings across pages, normalizes Russian prices, and outputs plain lines or JSON.",
      ru: "Консольный парсер выдачи Авито на базе Camoufox (headless Firefox). Проходит проверку браузера, убирает дубли между страницами, нормализует цены РФ и отдаёт вывод в plain или JSON.",
    },
    stack: ["Python", "Camoufox", "uv", "CLI", "JSON"],
    liveUrl: null,
    repoUrl: "https://github.com/vrosk-z/avito-search-cli",
    media: {
      blue: cliMediaMatrix(
        { dark: avitoPlainBlueDark, light: avitoPlainBlueLight },
        AVITO_PLAIN_LABEL,
        "blue"
      ),
      orange: cliMediaMatrix(
        { dark: avitoPlainOrangeDark, light: avitoPlainOrangeLight },
        AVITO_PLAIN_LABEL,
        "orange"
      ),
      green: cliMediaMatrix(
        { dark: avitoPlainGreenDark, light: avitoPlainGreenLight },
        AVITO_PLAIN_LABEL,
        "green"
      ),
    },
    extraSlides: {
      blue: {
        dark: [cliImage(avitoJsonBlueDark, AVITO_JSON_LABEL, "dark", "blue")],
        light: [cliImage(avitoJsonBlueLight, AVITO_JSON_LABEL, "light", "blue")],
      },
      orange: {
        dark: [cliImage(avitoJsonOrangeDark, AVITO_JSON_LABEL, "dark", "orange")],
        light: [cliImage(avitoJsonOrangeLight, AVITO_JSON_LABEL, "light", "orange")],
      },
      green: {
        dark: [cliImage(avitoJsonGreenDark, AVITO_JSON_LABEL, "dark", "green")],
        light: [cliImage(avitoJsonGreenLight, AVITO_JSON_LABEL, "light", "green")],
      },
    },
  },
  {
    id: "lolz-bot-rs",
    index: "04",
    category: "service",
    title: {
      en: "lolz-bot-rs",
      ru: "lolz-bot-rs",
    },
    kind: {
      en: "Telegram bot",
      ru: "Telegram-бот",
    },
    license: "MIT",
    summary: {
      en: "Telegram bot for the Lolzteam forum: auto-bump by API cooldown, thread subscriptions, forum bump analytics, competitor alerts, and Rich Message UI in a single binary backed by SQLite.",
      ru: "Telegram-бот для форума Lolzteam: автобамп по доступности API, подписки на темы, аналитика бампов, алерты по разделам и интерфейс на Rich Messages. Один бинарник и SQLite.",
    },
    stack: ["Rust", "frankenstein", "SQLite", "tokio"],
    liveUrl: null,
    repoUrl: "https://github.com/vrosk-z/lolz-bot-rs",
    media: {
      blue: webMediaMatrix(
        {
          enDark: lolzBotEnBlueDark,
          enLight: lolzBotEnBlueLight,
          ruDark: lolzBotRuBlueDark,
          ruLight: lolzBotRuBlueLight,
        },
        LOLZ_BOT_PREVIEW_TITLE,
        "blue"
      ),
      orange: webMediaMatrix(
        {
          enDark: lolzBotEnOrangeDark,
          enLight: lolzBotEnOrangeLight,
          ruDark: lolzBotRuOrangeDark,
          ruLight: lolzBotRuOrangeLight,
        },
        LOLZ_BOT_PREVIEW_TITLE,
        "orange"
      ),
      green: webMediaMatrix(
        {
          enDark: lolzBotEnGreenDark,
          enLight: lolzBotEnGreenLight,
          ruDark: lolzBotRuGreenDark,
          ruLight: lolzBotRuGreenLight,
        },
        LOLZ_BOT_PREVIEW_TITLE,
        "green"
      ),
    },
  },
];
