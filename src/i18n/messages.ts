import type { Locale } from "../config/site";

export interface Messages {
  readonly docTitle: string;
  readonly skipToContent: string;
  readonly navWork: string;
  readonly navCatalog: string;
  readonly navServices: string;
  readonly navStack: string;
  readonly navContact: string;
  readonly themeToLight: string;
  readonly themeToDark: string;
  readonly heroTitle: string;
  readonly heroLead: string;
  readonly heroPrimaryCta: string;
  readonly heroSecondaryCta: string;
  readonly heroSiteAgePrefix: string;
  readonly heroSiteAgeLink: string;
  readonly workTitle: string;
  readonly workSubtitle: string;
  readonly liveDemoLink: string;
  readonly repoLink: string;
  readonly repoSoon: string;
  readonly openGallery: string;
  readonly closeGallery: string;
  readonly nextImage: string;
  readonly prevImage: string;
  readonly servicesTitle: string;
  readonly servicesSubtitle: string;
  readonly services: readonly { readonly title: string; readonly text: string }[];
  readonly stackTitle: string;
  readonly stackGroups: readonly { readonly label: string; readonly items: readonly string[] }[];
  readonly contactTitle: string;
  readonly contactText: string;
  readonly contactTelegram: string;
  readonly contactGithub: string;
  readonly openCatalogBtn: string;
  readonly backHome: string;
  readonly catalogTitle: string;
  readonly catalogSubtitle: string;
  readonly catalogPlannedTitle: string;
  readonly catalogPlannedItems: readonly { readonly title: string; readonly text: string; readonly kind: string }[];
  readonly contactLolz: string;
  readonly contactChannel: string;
  readonly footerNote: string;
  readonly footerLicense: string;
}

