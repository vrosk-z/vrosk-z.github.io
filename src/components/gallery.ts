import type { Locale, ProjectImage } from "../config/site";
import type { Messages } from "../i18n/messages";
import { clear, h } from "../lib/dom";

export interface GalleryController {
  readonly element: HTMLElement;
  readonly open: (images: readonly ProjectImage[], startIndex: number) => void;
  readonly close: () => void;
}

interface Point {
  readonly x: number;
  readonly y: number;
}

interface PinchState {
  readonly dist: number;
  readonly midX: number;
  readonly midY: number;
  readonly scale: number;
  readonly tx: number;
  readonly ty: number;
}

const MIN_SCALE = 1;
const MAX_SCALE = 4;
const ZOOM_STEP = 0.5;
const SWIPE_THRESHOLD = 56;
const DRAG_CLICK_THRESHOLD = 6;
const SLIDE_EASE = "transform 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease";

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function pointDistance(a: Point, b: Point): number {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

export function createGallery(getLocale: () => Locale, getMessages: () => Messages): GalleryController {
  let images: readonly ProjectImage[] = [];
  let index = 0;
  let lastFocused: HTMLElement | null = null;

  let scale = 1;
  let tx = 0;
  let ty = 0;

  let activeImg: HTMLImageElement | null = null;
  const pointers = new Map<number, Point>();
  let dragPointerId: number | null = null;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragStartTx = 0;
  let dragStartTy = 0;
  let dragMoved = false;
  let pinchState: PinchState | null = null;
  let lastTapTime = 0;
  let backdropDown = false;

  const counter = h("span", { class: "viewer-counter mono" });
  const zoomOutBtn = h("button", { type: "button", class: "viewer-btn" }, "−");
  const zoomInBtn = h("button", { type: "button", class: "viewer-btn" }, "+");
  const toolbar = h(
    "div",
    { class: "viewer-toolbar" },
    counter,
    h("div", { class: "viewer-zoom" }, zoomOutBtn, zoomInBtn)
  );
  const stage = h("div", { class: "viewer-stage" });
  const root = h(
    "div",
    { class: "viewer", hidden: true, role: "dialog", "aria-modal": "true" },
    toolbar,
    stage
  );

  const clampPan = (nextScale: number, nextTx: number, nextTy: number): Point => {
    if (!activeImg || nextScale <= 1) {
      return { x: 0, y: 0 };
    }
    const baseW = activeImg.clientWidth;
    const baseH = activeImg.clientHeight;
    const maxX = Math.max(0, (baseW * nextScale - stage.clientWidth) / 2 + baseW * 0.2);
    const maxY = Math.max(0, (baseH * nextScale - stage.clientHeight) / 2 + baseH * 0.2);
    return {
      x: clamp(nextTx, -maxX, maxX),
      y: clamp(nextTy, -maxY, maxY),
    };
  };

  const applyTransform = (animate: boolean): void => {
    if (!activeImg) {
      return;
    }
    activeImg.style.transition = animate ? SLIDE_EASE : "none";
    activeImg.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`;
    activeImg.style.opacity = "1";
    activeImg.classList.toggle("is-zoomed", scale > 1);
    zoomOutBtn.disabled = scale <= MIN_SCALE;
    zoomInBtn.disabled = scale >= MAX_SCALE;
    stage.classList.toggle("is-multi", scale <= 1 && images.length > 1);
  };

  const setZoom = (nextScale: number, focalClientX?: number, focalClientY?: number, animate = true): void => {
    const clampedScale = clamp(nextScale, MIN_SCALE, MAX_SCALE);
    if (clampedScale === 1) {
      scale = 1;
      tx = 0;
      ty = 0;
      applyTransform(animate);
      return;
    }

    let nextTx = tx;
    let nextTy = ty;
    if (focalClientX !== undefined && focalClientY !== undefined) {
      const rect = stage.getBoundingClientRect();
      const fx = focalClientX - (rect.left + rect.width / 2);
      const fy = focalClientY - (rect.top + rect.height / 2);
      const ratio = clampedScale / scale;
      nextTx = fx - (fx - tx) * ratio;
      nextTy = fy - (fy - ty) * ratio;
    } else {
      const ratio = clampedScale / scale;
      nextTx = tx * ratio;
      nextTy = ty * ratio;
    }

    const bounded = clampPan(clampedScale, nextTx, nextTy);
    scale = clampedScale;
    tx = bounded.x;
    ty = bounded.y;
    applyTransform(animate);
  };

  const updateToolbarLabels = (): void => {
    const msg = getMessages();
    counter.textContent = `${index + 1} / ${images.length}`;
    zoomOutBtn.setAttribute("aria-label", msg.zoomOut);
    zoomOutBtn.setAttribute("title", msg.zoomOut);
    zoomInBtn.setAttribute("aria-label", msg.zoomIn);
    zoomInBtn.setAttribute("title", msg.zoomIn);
    root.setAttribute("aria-label", msg.openGallery);
  };

  const renderSlide = (direction: -1 | 0 | 1): void => {
    const current = images[index];
    if (!current) {
      return;
    }
    const loc = getLocale();
    scale = 1;
    tx = 0;
    ty = 0;
    updateToolbarLabels();

    const img = h("img", {
      src: current.src,
      width: current.width,
      height: current.height,
      alt: current.alt[loc],
      class: "viewer-img",
      draggable: "false",
    });

    clear(stage);
    stage.append(img);
    activeImg = img;

    if (direction !== 0) {
      img.style.transition = "none";
      img.style.transform = `translate3d(${direction * 48}px, 0, 0) scale(1)`;
      img.style.opacity = "0.25";
      void img.offsetWidth;
      applyTransform(true);
    } else {
      applyTransform(false);
    }
  };

  const step = (delta: -1 | 1): void => {
    if (images.length <= 1) {
      return;
    }
    index = (index + delta + images.length) % images.length;
    renderSlide(delta);
  };

  const close = (): void => {
    if (root.hidden) {
      return;
    }
    root.hidden = true;
    document.body.style.overflow = "";
    pointers.clear();
    dragPointerId = null;
    pinchState = null;
    backdropDown = false;
    lastFocused?.focus();
    lastFocused = null;
  };

  zoomOutBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    setZoom(scale - ZOOM_STEP);
  });

  zoomInBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    setZoom(scale + ZOOM_STEP);
  });

  root.addEventListener("pointerdown", (event) => {
    event.stopPropagation();
    backdropDown =
      (event.button === 0 || event.pointerType !== "mouse") &&
      (event.target === root || event.target === stage);
  });

  root.addEventListener("pointerup", (event) => {
    event.stopPropagation();
  });

  root.addEventListener("pointercancel", (event) => {
    event.stopPropagation();
    backdropDown = false;
  });

  root.addEventListener("click", (event) => {
    event.stopPropagation();
    const shouldClose = backdropDown && (event.target === root || event.target === stage);
    backdropDown = false;
    if (shouldClose) {
      event.preventDefault();
      close();
    }
  });

  stage.addEventListener(
    "wheel",
    (event) => {
      if (root.hidden) {
        return;
      }
      event.preventDefault();
      const factor = event.deltaY < 0 ? 1.18 : 1 / 1.18;
      setZoom(scale * factor, event.clientX, event.clientY, false);
    },
    { passive: false }
  );

  stage.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 && event.pointerType === "mouse") {
      return;
    }
    if (event.target === stage) {
      dragPointerId = null;
      dragMoved = false;
      return;
    }
    stage.setPointerCapture(event.pointerId);
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      if (a && b) {
        pinchState = {
          dist: Math.max(1, pointDistance(a, b)),
          midX: (a.x + b.x) / 2,
          midY: (a.y + b.y) / 2,
          scale,
          tx,
          ty,
        };
      }
      dragPointerId = null;
      dragMoved = true;
      return;
    }

    if (pointers.size === 1) {
      dragPointerId = event.pointerId;
      dragStartX = event.clientX;
      dragStartY = event.clientY;
      dragStartTx = tx;
      dragStartTy = ty;
      dragMoved = false;
    }
  });

  stage.addEventListener("pointermove", (event) => {
    if (!pointers.has(event.pointerId) || !activeImg) {
      return;
    }
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (pointers.size === 2 && pinchState) {
      const [a, b] = [...pointers.values()];
      if (!a || !b) {
        return;
      }
      const dist = Math.max(1, pointDistance(a, b));
      const nextScale = clamp(pinchState.scale * (dist / pinchState.dist), MIN_SCALE, MAX_SCALE);
      const midX = (a.x + b.x) / 2;
      const midY = (a.y + b.y) / 2;
      const rect = stage.getBoundingClientRect();
      const fx = pinchState.midX - (rect.left + rect.width / 2);
      const fy = pinchState.midY - (rect.top + rect.height / 2);
      const ratio = nextScale / pinchState.scale;
      const panX = fx - (fx - pinchState.tx) * ratio + (midX - pinchState.midX);
      const panY = fy - (fy - pinchState.ty) * ratio + (midY - pinchState.midY);
      const bounded = clampPan(nextScale, panX, panY);
      scale = nextScale;
      tx = bounded.x;
      ty = bounded.y;
      applyTransform(false);
      return;
    }

    if (dragPointerId !== event.pointerId) {
      return;
    }

    const dx = event.clientX - dragStartX;
    const dy = event.clientY - dragStartY;
    if (Math.hypot(dx, dy) > DRAG_CLICK_THRESHOLD) {
      dragMoved = true;
    }

    if (scale > 1) {
      const bounded = clampPan(scale, dragStartTx + dx, dragStartTy + dy);
      tx = bounded.x;
      ty = bounded.y;
      applyTransform(false);
    } else if (images.length > 1 && Math.abs(dx) > Math.abs(dy)) {
      activeImg.style.transition = "none";
      activeImg.style.transform = `translate3d(${dx}px, 0, 0) scale(1)`;
    }
  });

  const handlePointerEnd = (event: PointerEvent): void => {
    const hadPointer = pointers.has(event.pointerId);
    if (!hadPointer) {
      return;
    }

    pointers.delete(event.pointerId);

    if (pinchState && pointers.size < 2) {
      pinchState = null;
      const remaining = [...pointers.entries()][0];
      if (remaining) {
        const [remId, remPt] = remaining;
        dragPointerId = remId;
        dragStartX = remPt.x;
        dragStartY = remPt.y;
        dragStartTx = tx;
        dragStartTy = ty;
        dragMoved = true;
      } else {
        dragPointerId = null;
      }
      return;
    }

    if (dragPointerId !== event.pointerId) {
      return;
    }

    const dx = event.clientX - dragStartX;
    const dy = event.clientY - dragStartY;
    const wasMoved = dragMoved;
    dragPointerId = null;
    dragMoved = false;

    if (scale <= 1 && images.length > 1 && wasMoved && Math.abs(dx) >= SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
      step(dx < 0 ? 1 : -1);
      return;
    }

    if (!wasMoved) {
      const now = Date.now();
      if (event.pointerType === "touch" && now - lastTapTime < 280) {
        lastTapTime = 0;
        setZoom(scale > 1 ? 1 : 2, event.clientX, event.clientY);
        return;
      }
      lastTapTime = now;

      if (scale <= 1 && images.length > 1 && activeImg) {
        const rect = activeImg.getBoundingClientRect();
        const isLeft = event.clientX < rect.left + rect.width / 2;
        step(isLeft ? -1 : 1);
        return;
      }
    }

    if (scale <= 1) {
      tx = 0;
      ty = 0;
    }
    applyTransform(true);
  };

  stage.addEventListener("pointerup", handlePointerEnd);
  stage.addEventListener("pointercancel", handlePointerEnd);

  stage.addEventListener("dblclick", (event) => {
    if (event.target === stage) {
      return;
    }
    setZoom(scale > 1 ? 1 : 2, event.clientX, event.clientY);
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
    } else if (event.key === "+" || event.key === "=") {
      setZoom(scale + ZOOM_STEP);
    } else if (event.key === "-") {
      setZoom(scale - ZOOM_STEP);
    } else if (event.key === "0") {
      setZoom(1);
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
      root.hidden = false;
      document.body.style.overflow = "hidden";
      renderSlide(0);
      zoomInBtn.focus();
    },
    close,
  };
}
