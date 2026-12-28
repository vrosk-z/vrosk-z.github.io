import "./styles/main.css";

import { createGallery } from "./components/gallery";
import {
  PROJECTS,
  SITE,
  getActiveImage,
  getAllProjectImages,
  getThemeProjectImages,
  withColorThemeHash,
  type Locale,
  type ProjectEntry,
  type ThemeMode,
} from "./config/site";
import {
  MESSAGES,
  detectColorTheme,
  detectLocale,
  detectTheme,
  getSavedTheme,
  saveColorTheme,
  saveLocale,
  saveTheme,
} from "./i18n/messages";
import { DEFAULT_COLOR_THEME, parseColorThemeHash, type ColorTheme } from "./config/theme";
import { clear, h } from "./lib/dom";

type PageRoute = "home" | "catalog";
type Patch = () => void;

let activeVtId = 0;

function runViewTransition(kind: "theme" | "lang", update: () => void): void {
  if (prefersReducedMotion() || typeof document.startViewTransition !== "function") {
    update();
    return;
  }

  const root = document.documentElement;
  const vtId = ++activeVtId;
  root.dataset.vt = kind;
  root.classList.add("is-vt");
  const transition = document.startViewTransition(() => {
    update();
  });

  void transition.finished
    .catch(() => {
      // Ignore skipped view transitions triggered by rapid clicks.
    })
    .finally(() => {
      if (vtId === activeVtId) {
        root.classList.remove("is-vt");
        delete root.dataset.vt;
      }
    });
}

const appEl = document.getElementById("app");
if (!appEl) {
  throw new Error("Missing #app mount element");
}
const mountEl: HTMLElement = appEl;

function requireThemeColorMeta(): HTMLMetaElement {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (!meta) {
    throw new Error("Missing theme-color meta");
  }
  return meta;
}

const themeColorMeta = requireThemeColorMeta();

function requireFaviconLink(): HTMLLinkElement {
  const link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
  if (!link) {
    throw new Error("Missing favicon link");
  }
  return link;
}

const faviconLink = requireFaviconLink();
let lastFaviconHref = "";

