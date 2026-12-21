import "@fontsource/golos-text/latin-400.css";
import "@fontsource/golos-text/latin-500.css";
import "@fontsource/golos-text/cyrillic-400.css";
import "@fontsource/golos-text/cyrillic-500.css";

import "@fontsource/spectral/latin-400.css";
import "@fontsource/spectral/latin-500.css";
import "@fontsource/spectral/cyrillic-400.css";
import "@fontsource/spectral/cyrillic-500.css";

import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "@fontsource/jetbrains-mono/cyrillic-400.css";
import "@fontsource/jetbrains-mono/cyrillic-500.css";

import "./styles/main.css";

import { createGallery } from "./components/gallery";
import {
  PROJECTS,
  SITE,
  getActiveImage,
  getAllProjectImages,
  type Locale,
  type ProjectEntry,
  type ThemeMode,
} from "./config/site";
import {
  MESSAGES,
  detectLocale,
  detectTheme,
  getSavedTheme,
  saveLocale,
  saveTheme,
} from "./i18n/messages";
import { formatSiteAge } from "./lib/age";
import { clear, h } from "./lib/dom";

type PageRoute = "home" | "catalog";

const appEl = document.getElementById("app");
if (!appEl) {
  throw new Error("Missing #app mount element");
}
const mountEl: HTMLElement = appEl;

let locale: Locale = detectLocale();
let theme: ThemeMode = detectTheme();
let route: PageRoute = window.location.hash === "#/catalog" ? "catalog" : "home";

const gallery = createGallery(
  () => locale,
  () => MESSAGES[locale]
);

function applyTheme(): void {
  document.documentElement.dataset.mode = theme;
}

function setLocale(next: Locale): void {
  const sx = window.scrollX;
  const sy = window.scrollY;
  locale = next;
  saveLocale(next);
  document.documentElement.lang = next;
  render();
  window.scrollTo({ left: sx, top: sy, behavior: "instant" });
}

function toggleTheme(): void {
  const sx = window.scrollX;
  const sy = window.scrollY;
  theme = theme === "dark" ? "light" : "dark";
  saveTheme(theme);
  applyTheme();
  render();
  window.scrollTo({ left: sx, top: sy, behavior: "instant" });
}

try {
  const themeMedia = window.matchMedia("(prefers-color-scheme: light)");
  themeMedia.addEventListener("change", (event) => {
    if (getSavedTheme() !== null) return;
    const sx = window.scrollX;
    const sy = window.scrollY;
    theme = event.matches ? "light" : "dark";
    applyTheme();
    render();
    window.scrollTo({ left: sx, top: sy, behavior: "instant" });
  });
} catch {
  // Ignore matchMedia errors.
}

function go(nextRoute: PageRoute, sectionId?: string): void {
  route = nextRoute;
  if (nextRoute === "catalog") {
    if (window.location.hash !== "#/catalog") {
      window.location.hash = "#/catalog";
    }
    render();
    window.scrollTo({ top: 0, behavior: "auto" });
    return;
  }

  if (window.location.hash === "#/catalog") {
    window.history.replaceState(null, "", sectionId ? `#${sectionId}` : "#top");
  }
  render();
  if (sectionId) {
    const target = document.getElementById(sectionId);
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.scrollTo({ top: 0, behavior: "auto" });
  }
}

