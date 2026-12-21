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

  const imgWrap = h("div", { class: "lightbox-img-wrap" });
  const caption = h("span", {});
  const counter = h("span", { class: "mono muted-note" });
  const prevBtn = h("button", { type: "button", class: "btn btn-sm" });
  const nextBtn = h("button", { type: "button", class: "btn btn-sm" });
  const closeBtn = h("button", { type: "button", class: "btn btn-primary btn-sm" });

  const inner = h(
    "div",
    { class: "lightbox-inner", role: "dialog", "aria-modal": "true" },
    imgWrap,
    h(
      "div",
      { class: "lightbox-bar" },
      h("div", { style: "display: flex; align-items: center; gap: 12px; min-width: 0;" }, counter, caption),
      h("div", { class: "lightbox-actions" }, prevBtn, nextBtn, closeBtn)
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
    prevBtn.textContent = msg.prevImage;
    nextBtn.textContent = msg.nextImage;
    closeBtn.textContent = msg.closeGallery;
    const single = images.length <= 1;
    prevBtn.hidden = single;
    nextBtn.hidden = single;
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

  prevBtn.addEventListener("click", () => step(-1));
  nextBtn.addEventListener("click", () => step(1));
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