function buildFaviconHref(bg: string, fg: string): string {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" shape-rendering="crispEdges">` +
    `<rect width="32" height="32" rx="6" fill="${bg}"/>` +
    `<rect x="6" y="6" width="4" height="8" fill="${fg}"/>` +
    `<rect x="22" y="6" width="4" height="8" fill="${fg}"/>` +
    `<rect x="10" y="14" width="4" height="8" fill="${fg}"/>` +
    `<rect x="18" y="14" width="4" height="8" fill="${fg}"/>` +
    `<rect x="14" y="22" width="4" height="4" fill="${fg}"/>` +
    `</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function getRouteFromPath(pathname: string): PageRoute {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  return normalized === "/catalog" ? "catalog" : "home";
}

let locale: Locale = detectLocale();
let theme: ThemeMode = detectTheme();
const initialHashColor = parseColorThemeHash(window.location.hash);
let colorTheme: ColorTheme = initialHashColor ?? detectColorTheme();
if (initialHashColor) {
  saveColorTheme(initialHashColor);
  window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
}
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
  document.documentElement.dataset.color = colorTheme;
  const styles = getComputedStyle(document.documentElement);
  const canvas = styles.getPropertyValue("--canvas").trim();
  const accent = styles.getPropertyValue("--accent").trim();
  themeColorMeta.content = canvas;
  const nextFaviconHref = buildFaviconHref(canvas, accent);
  if (nextFaviconHref !== lastFaviconHref) {
    lastFaviconHref = nextFaviconHref;
    faviconLink.href = nextFaviconHref;
  }
  for (const patch of patches) {
    patch();
  }
}

function prefersReducedMotion(): boolean {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}

function setLocale(next: Locale): void {
  if (locale === next) return;
  runViewTransition("lang", () => {
    locale = next;
    saveLocale(next);
    applyPatches();
  });
}

function toggleTheme(): void {
  runViewTransition("theme", () => {
    theme = theme === "dark" ? "light" : "dark";
    saveTheme(theme);
    applyPatches();
  });
}

function setColorTheme(next: ColorTheme): void {
  if (colorTheme === next) return;
  runViewTransition("theme", () => {
    colorTheme = next;
    saveColorTheme(next);
    applyPatches();
  });
}

function nextColorTheme(color: ColorTheme): ColorTheme {
  switch (color) {
    case "orange":
      return "blue";
    case "blue":
      return "green";
    case "green":
      return "orange";
  }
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

function renderProjectCard(project: ProjectEntry, idx: number): HTMLElement {
  const initialImg = getActiveImage(project, locale, theme, colorTheme);

  const coverImg = h("img", {
    src: initialImg.src,
    width: initialImg.width,
    height: initialImg.height,
    alt: initialImg.alt[locale],
    loading: "eager",
    fetchpriority: idx === 0 ? "high" : undefined,
    decoding: "sync",
  });

  bind(() => {
    const next = getActiveImage(project, locale, theme, colorTheme);
    if (coverImg.getAttribute("src") !== next.src) {
      coverImg.src = next.src;
    }
    coverImg.alt = next.alt[locale];
  });

  const openProjectGallery = (): void => {
    gallery.open(getThemeProjectImages(project, locale, theme, colorTheme), 0);
  };

  const mediaBtn = bindAttr(
    h("button", { type: "button", class: "project-media-btn" }, coverImg),
    "aria-label",
    () => `${MESSAGES[locale].openGallery}: ${project.title[locale]}`
  );
  mediaBtn.addEventListener("click", openProjectGallery);

  const titleEl = h(
    "h3",
    { class: "project-title" },
    h("span", { class: "project-index" }, project.index),
    bindText(h("span", {}), () => project.title[locale]),
    h("span", { class: "project-license" }, `, ${project.license}`)
  );
  const summaryEl = bindText(h("p", { class: "project-summary" }), () => project.summary[locale]);

  const liveUrl = project.liveUrl;
  const secondaryAction = liveUrl
    ? bindAttr(
        bindText(
          h("a", {
            target: "_blank",
            rel: "noopener noreferrer",
            class: "btn btn-ghost btn-sm",
          }),
          () => MESSAGES[locale].liveDemoLink
        ),
        "href",
        () => withColorThemeHash(liveUrl, colorTheme)
      )
    : (() => {
        const shotsBtn = bindText(
          h("button", { type: "button", class: "btn btn-ghost btn-sm" }),
          () => MESSAGES[locale].screenshotsLink
        );
        shotsBtn.addEventListener("click", openProjectGallery);
        return shotsBtn;
      })();

  const repoEl = project.repoUrl
    ? bindText(
        h("a", {
          href: project.repoUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          class: "btn btn-primary btn-sm",
        }),
        () => MESSAGES[locale].repoLink
      )
    : bindText(h("span", { class: "muted-note" }), () => MESSAGES[locale].repoSoon);

  return h(
    "article",
    { class: "project-card" },
    mediaBtn,
    h(
      "div",
      { class: "project-body" },
      h(
        "div",
        { class: "project-copy" },
        titleEl,
        summaryEl
      ),
      h(
        "div",
        { class: "project-foot" },
        h("div", { class: "tag-row" }, ...project.stack.map((tech) => h("span", { class: "tag" }, tech))),
        h("div", { class: "project-actions" }, repoEl, secondaryAction)
      )
    )
  );
}

function render(): void {
  patches = [];
  clear(mountEl);

  const nextLocale = (): Locale => (locale === "en" ? "ru" : "en");
  const nextLocaleLabel = (): string =>
    nextLocale() === "ru" ? MESSAGES[locale].langRu : MESSAGES[locale].langEn;
  const langCode = bindText(h("span", { class: "lang-code" }), () => locale.toUpperCase());
  const langBtn = bindAttr(
    h("button", { type: "button", class: "color-swatch lang-toggle" }, langCode),
    "aria-label",
    () => `${MESSAGES[locale].langSwitch}: ${nextLocaleLabel()}`
  );
  bindAttr(langBtn, "title", nextLocaleLabel);
  langBtn.addEventListener("click", () => setLocale(nextLocale()));

  const themeActionLabel = (): string => (theme === "dark" ? MESSAGES[locale].themeToLight : MESSAGES[locale].themeToDark);
  const themeBtn = bindAttr(
    h(
      "button",
      { type: "button", class: "color-swatch theme-toggle" },
      h("span", { class: "color-dot theme-dot", "aria-hidden": "true" })
    ),
    "aria-label",
    themeActionLabel
  );
  bindAttr(themeBtn, "title", themeActionLabel);
  themeBtn.addEventListener("click", toggleTheme);

  const colorLabel = (id: ColorTheme): string => {
    switch (id) {
      case "orange":
        return MESSAGES[locale].colorOrange;
      case "blue":
        return MESSAGES[locale].colorBlue;
      case "green":
        return MESSAGES[locale].colorGreen;
    }
  };

  const colorCycle = bindAttr(
    h(
      "button",
      { type: "button", class: "color-swatch color-cycle" },
      h("span", { class: "color-dot", "aria-hidden": "true" })
    ),
    "data-color",
    () => colorTheme
  );
  const nextColorLabel = (): string => colorLabel(nextColorTheme(colorTheme));
  bindAttr(colorCycle, "aria-label", () => `${MESSAGES[locale].colorTheme}: ${nextColorLabel()}`);
  bindAttr(colorCycle, "title", nextColorLabel);
  colorCycle.addEventListener("click", () => setColorTheme(nextColorTheme(colorTheme)));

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

  const makeNavLink = (getLabel: () => string, sectionId: string): HTMLElement => {
    const link = bindText(h("button", { type: "button", class: "nav-link" }), getLabel);
    link.addEventListener("click", () => go("home", sectionId));
    return link;
  };

  const skipLink = bindText(h("button", { type: "button", class: "skip-link" }), () => MESSAGES[locale].skipToContent);
  skipLink.addEventListener("click", () => {
    const main = document.getElementById("main");
    if (!main) return;
    main.focus();
    main.scrollIntoView({ block: "start" });
  });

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
        makeNavLink(() => MESSAGES[locale].navWork, "work"),
        makeNavLink(() => MESSAGES[locale].navStack, "stack"),
        makeNavLink(() => MESSAGES[locale].navServices, "services"),
        makeNavLink(() => MESSAGES[locale].navContact, "contact")
      ),
      h(
        "div",
        { class: "header-controls" },
        langBtn,
        colorCycle,
        themeBtn
      )
    )
  );

  const footer = h(
    "footer",
    { class: "site-footer" },
    h(
      "div",
      { class: "container footer-inner" },
      bindText(h("span", {}), () => MESSAGES[locale].footerLicense),
      bindText(
        h("a", {
          href: SITE.repoUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          class: "mono",
        }),
        () => MESSAGES[locale].footerNote
      )
    )
  );

  if (route === "catalog") {
    const backBtn = bindText(h("button", { type: "button", class: "btn btn-sm" }), () => `← ${MESSAGES[locale].backHome}`);
    backBtn.addEventListener("click", () => go("home"));

    const catalogMain = h(
      "main",
      { id: "main", class: "container", tabindex: "-1" },
      h(
        "section",
        { class: "catalog-head" },
        backBtn,
        bindText(h("h1", { class: "hero-title catalog-title" }), () => MESSAGES[locale].catalogTitle)
      ),
      h(
        "section",
        { class: "catalog-grid-section" },
        h(
          "div",
          { class: "projects-grid" },
          ...PROJECTS.map((project, idx) => renderProjectCard(project, idx))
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
        const workBtn = bindText(h("button", { type: "button", class: "btn btn-ghost" }), () => MESSAGES[locale].heroSecondaryCta);
        workBtn.addEventListener("click", () => go("home", "work"));
        return workBtn;
      })()
    )
  );

  // Catalog CTA stays commented out until there are more projects than the home grid shows.
  // const catalogBtn = bindText(h("button", { type: "button", class: "btn" }), () => `${MESSAGES[locale].openCatalogBtn} →`);
  // catalogBtn.addEventListener("click", () => go("catalog"));

  const workSection = h(
    "section",
    { id: "work", class: "section" },
    h("div", { class: "section-head" }, bindText(h("h2", { class: "section-title" }), () => MESSAGES[locale].workTitle)),
    h("div", { class: "projects-grid" }, ...PROJECTS.map((p, i) => renderProjectCard(p, i))),
    // h("div", { class: "work-more" }, catalogBtn)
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
        { class: "contact-copy" },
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
      { id: "main", class: "container", tabindex: "-1" },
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

window.addEventListener("hashchange", () => {
  const hashColor = parseColorThemeHash(window.location.hash);
  if (!hashColor) return;
  saveColorTheme(hashColor);
  window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
  if (colorTheme !== hashColor) {
    colorTheme = hashColor;
    applyPatches();
  }
});

function preloadAllProjectMedia(): void {
  const run = () => {
    for (const project of PROJECTS) {
      for (const image of getAllProjectImages(project, "en", "dark", DEFAULT_COLOR_THEME)) {
        if (preloaded.has(image.src)) continue;
        const img = new Image();
        img.decoding = "async";
        img.src = image.src;
        preloaded.set(image.src, img);
        void img.decode().catch(() => {});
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
document.documentElement.dataset.color = colorTheme;
render();
window.requestAnimationFrame(() => {
  document.body.classList.add("theme-ready");
});
preloadAllProjectMedia();
