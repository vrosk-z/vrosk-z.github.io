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
import { clear, h } from "./lib/dom";

type PageRoute = "home" | "catalog";
type Patch = () => void;

const appEl = document.getElementById("app");
if (!appEl) {
  throw new Error("Missing #app mount element");
}
const mountEl: HTMLElement = appEl;

function getRouteFromPath(pathname: string): PageRoute {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  return normalized === "/catalog" ? "catalog" : "home";
}

let locale: Locale = detectLocale();
let theme: ThemeMode = detectTheme();
let route: PageRoute = getRouteFromPath(window.location.pathname);
let patches: Patch[] = [];
const preloaded = new Map<string, HTMLImageElement>();

const gallery = createGallery(
  () => locale,
  () => MESSAGES[locale]
);

function bind(patch: Patch): void {
  patch();
  patches.push(patch);
}

function bindText<T extends HTMLElement>(el: T, getText: () => string): T {
  bind(() => {
    el.textContent = getText();
  });
  return el;
}

function bindAttr<T extends Element>(el: T, name: string, getValue: () => string): T {
  bind(() => {
    el.setAttribute(name, getValue());
  });
  return el;
}

function applyPatches(): void {
  document.title = MESSAGES[locale].docTitle;
  document.documentElement.lang = locale;
  document.documentElement.dataset.theme = theme;
  for (const patch of patches) {
    patch();
  }
}

function setLocale(next: Locale): void {
  if (locale === next) return;
  locale = next;
  saveLocale(next);
  applyPatches();
}

function toggleTheme(): void {
  theme = theme === "dark" ? "light" : "dark";
  saveTheme(theme);
  applyPatches();
}

try {
  const themeMedia = window.matchMedia("(prefers-color-scheme: light)");
  themeMedia.addEventListener("change", (event) => {
    if (getSavedTheme() !== null) return;
    theme = event.matches ? "light" : "dark";
    applyPatches();
  });
} catch {
  // Ignore matchMedia errors.
}

function go(nextRoute: PageRoute, sectionId?: string): void {
  const changed = route !== nextRoute;
  route = nextRoute;

  if (nextRoute === "catalog") {
    if (window.location.pathname !== "/catalog/" || window.location.hash !== "") {
      window.history.pushState(null, "", "/catalog/");
    }
    if (changed) render();
    window.scrollTo({ top: 0, behavior: "auto" });
    return;
  }

  if (window.location.pathname !== "/" || window.location.hash !== "") {
    window.history.pushState(null, "", "/");
  }
  if (changed) render();
  if (sectionId) {
    const target = document.getElementById(sectionId);
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.scrollTo({ top: 0, behavior: "auto" });
  }
}

function renderThemeIcon(svg: SVGSVGElement, mode: ThemeMode): void {
  while (svg.firstChild) {
    svg.removeChild(svg.firstChild);
  }
  if (mode === "dark") {
    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("cx", "12");
    circle.setAttribute("cy", "12");
    circle.setAttribute("r", "4");
    const rays = document.createElementNS("http://www.w3.org/2000/svg", "path");
    rays.setAttribute(
      "d",
      "M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
    );
    svg.append(circle, rays);
  } else {
    const moon = document.createElementNS("http://www.w3.org/2000/svg", "path");
    moon.setAttribute("d", "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z");
    svg.append(moon);
  }
}

function renderProjectCard(project: ProjectEntry, idx: number, compact: boolean): HTMLElement {
  const initialImg = getActiveImage(project, locale, theme);

  const coverImg = h("img", {
    src: initialImg.src,
    width: initialImg.width,
    height: initialImg.height,
    alt: initialImg.alt[locale],
    loading: "eager",
    fetchpriority: idx === 0 && !compact ? "high" : undefined,
    decoding: "sync",
  });

  bind(() => {
    const next = getActiveImage(project, locale, theme);
    if (coverImg.getAttribute("src") !== next.src) {
      coverImg.src = next.src;
    }
    coverImg.alt = next.alt[locale];
  });

  const mediaBtn = bindAttr(
    h("button", { type: "button", class: "project-media-btn" }, coverImg),
    "aria-label",
    () => `${MESSAGES[locale].openGallery}: ${project.title[locale]}`
  );
  mediaBtn.addEventListener("click", () =>
    gallery.open(getAllProjectImages(project, locale, theme), 0)
  );

  const kindMeta = bindText(h("span", {}), () => `${project.kind[locale]} · ${project.license}`);
  const titleEl = bindText(h("h3", { class: "project-title" }), () => project.title[locale]);
  const summaryEl = bindText(h("p", { class: "project-summary" }), () => project.summary[locale]);

  const liveLink = project.liveUrl
    ? bindText(
        h("a", {
          href: project.liveUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          class: "btn btn-primary btn-sm",
        }),
        () => MESSAGES[locale].liveDemoLink
      )
    : null;

  const repoEl = project.repoUrl
    ? bindText(
        h("a", {
          href: project.repoUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          class: "btn btn-secondary btn-sm",
        }),
        () => MESSAGES[locale].repoLink
      )
    : bindText(h("span", { class: "muted-note" }), () => MESSAGES[locale].repoSoon);

  return h(
    "article",
    { class: compact ? "catalog-card" : "project-card" },
    mediaBtn,
    h(
      "div",
      { class: "project-body" },
      h("div", { class: "project-meta" }, h("span", { class: "project-index" }, project.index), kindMeta),
      titleEl,
      summaryEl,
      h("div", { class: "tag-row" }, ...project.stack.map((tech) => h("span", { class: "tag" }, tech))),
      h("div", { class: "project-actions" }, liveLink, repoEl)
    )
  );
}

