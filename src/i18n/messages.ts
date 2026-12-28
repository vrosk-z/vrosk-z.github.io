import type { Locale } from "../config/site";
import { DEFAULT_COLOR_THEME, isColorTheme, type ColorTheme } from "../config/theme";

export interface Messages {
  readonly docTitle: string;
  readonly skipToContent: string;
  readonly navWork: string;
  readonly navServices: string;
  readonly navStack: string;
  readonly navContact: string;
  readonly langSwitch: string;
  readonly langEn: string;
  readonly langRu: string;
  readonly themeToLight: string;
  readonly themeToDark: string;
  readonly colorTheme: string;
  readonly colorOrange: string;
  readonly colorBlue: string;
  readonly colorGreen: string;
  readonly heroTitle: string;
  readonly heroLead: string;
  readonly heroPrimaryCta: string;
  readonly heroSecondaryCta: string;
  readonly workTitle: string;
  readonly liveDemoLink: string;
  readonly screenshotsLink: string;
  readonly repoLink: string;
  readonly repoSoon: string;
  readonly openGallery: string;
  readonly closeGallery: string;
  readonly nextImage: string;
  readonly prevImage: string;
  readonly servicesTitle: string;
  readonly services: readonly { readonly title: string; readonly text: string }[];
  readonly processTitle: string;
  readonly processItems: readonly { readonly title: string; readonly text: string }[];
  readonly stackTitle: string;
  readonly stackGroups: readonly { readonly label: string; readonly items: readonly string[] }[];
  readonly contactTitle: string;
  readonly contactText: string;
  readonly contactTelegram: string;
  readonly contactGithub: string;
  readonly openCatalogBtn: string;
  readonly backHome: string;
  readonly catalogTitle: string;
  readonly contactLolz: string;
  readonly footerNote: string;
  readonly footerLicense: string;
}

export const MESSAGES: Record<Locale, Messages> = {
  en: {
    docTitle: "vrosk | backend, web & tools",
    skipToContent: "Skip to content",
    navWork: "Work",
    navServices: "Services",
    navStack: "Stack",
    navContact: "Contact",
    langSwitch: "Language",
    langEn: "English",
    langRu: "Russian",
    themeToLight: "Light",
    themeToDark: "Dark",
    colorTheme: "Color theme",
    colorOrange: "Orange",
    colorBlue: "Blue",
    colorGreen: "Green",
    heroTitle: "Backend, web interfaces, and small sharp tools",
    heroLead:
      "Custom development with clear architecture, strict typing, tests, and long-term support.",
    heroPrimaryCta: "Message on Telegram",
    heroSecondaryCta: "View selected work",
    workTitle: "Selected demos",
    liveDemoLink: "Open website",
    screenshotsLink: "Screenshots",
    repoLink: "Source on GitHub",
    repoSoon: "Repository publishing soon",
    openGallery: "Inspect screenshots",
    closeGallery: "Close",
    nextImage: "Next",
    prevImage: "Previous",
    servicesTitle: "What I build",
    services: [
      {
        title: "Websites & full-stack apps",
        text: "Portfolio sites, landing pages, SSR multipage apps, and product dashboards.",
      },
      {
        title: "Telegram bots & automation",
        text: "Inline workflows, notifications, admin tools, payment hooks, and scheduled background scripts.",
      },
      {
        title: "Backends & APIs",
        text: "gRPC, REST APIs, HTTP services, databases, integrations, and webhooks.",
      },
      {
        title: "Parsers, scrapers & CLI tools",
        text: "Data collectors, structured exports, small command-line utilities, and reverse engineering tasks.",
      },
    ],
    processTitle: "How I work",
    processItems: [
      {
        title: "Scope & estimate",
        text: "We review the task on Telegram and agree on scope, timeline, and price before starting.",
      },
      {
        title: "Safe payment",
        text: "Forum escrow or milestone payments after you see the working demo.",
      },
      {
        title: "Checks before handoff",
        text: "Local tests, type checks, and a preview before code delivery.",
      },
      {
        title: "Handoff & deploy",
        text: "Clean source code, plus deployment to your server if needed.",
      },
    ],
    stackTitle: "Stack",
    stackGroups: [
      { label: "Languages", items: ["Python", "TypeScript", "Rust", "Lua", "BAS"] },
      { label: "Web & API", items: ["React", "Next.js", "FastAPI", "Axum", "Hono"] },
      { label: "Bots & automation", items: ["aiogram", "Telethon", "Playwright"] },
      { label: "Data & infra", items: ["Linux", "Git", "PostgreSQL", "Docker"] },
    ],
    contactTitle: "Get in touch",
    contactText: "Fastest way to discuss a project is Telegram.\nAll public code lives on GitHub.",
    contactTelegram: "Telegram",
    contactGithub: "GitHub",
    openCatalogBtn: "All work & services",
    backHome: "Back to home",
    catalogTitle: "All work & services",
    contactLolz: "Lolz profile",
    footerNote: "vrosk-z, MIT",
    footerLicense: "2026 vrosk",
  },
  ru: {
    docTitle: "vrosk | бекенд, сайты и инструменты",
    skipToContent: "Перейти к содержимому",
    navWork: "Работы",
    navServices: "Услуги",
    navStack: "Стек",
    navContact: "Контакты",
    langSwitch: "Язык",
    langEn: "Английский",
    langRu: "Русский",
    themeToLight: "Светлая",
    themeToDark: "Тёмная",
    colorTheme: "Цветовая тема",
    colorOrange: "Оранжевая",
    colorBlue: "Синяя",
    colorGreen: "Зелёная",
    heroTitle: "Бекенд, сайты и аккуратные рабочие инструменты",
    heroLead:
      "Делаю на заказ, с понятной архитектурой, строгой типизацией, тестами и долгой поддержкой.",
    heroPrimaryCta: "Написать в Telegram",
    heroSecondaryCta: "Смотреть работы",
    workTitle: "Демо-проекты",
    liveDemoLink: "Открыть сайт",
    screenshotsLink: "Скриншоты",
    repoLink: "Код на GitHub",
    repoSoon: "Репозиторий готовится к публикации",
    openGallery: "Смотреть скриншоты",
    closeGallery: "Закрыть",
    nextImage: "Дальше",
    prevImage: "Назад",
    servicesTitle: "Чем занимаюсь",
    services: [
      {
        title: "Сайты и фуллстек-приложения",
        text: "Портфолио, лендинги, многостраничные SSR-сайты и рабочие интерфейсы.",
      },
      {
        title: "Telegram-боты и автоматизация",
        text: "Боты для заявок, уведомлений, админки, интеграции и фоновые скрипты.",
      },
      {
        title: "Бекенды и API",
        text: "gRPC, REST API и HTTP-сервисы, базы данных, интеграции и вебхуки.",
      },
      {
        title: "Парсеры, скраперы и CLI-утилиты",
        text: "Сбор и очистка данных, консольные утилиты и задачи по реверс-инжинирингу.",
      },
    ],
    processTitle: "Как работаю",
    processItems: [
      {
        title: "Оценка задачи",
        text: "Обсуждаем ТЗ в Telegram, фиксируем объём, сроки и стоимость до старта.",
      },
      {
        title: "Безопасная сделка",
        text: "Работа через гаранта форума или оплата по этапам после показа готового результата.",
      },
      {
        title: "Проверка до сдачи",
        text: "Локальные тесты, проверка типов и демонстрация перед передачей кода.",
      },
      {
        title: "Передача и деплой",
        text: "Отдаю исходники и при необходимости разворачиваю на вашем сервере.",
      },
    ],
    stackTitle: "Стек",
    stackGroups: [
      { label: "Языки", items: ["Python", "TypeScript", "Rust", "Lua", "BAS"] },
      { label: "Веб и API", items: ["React", "Next.js", "FastAPI", "Axum", "Hono"] },
      { label: "Боты и автоматизация", items: ["aiogram", "Telethon", "Playwright"] },
      { label: "Базы и инфраструктура", items: ["Linux", "Git", "PostgreSQL", "Docker"] },
    ],
    contactTitle: "Связаться",
    contactText: "Быстрее всего обсудить проект в Telegram.\nВесь публичный код лежит на GitHub.",
    contactTelegram: "Telegram",
    contactGithub: "GitHub",
    openCatalogBtn: "Все работы и сервисы",
    backHome: "На главную",
    catalogTitle: "Все работы и сервисы",
    contactLolz: "Профиль Lolz",
    footerNote: "vrosk-z, MIT",
    footerLicense: "2026 vrosk",
  },
};