function renderProjectCard(project: ProjectEntry, idx: number, compact: boolean): HTMLElement {
  const m = MESSAGES[locale];
  const activeImg = getActiveImage(project, locale, theme);

  const coverImg = h("img", {
    src: activeImg.src,
    width: activeImg.width,
    height: activeImg.height,
    alt: activeImg.alt[locale],
    loading: idx === 0 && !compact ? "eager" : "lazy",
    fetchpriority: idx === 0 && !compact ? "high" : undefined,
    decoding: "async",
  });

  const mediaBtn = h(
    "button",
    {
      type: "button",
      class: "project-media-btn",
      "aria-label": `${m.openGallery}: ${project.title[locale]}`,
    },
    coverImg
  );
  mediaBtn.addEventListener("click", () =>
    gallery.open(getAllProjectImages(project, locale, theme), 0)
  );

  return h(
    "article",
    { class: compact ? "catalog-card" : "project-card" },
    mediaBtn,
    h(
      "div",
      { class: "project-body" },
      h(
        "div",
        { class: "project-meta" },
        h("span", { class: "project-index" }, project.index),
        h("span", {}, project.kind[locale]),
        h("span", { class: "mono" }, project.year)
      ),
      h("h3", { class: "project-title" }, project.title[locale]),
      h("p", { class: "project-summary" }, project.summary[locale]),
      compact
        ? null
        : h(
            "ul",
            { class: "project-highlights" },
            ...project.highlights[locale].map((line) => h("li", {}, line))
          ),
      h("p", { class: "project-provenance" }, project.provenance[locale]),
      h("div", { class: "tag-row" }, ...project.stack.map((tech) => h("span", { class: "tag" }, tech))),
      h(
        "div",
        { class: "project-actions" },
        project.liveUrl
          ? h(
              "a",
              {
                href: project.liveUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                class: "btn btn-primary btn-sm",
              },
              m.liveDemoLink
            )
          : null,
        project.repoUrl
          ? h(
              "a",
              {
                href: project.repoUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                class: project.liveUrl ? "btn btn-secondary btn-sm" : "btn btn-primary btn-sm",
              },
              m.repoLink
            )
          : h("span", { class: "muted-note" }, m.repoSoon)
      )
    )
  );
}