function render(): void {
  patches = [];
  clear(mountEl);

  const enBtn = bindAttr(
    h("button", { type: "button", class: "lang-btn" }, "EN"),
    "aria-pressed",
    () => (locale === "en" ? "true" : "false")
  );
  const ruBtn = bindAttr(
    h("button", { type: "button", class: "lang-btn" }, "RU"),
    "aria-pressed",
    () => (locale === "ru" ? "true" : "false")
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
  let lastIconMode: ThemeMode | null = null;
  bind(() => {
    if (lastIconMode !== theme) {
      renderThemeIcon(themeIcon, theme);
      lastIconMode = theme;
    }
  });

  const themeBtn = bindAttr(
    h("button", { type: "button", class: "icon-btn" }, themeIcon),
    "aria-label",
    () => (theme === "dark" ? MESSAGES[locale].themeToLight : MESSAGES[locale].themeToDark)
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
    { href: "/", class: "brand" },
    brandMark,
    h("span", {}, SITE.handle)
  );
  brandLink.addEventListener("click", (event) => {
    event.preventDefault();
    go("home");
  });

  const makeNavLink = (getLabel: () => string, target: PageRoute, sectionId?: string): HTMLElement => {
    const href = target === "catalog" ? "/catalog/" : sectionId ? `/#${sectionId}` : "/";
    const isActive = route === "catalog" && target === "catalog";
    const link = bindText(
      h("a", {
        href,
        class: "nav-link",
        style: isActive ? "background: var(--surface); color: var(--ink);" : undefined,
      }),
      getLabel
    );
    link.addEventListener("click", (event) => {
      event.preventDefault();
      go(target, sectionId);
    });
    return link;
  };

  const skipLink = bindText(h("a", { href: "#main", class: "skip-link" }), () => MESSAGES[locale].skipToContent);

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
        makeNavLink(() => MESSAGES[locale].navWork, "home", "work"),
        makeNavLink(() => MESSAGES[locale].navCatalog, "catalog"),
        makeNavLink(() => MESSAGES[locale].navStack, "home", "stack"),
        makeNavLink(() => MESSAGES[locale].navServices, "home", "services"),
        makeNavLink(() => MESSAGES[locale].navContact, "home", "contact")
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
      bindText(h("span", {}), () => MESSAGES[locale].footerLicense),
      bindText(h("span", { class: "mono" }), () => MESSAGES[locale].footerNote)
    )
  );

  if (route === "catalog") {
    const backBtn = bindText(h("button", { type: "button", class: "btn btn-sm" }), () => `← ${MESSAGES[locale].backHome}`);
    backBtn.addEventListener("click", () => go("home"));

    const catalogMain = h(
      "main",
      { id: "main", class: "container" },
      h(
        "section",
        { style: "padding: 44px 0 18px; display: flex; flex-direction: column; gap: 14px; align-items: flex-start;" },
        backBtn,
        bindText(h("h1", { class: "hero-title", style: "font-size: clamp(2rem, 4vw, 3rem);" }), () => MESSAGES[locale].catalogTitle)
      ),
      h(
        "section",
        { class: "section", style: "padding-top: 28px;" },
        h(
          "div",
          { class: "catalog-grid" },
          ...PROJECTS.map((project, idx) => renderProjectCard(project, idx, true))
        )
      )
    );

    mountEl.append(skipLink, header, catalogMain, footer, gallery.element);
    applyPatches();
    return;
  }

  const hero = h(
    "section",
    { id: "top", class: "hero" },
    bindText(h("h1", { class: "hero-title" }), () => MESSAGES[locale].heroTitle),
    bindText(h("p", { class: "hero-lead" }), () => MESSAGES[locale].heroLead),
    h(
      "div",
      { class: "hero-actions" },
      bindText(
        h("a", {
          href: SITE.telegramUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          class: "btn btn-primary",
        }),
        () => MESSAGES[locale].heroPrimaryCta
      ),
      (() => {
        const workBtn = bindText(h("a", { href: "/#work", class: "btn" }), () => MESSAGES[locale].heroSecondaryCta);
        workBtn.addEventListener("click", (event) => {
          event.preventDefault();
          go("home", "work");
        });
        return workBtn;
      })()
    )
  );

  const catalogBtn = bindText(h("button", { type: "button", class: "btn" }), () => `${MESSAGES[locale].openCatalogBtn} →`);
  catalogBtn.addEventListener("click", () => go("catalog"));

  const workSection = h(
    "section",
    { id: "work", class: "section" },
    h("div", { class: "section-head" }, bindText(h("h2", { class: "section-title" }), () => MESSAGES[locale].workTitle)),
    h("div", { class: "projects-stack" }, ...PROJECTS.map((p, i) => renderProjectCard(p, i, false))),
    h("div", { style: "margin-top: 20px;" }, catalogBtn)
  );

  const stackCards = MESSAGES.en.stackGroups.map((_, idx) => {
    const labelEl = bindText(h("span", { class: "stack-label" }), () => MESSAGES[locale].stackGroups[idx]?.label ?? "");
    const tagRow = h(
      "div",
      { class: "tag-row" },
      ...(MESSAGES[locale].stackGroups[idx]?.items.map((item) => h("span", { class: "tag" }, item)) ?? [])
    );
    return h("div", { class: "stack-card" }, labelEl, tagRow);
  });

  const stackSection = h(
    "section",
    { id: "stack", class: "section" },
    h("div", { class: "section-head" }, bindText(h("h2", { class: "section-title" }), () => MESSAGES[locale].stackTitle)),
    h("div", { class: "stack-grid" }, ...stackCards)
  );

  const serviceCards = MESSAGES.en.services.map((_, idx) =>
    h(
      "article",
      { class: "service-card" },
      bindText(h("h3", {}), () => MESSAGES[locale].services[idx]?.title ?? ""),
      bindText(h("p", {}), () => MESSAGES[locale].services[idx]?.text ?? "")
    )
  );

  const servicesSection = h(
    "section",
    { id: "services", class: "section" },
    h("div", { class: "section-head" }, bindText(h("h2", { class: "section-title" }), () => MESSAGES[locale].servicesTitle)),
    h("div", { class: "services-grid" }, ...serviceCards)
  );

  const processCards = MESSAGES.en.processItems.map((_, idx) =>
    h(
      "article",
      { class: "service-card" },
      bindText(h("h3", {}), () => MESSAGES[locale].processItems[idx]?.title ?? ""),
      bindText(h("p", {}), () => MESSAGES[locale].processItems[idx]?.text ?? "")
    )
  );

  const processSection = h(
    "section",
    { id: "process", class: "section" },
    h("div", { class: "section-head" }, bindText(h("h2", { class: "section-title" }), () => MESSAGES[locale].processTitle)),
    h("div", { class: "services-grid" }, ...processCards)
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
        bindText(h("h2", { class: "section-title" }), () => MESSAGES[locale].contactTitle),
        bindText(h("p", { class: "section-sub" }), () => MESSAGES[locale].contactText)
      ),
      h(
        "div",
        { class: "contact-links" },
        h(
          "a",
          { href: SITE.telegramUrl, target: "_blank", rel: "noopener noreferrer", class: "contact-row" },
          bindText(h("span", {}), () => MESSAGES[locale].contactTelegram),
          h("span", {}, "t.me/vrosk")
        ),
        h(
          "a",
          { href: SITE.githubUrl, target: "_blank", rel: "noopener noreferrer", class: "contact-row" },
          bindText(h("span", {}), () => MESSAGES[locale].contactGithub),
          h("span", {}, "github.com/vrosk-z")
        ),
        h(
          "a",
          { href: SITE.lolzUrl, target: "_blank", rel: "noopener noreferrer", class: "contact-row" },
          bindText(h("span", {}), () => MESSAGES[locale].contactLolz),
          h("span", {}, "lolz.team/members/11150239")
        )
      )
    )
  );

  mountEl.append(
    skipLink,
    header,
    h(
      "main",
      { id: "main", class: "container" },
      hero,
      workSection,
      stackSection,
      servicesSection,
      processSection,
      contactSection
    ),
    footer,
    gallery.element
  );
  applyPatches();
}

window.addEventListener("popstate", () => {
  const next = getRouteFromPath(window.location.pathname);
  if (next !== route) {
    route = next;
    render();
    window.scrollTo({ top: 0, behavior: "auto" });
  }
});

function preloadAllProjectMedia(): void {
  const run = () => {
    for (const project of PROJECTS) {
      for (const loc of ["en", "ru"] as const) {
        for (const mode of ["dark", "light"] as const) {
          const urls = [
            project.media[loc][mode].src,
            ...(project.extraSlides?.[mode].map((slide) => slide.src) ?? []),
          ];
          for (const url of urls) {
            if (preloaded.has(url)) continue;
            const img = new Image();
            img.decoding = "async";
            img.src = url;
            preloaded.set(url, img);
            void img.decode().catch(() => {});
          }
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

document.documentElement.dataset.theme = theme;
render();
window.requestAnimationFrame(() => {
  document.body.classList.add("theme-ready");
});
preloadAllProjectMedia();