export function resolveLocaleFromLanguages(languages: readonly string[]): Locale {
  for (const raw of languages) {
    const tag = raw.trim().toLowerCase();
    if (tag === "ru" || tag.startsWith("ru-")) return "ru";
    if (tag === "en" || tag.startsWith("en-")) return "en";
  }
  return "en";
}

export function getSavedTheme(): "dark" | "light" | null {
  try {
    const saved = window.localStorage.getItem("vrosk.theme.v1");
    if (saved === "dark" || saved === "light") {
      return saved;
    }
  } catch {
    // Ignore storage access errors.
  }
  return null;
}

export function detectLocale(): Locale {
  try {
    const saved = window.localStorage.getItem("vrosk.locale.v1");
    if (saved === "en" || saved === "ru") {
      return saved;
    }
  } catch {
    // Ignore storage access errors.
  }
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language || ""];
  return resolveLocaleFromLanguages(langs);
}

export function saveLocale(locale: Locale): void {
  try {
    window.localStorage.setItem("vrosk.locale.v1", locale);
  } catch {
    // Ignore storage access errors.
  }
}

export function detectTheme(): "dark" | "light" {
  const saved = getSavedTheme();
  if (saved) return saved;
  try {
    if (window.matchMedia("(prefers-color-scheme: light)").matches) {
      return "light";
    }
  } catch {
    // Ignore matchMedia errors.
  }
  return "dark";
}

export function saveTheme(mode: "dark" | "light"): void {
  try {
    window.localStorage.setItem("vrosk.theme.v1", mode);
  } catch {
    // Ignore storage access errors.
  }
}

export function detectColorTheme(): ColorTheme {
  try {
    const saved = window.localStorage.getItem("vrosk.color.v1");
    if (saved !== null && isColorTheme(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors.
  }
  return DEFAULT_COLOR_THEME;
}

export function saveColorTheme(colorTheme: ColorTheme): void {
  try {
    window.localStorage.setItem("vrosk.color.v1", colorTheme);
  } catch {
    // Ignore storage access errors.
  }
}