function render(): void {
  const m = MESSAGES[locale];
  document.title = m.docTitle;
  document.documentElement.lang = locale;
  clear(mountEl);

  const enBtn = h(
    "button",
    { type: "button", class: "lang-btn", "aria-pressed": locale === "en" ? "true" : "false" },
    "EN"
  );
  const ruBtn = h(
    "button",
    { type: "button", class: "lang-btn", "aria-pressed": locale === "ru" ? "true" : "false" },
    "RU"
  );
  enBtn.addEventListener("click", () => setLocale("en"));
  ruBtn.addEventListener("click", () => setLocale("ru"));

  const themeIcon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  themeIcon.setAttribute("width", "17");
  themeIcon.setAttribute("height", "17");
  themeIcon.setAttribute("viewBox", "0 0 24 24");
  themeIcon.setAttribute("fill", "none");
  themeIcon.setAttribute("stroke", "currentColor");
  themeIcon.setAttribute("stroke-width", "1.7");
  themeIcon.setAttribute("stroke-linecap", "round");
  themeIcon.setAttribute("stroke-linejoin", "round");
  themeIcon.setAttribute("aria-hidden", "true");
  if (theme === "dark") {
    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("cx", "12");
    circle.setAttribute("cy", "12");
    circle.setAttribute("r", "4");
    const rays = document.createElementNS("http://www.w3.org/2000/svg", "path");
    rays.setAttribute(
      "d",
      "M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
    );
    themeIcon.append(circle, rays);
  } else {
    const moon = document.createElementNS("http://www.w3.org/2000/svg", "path");
    moon.setAttribute("d", "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z");
    themeIcon.append(moon);
  }

  const themeBtn = h(
    "button",
    {
      type: "button",
      class: "icon-btn",
      "aria-label": theme === "dark" ? m.themeToLight : m.themeToDark,
    },
    themeIcon
  );
  themeBtn.addEventListener("click", toggleTheme);

  const brandMark = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  brandMark.setAttribute("viewBox", "0 0 5 5");
  brandMark.setAttribute("width", "16");
  brandMark.setAttribute("height", "16");
  brandMark.setAttribute("aria-hidden", "true");
  brandMark.setAttribute("shape-rendering", "crispEdges");
  brandMark.setAttribute("class", "brand-mark");
  for (const [x, y, hRect] of [
    ["0", "0", "2"],
    ["4", "0", "2"],
    ["1", "2", "2"],
    ["3", "2", "2"],
    ["2", "4", "1"],
  ] as const) {
    const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    rect.setAttribute("x", x);
    rect.setAttribute("y", y);
    rect.setAttribute("width", "1");
    rect.setAttribute("height", hRect);
    rect.setAttribute("fill", "currentColor");
    brandMark.appendChild(rect);
  }

  const brandLink = h(
    "a",
    { href: "#top", class: "brand" },
    brandMark,
    h("span", {}, SITE.handle)
  );
  brandLink.addEventListener("click", (event) => {
    event.preventDefault();
    go("home");
  });

  const makeNavLink = (label: string, target: PageRoute, sectionId?: string): HTMLElement => {
    const href = target === "catalog" ? "#/catalog" : `#${sectionId ?? "top"}`;
    const isActive = route === "catalog" && target === "catalog";
    const link = h(
      "a",
      {
        href,
        class: "nav-link",
        style: isActive ? "background: var(--surface); color: var(--ink);" : undefined,
      },
      label
    );
    link.addEventListener("click", (event) => {
      event.preventDefault();
      go(target, sectionId);
    });
    return link;
  };

  const header = h(
    "header",
    { class: "site-header" },
    h(
      "div",
      { class: "container header-inner" },
      brandLink,
      h(
        "nav",
        { class: "nav-links", "aria-label": "Main" },
        makeNavLink(m.navWork, "home", "work"),
        makeNavLink(m.navCatalog, "catalog"),
        makeNavLink(m.navServices, "home", "services"),
        makeNavLink(m.navStack, "home", "stack"),
        makeNavLink(m.navContact, "home", "contact")
      ),
      h("div", { class: "header-controls" }, h("div", { class: "lang-toggle" }, enBtn, ruBtn), themeBtn)
    )
  );

  const footer = h(
    "footer",
    { class: "site-footer" },
    h(
      "div",
      { class: "container footer-inner" },
      h("span", {}, m.footerLicense),
      h("span", { class: "mono" }, m.footerNote)
    )
  );

  if (route === "catalog") {
    const backBtn = h("button", { type: "button", class: "btn btn-sm" }, `← ${m.backHome}`);
    backBtn.addEventListener("click", () => go("home"));

    const catalogMain = h(
      "main",
      { id: "main", class: "container" },
      h(
        "section",
        { style: "padding: 44px 0 18px; display: flex; flex-direction: column; gap: 14px; align-items: flex-start;" },
        backBtn,
        h("h1", { class: "hero-title", style: "font-size: clamp(2rem, 4vw, 3rem);" }, m.catalogTitle),
        h("p", { class: "hero-lead" }, m.catalogSubtitle)
      ),
      h(
        "section",
        { class: "section", style: "padding-top: 28px;" },
        h(
          "div",
          { class: "catalog-grid" },
          ...PROJECTS.map((project, idx) => renderProjectCard(project, idx, true))
        )
      ),
      h(
        "section",
        { class: "section" },
        h("div", { class: "section-head" }, h("h2", { class: "section-title" }, m.catalogPlannedTitle)),
        h(
          "div",
          { class: "planned-grid" },
          ...m.catalogPlannedItems.map((item) =>
            h(
              "article",
              { class: "service-card" },
              h("span", { class: "mono muted-note" }, item.kind),
              h("h3", {}, item.title),
              h("p", {}, item.text)
            )
          )
        )
      )
    );

    mountEl.append(
      h("a", { href: "#main", class: "skip-link" }, m.skipToContent),
      header,
      catalogMain,
      footer,
      gallery.element
    );
    return;
  }

  const siteAge = formatSiteAge(SITE.createdAtIso, new Date(), locale);

  const hero = h(
    "section",
    { id: "top", class: "hero" },
    h("h1", { class: "hero-title" }, m.heroTitle),
    h("p", { class: "hero-lead" }, m.heroLead),
    h(
      "div",
      { class: "hero-actions" },
      h(
        "a",
        {
          href: SITE.telegramUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          class: "btn btn-primary",
        },
        m.heroPrimaryCta
      ),
      h("a", { href: "#work", class: "btn" }, m.heroSecondaryCta)
    ),
    h(
      "p",
      { class: "site-age-line" },
      h("span", { class: "site-age-text" }, `${m.heroSiteAgePrefix} ${siteAge}`),
      h("span", { "aria-hidden": "true" }, "·"),
      h(
        "a",
        { href: SITE.telegramUrl, target: "_blank", rel: "noopener noreferrer" },
        m.heroSiteAgeLink
      )
    )
  );

  const catalogBtn = h("button", { type: "button", class: "btn" }, `${m.openCatalogBtn} →`);
  catalogBtn.addEventListener("click", () => go("catalog"));

  const workSection = h(
    "section",
    { id: "work", class: "section" },
    h(
      "div",
      { class: "section-head" },
      h("h2", { class: "section-title" }, m.workTitle),
      h("p", { class: "section-sub" }, m.workSubtitle)
    ),
    h("div", { class: "projects-stack" }, ...PROJECTS.map((p, i) => renderProjectCard(p, i, false))),
    h("div", { style: "margin-top: 20px;" }, catalogBtn)
  );

  const servicesSection = h(
    "section",
    { id: "services", class: "section" },
    h(
      "div",
      { class: "section-head" },
      h("h2", { class: "section-title" }, m.servicesTitle),
      h("p", { class: "section-sub" }, m.servicesSubtitle)
    ),
    h(
      "div",
      { class: "services-grid" },
      ...m.services.map((svc) =>
        h("article", { class: "service-card" }, h("h3", {}, svc.title), h("p", {}, svc.text))
      )
    )
  );

  const stackSection = h(
    "section",
    { id: "stack", class: "section" },
    h("div", { class: "section-head" }, h("h2", { class: "section-title" }, m.stackTitle)),
    h(
      "div",
      { class: "stack-grid" },
      ...m.stackGroups.map((grp) =>
        h(
          "div",
          { class: "stack-card" },
          h("span", { class: "stack-label" }, grp.label),
          h("div", { class: "tag-row" }, ...grp.items.map((item) => h("span", { class: "tag" }, item)))
        )
      )
    )
  );

  const contactSection = h(
    "section",
    { id: "contact", class: "section" },
    h(
      "div",
      { class: "contact-panel" },
      h(
        "div",
        { style: "display: flex; flex-direction: column; gap: 12px;" },
        h("h2", { class: "section-title" }, m.contactTitle),
        h("p", { class: "section-sub" }, m.contactText)
      ),
      h(
        "div",
        { class: "contact-links" },
        h(
          "a",
          { href: SITE.telegramUrl, target: "_blank", rel: "noopener noreferrer", class: "contact-row" },
          h("span", {}, m.contactTelegram),
          h("span", {}, "t.me/vrosk")
        ),
        h(
          "a",
          { href: SITE.githubUrl, target: "_blank", rel: "noopener noreferrer", class: "contact-row" },
          h("span", {}, m.contactGithub),
          h("span", {}, "github.com/vrosk-z")
        ),
        h(
          "a",
          { href: SITE.lolzUrl, target: "_blank", rel: "noopener noreferrer", class: "contact-row" },
          h("span", {}, m.contactLolz),
          h("span", {}, "lolz.team/members/11150239")
        )
      )
    )
  );

  mountEl.append(
    h("a", { href: "#main", class: "skip-link" }, m.skipToContent),
    header,
    h("main", { id: "main", class: "container" }, hero, workSection, servicesSection, stackSection, contactSection),
    footer,
    gallery.element
  );
}

window.addEventListener("hashchange", () => {
  const next: PageRoute = window.location.hash === "#/catalog" ? "catalog" : "home";
  if (next !== route) {
    route = next;
    render();
  }
});

function preloadAllProjectMedia(): void {
  const seen = new Set<string>();
  const run = () => {
    for (const project of PROJECTS) {
      for (const loc of ["en", "ru"] as const) {
        for (const mode of ["dark", "light"] as const) {
          const url = project.media[loc][mode].src;
          if (seen.has(url)) continue;
          seen.add(url);
          const img = new Image();
          img.decoding = "async";
          img.src = url;
        }
      }
    }
  };
  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(run, { timeout: 1500 });
  } else {
    window.setTimeout(run, 300);
  }
}

applyTheme();
render();
window.requestAnimationFrame(() => {
  document.body.classList.add("theme-ready");
});
preloadAllProjectMedia();
