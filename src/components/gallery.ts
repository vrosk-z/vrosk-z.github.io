import type { Locale, ProjectImage } from "../config/site";
import type { Messages } from "../i18n/messages";
import { clear, h } from "../lib/dom";

export interface GalleryController {
  readonly element: HTMLElement;
  readonly open: (images: readonly ProjectImage[], startIndex: number) => void;
  readonly close: () => void;
}

export function createGallery(getLocale: () => Locale, getMessages: () => Messages): GalleryController {
  let images: readonly ProjectImage[] = [];
  let index = 0;
  let lastFocused: HTMLElement | null = null;
  let touchStartX: number | null = null;
  let touchStartY: number | null = null;
  let didSwipe = false;

  const stage = h("div", { class: "lightbox-stage" });
  const imgWrap = h("div", { class: "lightbox-img-wrap" });
  const caption = h("span", {});
  const counter = h("span", { class: "mono muted-note" });
  const closeBtn = h("button", { type: "button", class: "btn btn-primary btn-sm" });

  stage.append(imgWrap);

  const inner = h(
    "div",
    { class: "lightbox-inner", role: "dialog", "aria-modal": "true" },
    stage,
    h(
      "div",
      { class: "lightbox-bar" },
      h("div", { class: "lightbox-caption" }, counter, caption),
      h("div", { class: "lightbox-actions" }, closeBtn)
    )
  );

  const root = h("div", { class: "lightbox", hidden: true }, inner);

  const render = (): void => {
    const current = images[index];
    if (!current) {
      return;
    }
    const loc = getLocale();
    const msg = getMessages();
    clear(imgWrap);
    imgWrap.append(
      h("img", {
        src: current.src,
        width: current.width,
        height: current.height,
        alt: current.alt[loc],
      })
    );
    caption.textContent = current.alt[loc];
    counter.textContent = `${index + 1} / ${images.length}`;
    closeBtn.textContent = msg.closeGallery;
    stage.classList.toggle("is-multi", images.length > 1);
  };

  const step = (delta: number): void => {
    if (images.length <= 1) {
      return;
    }
    index = (index + delta + images.length) % images.length;
    render();
  };

  const close = (): void => {
    if (root.hidden) {
      return;
    }
    root.hidden = true;
    document.body.style.overflow = "";
    lastFocused?.focus();
    lastFocused = null;
  };

  stage.addEventListener(
    "touchstart",
    (event) => {
      const touch = event.changedTouches[0];
      if (!touch) {
        return;
      }
      touchStartX = touch.clientX;
      touchStartY = touch.clientY;
      didSwipe = false;
    },
    { passive: true }
  );

  stage.addEventListener(
    "touchend",
    (event) => {
      const touch = event.changedTouches[0];
      if (!touch || touchStartX === null || touchStartY === null) {
        return;
      }
      const dx = touch.clientX - touchStartX;
      const dy = touch.clientY - touchStartY;
      touchStartX = null;
      touchStartY = null;
      if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
        didSwipe = true;
        step(dx < 0 ? 1 : -1);
      }
    },
    { passive: true }
  );

  stage.addEventListener("click", (event) => {
    if (didSwipe) {
      didSwipe = false;
      return;
    }
    if (images.length <= 1) {
      return;
    }
    const rect = stage.getBoundingClientRect();
    const isLeft = event.clientX < rect.left + rect.width / 2;
    step(isLeft ? -1 : 1);
  });

  closeBtn.addEventListener("click", close);
  root.addEventListener("click", (event) => {
    if (event.target === root) {
      close();
    }
  });

  window.addEventListener("keydown", (event) => {
    if (root.hidden) {
      return;
    }
    if (event.key === "Escape") {
      close();
    } else if (event.key === "ArrowLeft") {
      step(-1);
    } else if (event.key === "ArrowRight") {
      step(1);
    }
  });

  return {
    element: root,
    open: (list, startIndex) => {
      if (list.length === 0) {
        return;
      }
      lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      images = list;
      index = Math.min(Math.max(0, startIndex), list.length - 1);
      render();
      root.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    },
    close,
  };
}