export const MESSAGES: Record<Locale, Messages> = {
  en: {
    docTitle: "vrosk — backend, web & tools",
    skipToContent: "Skip to content",
    navWork: "Work",
    navCatalog: "Catalog",
    navServices: "Services",
    navStack: "Stack",
    navContact: "Contact",
    themeToLight: "Light",
    themeToDark: "Dark",
    heroTitle: "Backend, web interfaces, and small sharp tools",
    heroLead:
      "I design and ship sites, Telegram bots, REST APIs, scrapers, and automation scripts — with clear structure, strict types, and fast builds.",
    heroPrimaryCta: "Message on Telegram",
    heroSecondaryCta: "View selected work",
    heroSiteAgePrefix: "Built this site",
    heroSiteAgeLink: "Find me on Telegram",
    workTitle: "Selected demos",
    workSubtitle:
      "Earlier demo builds published openly under MIT to show structure, engineering checks, and interface direction. Both note AI assistance and fictional data where used.",
    liveDemoLink: "Open live demo",
    repoLink: "Source on GitHub",
    repoSoon: "Repository publishing soon",
    openGallery: "Inspect screenshots",
    closeGallery: "Close",
    nextImage: "Next",
    prevImage: "Previous",
    servicesTitle: "What I build",
    servicesSubtitle: "Straightforward scope, tested locally before handoff.",
    services: [
      {
        title: "Websites & full-stack apps",
        text: "Portfolio sites, landing pages, SSR multipage apps, and product dashboards with light/dark themes and mobile support.",
      },
      {
        title: "Telegram bots & automation",
        text: "Inline workflows, notifications, admin tools, payment hooks, and scheduled background scripts.",
      },
      {
        title: "REST APIs & backends",
        text: "Typed HTTP services, SQLite/Postgres schemas, authentication with Argon2id, validation, and Docker deployment.",
      },
      {
        title: "Parsers, scrapers & CLI tools",
        text: "Data collectors, structured exports, small command-line utilities, and reverse engineering tasks.",
      },
    ],
    stackTitle: "Stack",
    stackGroups: [
      { label: "Python & Bots", items: ["Python", "aiogram", "Telethon", "FastAPI", "Pydantic", "Playwright"] },
      { label: "Web & API", items: ["TypeScript", "Bun", "Hono", "Next.js", "React", "Zod"] },
      { label: "Data & ops", items: ["PostgreSQL", "SQLite", "Linux", "Docker / Podman", "GitHub Actions"] },
      { label: "Exploring", items: ["AI", "C", "Rust (tokio, axum)", "Reverse engineering"] },
    ],
    contactTitle: "Get in touch",
    contactText: "Fastest way to discuss a site, bot, API, or script is Telegram. All public code lives on GitHub under MIT.",
    contactTelegram: "Telegram",
    contactGithub: "GitHub",
    openCatalogBtn: "All work & services",
    backHome: "Back to home",
    catalogTitle: "All work & services",
    catalogSubtitle:
      "Single-column feed on phones, two-column grid on desktop. New demos, bots, parsers, and CLI utilities will appear here as they ship.",
    catalogPlannedTitle: "Planned open-source & client directions",
    catalogPlannedItems: [
      { kind: "CLI tool", title: "Fast local utilities", text: "Small single-binary tools in Rust or Bun for file checks, logs, and formatting." },
      { kind: "Scraper kit", title: "Structured parsers", text: "Retry-safe collectors with local HTML fixture tests and JSON/CSV export." },
      { kind: "Bot template", title: "Telegram intake bot", text: "SQLite storage, admin notifications, Docker deploy, and offline test harness." },
      { kind: "Web demo", title: "Client site templates", text: "Borderless tonal design system with EN/RU and dark/light built in." },
    ],
    contactLolz: "Lolz profile",
    contactChannel: "Showcase channel",
    footerNote: "MIT · Source and CI/CD on GitHub Pages",
    footerLicense: "2026 vrosk",
  },
  ru: {
    docTitle: "vrosk — бекенд, сайты и инструменты",
    skipToContent: "Перейти к содержимому",
    navWork: "Работы",
    navCatalog: "Каталог",
    navServices: "Услуги",
    navStack: "Стек",
    navContact: "Контакты",
    themeToLight: "Светлая",
    themeToDark: "Тёмная",
    heroTitle: "Бекенд, сайты и аккуратные рабочие инструменты",
    heroLead:
      "Делаю сайты, Telegram-ботов, REST API, парсеры и скрипты автоматизации — с понятной архитектурой, строгими типами и проверками перед запуском.",
    heroPrimaryCta: "Написать в Telegram",
    heroSecondaryCta: "Смотреть работы",
    heroSiteAgePrefix: "Создал этот сайт",
    heroSiteAgeLink: "Найти меня в Telegram",
    workTitle: "Демо-проекты",
    workSubtitle:
      "Прошлые демо-работы под лицензией MIT: наглядно показывают структуру, инженерные проверки и подход к интерфейсу. Везде честно отмечено использование AI и вымышленные данные.",
    liveDemoLink: "Открыть демо",
    repoLink: "Код на GitHub",
    repoSoon: "Репозиторий готовится к публикации",
    openGallery: "Смотреть скриншоты",
    closeGallery: "Закрыть",
    nextImage: "Дальше",
    prevImage: "Назад",
    servicesTitle: "Чем занимаюсь",
    servicesSubtitle: "Понятный объём работ и локальная проверка до сдачи.",
    services: [
      {
        title: "Сайты и фуллстек-приложения",
        text: "Портфолио, лендинги, многостраничные SSR-сайты и рабочие интерфейсы со светлой и тёмной темами и мобильной вёрсткой.",
      },
      {
        title: "Telegram-боты и автоматизация",
        text: "Боты для заявок, уведомлений, админки, интеграции и фоновые скрипты.",
      },
      {
        title: "REST API и бекенды",
        text: "Типизированные HTTP-сервисы, базы SQLite/Postgres, авторизация с Argon2id, валидация и Docker.",
      },
      {
        title: "Парсеры, скраперы и CLI-утилиты",
        text: "Сбор и очистка данных, консольные утилиты и задачи по реверс-инжинирингу.",
      },
    ],
    stackTitle: "Стек",
    stackGroups: [
      { label: "Python и боты", items: ["Python", "aiogram", "Telethon", "FastAPI", "Pydantic", "Playwright"] },
      { label: "Веб и API", items: ["TypeScript", "Bun", "Hono", "Next.js", "React", "Zod"] },
      { label: "Данные и ops", items: ["PostgreSQL", "SQLite", "Linux", "Docker / Podman", "GitHub Actions"] },
      { label: "В развитии", items: ["AI", "C", "Rust (tokio, axum)", "Реверс-инжиниринг"] },
    ],
    contactTitle: "Связаться",
    contactText: "Быстрее всего обсудить сайт, бота, API или утилиту в Telegram. Весь публичный код лежит на GitHub под MIT.",
    contactTelegram: "Telegram",
    contactGithub: "GitHub",
    openCatalogBtn: "Все работы и сервисы",
    backHome: "На главную",
    catalogTitle: "Все работы и сервисы",
    catalogSubtitle:
      "На телефоне — одна лента, на ПК — двойная сетка. Сюда будут добавляться новые демо, боты, парсеры и CLI-утилиты.",
    catalogPlannedTitle: "Следующие направления",
    catalogPlannedItems: [
      { kind: "CLI-утилита", title: "Быстрые локальные инструменты", text: "Небольшие утилиты на Rust или Bun для анализа логов, файлов и проверок." },
      { kind: "Парсеры", title: "Сбор и очистка данных", text: "Очереди, ретраи, тесты на локальных фикстурах и экспорт в JSON/CSV." },
      { kind: "Боты", title: "Шаблон Telegram-бота", text: "SQLite, уведомления, админка заявок, Docker и локальные тесты." },
      { kind: "Веб", title: "Демо-шаблоны сайтов", text: "Единая система без рамок с EN/RU и светлой/тёмной темами." },
    ],
    contactLolz: "Профиль Lolz",
    contactChannel: "Канал с работами",
    footerNote: "MIT · Исходники и CI/CD на GitHub Pages",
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
