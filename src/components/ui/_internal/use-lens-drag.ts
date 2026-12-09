"use client";

import {
  type PointerEvent,
  type RefObject,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  clampIndex as clamp,
  dropAmplitude,
  flickIndex,
  indexAt,
  lensTarget,
  stretch,
} from "./lens-physics";

// Shared pointer physics for one-dimensional glass selections.

export type LensDragOptions = {
  count: number;
  active: number;
  /** Return false to reject a selection and snap back to the current item. */
  onSelect: (index: number) => boolean;
  /** Called after a tap on the already-selected item. */
  onReselect?: (index: number) => void;
  itemSelector?: string;
  preserveModifiedClicks?: boolean;
  selectUnderPointer?: boolean;
};

const DRAG_START = 6; // px: сдвиг дальше — уже перетаскивание, а не нажатие
const HOLD_MS = 300; // через сколько линза начинает расти дальше, если палец держат

const tick = () => {
  // короткая вибрация на Android; iPhone вибрацию из браузера не даёт
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    navigator.vibrate(5);
  }
};

export function useLensDrag(
  barRef: RefObject<HTMLElement | null>,
  {
    count,
    active,
    onSelect,
    onReselect,
    itemSelector = "[data-liquid-item]",
    preserveModifiedClicks = false,
    selectUnderPointer = false,
  }: LensDragOptions,
) {
  // пункт под линзой, пока палец прижат; null — линза стоит на выбранном пункте
  const [pointed, setPointed] = useState<number | null>(null);
  const st = useRef({
    id: -1,
    startX: 0,
    startY: 0,
    pointerX: 0,
    x: 0,
    vx: 0,
    t: 0,
    left: 0,
    w: 1,
    dragging: false,
    justDragged: false,
    raf: 0,
    hold: 0,
    clickReset: 0,
    pointed: -1,
  });
  const shown = pointed ?? active;

  const clampIndex = (i: number) => clamp(i, count);
  const indexAtPointer = (clientX: number) => {
    const items = barRef.current?.querySelectorAll<HTMLElement>(itemSelector);
    if (!items?.length) return -1;

    let nearestIndex = -1;
    let nearestDistance = Number.POSITIVE_INFINITY;
    items.forEach((item, index) => {
      const rect = item.getBoundingClientRect();
      const distance = Math.abs(clientX - (rect.left + rect.width / 2));
      if (distance < nearestDistance) {
        nearestIndex = index;
        nearestDistance = distance;
      }
    });
    return nearestIndex;
  };

  const frame = (time: number) => {
    const s = st.current;
    const bar = barRef.current;
    if (!bar || !s.dragging) return;

    // линза центром под пальцем, за краями — с сопротивлением, у пунктов — лёгкое притяжение
    const target = lensTarget(s.pointerX - s.left, s.w, count);

    // линза «догоняет» палец за 2–3 кадра — движение жидкое, без рывков
    const x = s.x + (target - s.x) * 0.55;
    const dt = Math.max(1, time - s.t);
    s.vx += ((x - s.x) / dt - s.vx) * 0.3; // px/мс, сглаженная
    s.x = x;
    s.t = time;

    bar.style.setProperty("--nb-x", `${x.toFixed(2)}px`);
    bar.style.setProperty("--nb-st", stretch(s.vx).toFixed(3));

    const i = clampIndex(Math.round(x / s.w));
    if (i !== s.pointed) {
      s.pointed = i;
      setPointed(i);
      tick();
    }
    s.raf = requestAnimationFrame(frame);
  };

  const finish = (commit: boolean) => {
    const s = st.current;
    const bar = barRef.current;
    cancelAnimationFrame(s.raf);
    clearTimeout(s.hold);

    let target = active;
    if (s.dragging) {
      // Resolve the release target independently from the animated lens position.
      if (commit) {
        if (selectUnderPointer) {
          const pointerIndex = indexAtPointer(s.pointerX);
          target =
            pointerIndex >= 0
              ? pointerIndex
              : indexAt(s.pointerX - s.left, s.w, count);
        } else {
          const finalX = lensTarget(s.pointerX - s.left, s.w, count);
          const pointerPosition = s.pointerX - s.left;
          const pointerIndex = indexAt(pointerPosition, s.w, count);
          const fraction = (((pointerPosition % s.w) + s.w) % s.w) / s.w;
          const nearItemEdge = Math.min(fraction, 1 - fraction) < 0.2;
          target = nearItemEdge
            ? flickIndex(finalX, s.vx, s.w, count)
            : pointerIndex;
        }
      }
      s.justDragged = true;
      clearTimeout(s.clickReset);
      s.clickReset = window.setTimeout(() => {
        s.justDragged = false;
      }, 400);
    } else if (commit && s.pointed >= 0) {
      target = s.pointed;
      if (target === active) onReselect?.(target);
    }
    // пункт без своей страницы (onSelect вернул false) — линза возвращается на выбранный
    if (target !== active) {
      if (onSelect(target) === false) target = active;
      else tick();
    }

    if (bar) {
      // номер — сразу, не дожидаясь рендера: иначе линза на кадр поехала бы к прежнему пункту
      bar.style.setProperty("--nb-i", String(target));
      bar.style.removeProperty("--nb-x");
      bar.style.removeProperty("--nb-slot");
      bar.style.removeProperty("--nb-track-width");
      bar.style.removeProperty("--nb-st");
      bar.removeAttribute("data-dragging");
      bar.removeAttribute("data-pressed");
      bar.removeAttribute("data-hold");
    }
    s.dragging = false;
    s.id = -1;
    s.pointed = -1;
    setPointed(null);
  };

  const onPointerDown = (e: PointerEvent<HTMLElement>) => {
    if (
      e.button !== 0 ||
      !e.isPrimary ||
      (preserveModifiedClicks &&
        (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey))
    ) {
      return;
    }
    const s = st.current;
    const bar = barRef.current;
    const items = bar?.querySelectorAll<HTMLElement>(itemSelector);
    const first = items?.[0]?.getBoundingClientRect();
    if (!bar || !first) return;

    const second = items?.[1]?.getBoundingClientRect();
    s.left = first.left;
    s.w = Math.max(1, second ? second.left - first.left : first.width);
    const target =
      e.target instanceof Element
        ? e.target.closest<HTMLElement>(itemSelector)
        : null;
    const targetIndex = target ? Array.from(items ?? []).indexOf(target) : -1;
    if (targetIndex < 0) return;
    s.id = e.pointerId;
    s.startX = s.pointerX = e.clientX;
    s.startY = e.clientY;
    s.dragging = false;
    s.justDragged = false;
    bar.setPointerCapture(e.pointerId);
    // нажатие сразу переносит линзу под палец, выбор — когда отпустили (как в iOS)
    s.pointed = targetIndex;
    s.x = s.pointed * s.w;
    s.vx = 0;
    setPointed(s.pointed);
    bar.style.setProperty("--nb-x", `${s.x.toFixed(2)}px`);
    bar.style.setProperty("--nb-slot", `${s.w}px`);
    bar.style.setProperty("--nb-track-width", `${bar.clientWidth}px`);
    bar.setAttribute("data-pressed", "");
    s.hold = window.setTimeout(
      () => bar.setAttribute("data-hold", ""),
      HOLD_MS,
    );
  };

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    const s = st.current;
    if (e.pointerId !== s.id) return;
    s.pointerX = e.clientX;
    if (s.dragging) return;

    const dx = e.clientX - s.startX;
    const dy = e.clientY - s.startY;
    if (Math.abs(dx) > DRAG_START && Math.abs(dx) > Math.abs(dy)) {
      const bar = barRef.current;
      if (!bar) return;
      s.dragging = true;
      s.t = performance.now();
      bar.setAttribute("data-dragging", "");
      s.raf = requestAnimationFrame(frame);
    } else if (Math.abs(dy) > DRAG_START * 2) {
      finish(false); // повели вверх-вниз — это прокрутка, а не меню
    }
  };

  const onPointerUp = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerId === st.current.id) {
      st.current.pointerX = e.clientX;
      finish(true);
    }
  };

  const onPointerCancel = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerId === st.current.id) finish(false);
  };

  // клик с клавиатуры или мышью; клик сразу после перетаскивания пропускаем (false)
  const onItemClick = (index: number, eventDetail?: number) => {
    if (
      st.current.justDragged &&
      eventDetail !== undefined &&
      eventDetail > 0
    ) {
      return false;
    }
    if (index === active) {
      onReselect?.(index);
      return true;
    }
    return onSelect(index);
  };

  // «капля» по пути: при выборе нажатием линза вытягивается и пружинисто собирается обратно
  const prevShown = useRef(shown);
  useEffect(() => {
    const from = prevShown.current;
    prevShown.current = shown;
    const bar = barRef.current;
    if (!bar || from === shown || st.current.dragging) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const amp = dropAmplitude(from, shown);
    bar.animate(
      [
        { "--nb-st": "0" },
        { "--nb-st": String(amp), offset: 0.3 },
        { "--nb-st": "0" },
      ],
      { duration: 560, easing: "cubic-bezier(0.3, 0.7, 0.3, 1)" },
    );
  }, [shown, barRef]);

  useEffect(() => {
    const s = st.current;
    return () => {
      cancelAnimationFrame(s.raf);
      clearTimeout(s.hold);
      clearTimeout(s.clickReset);
    };
  }, []);

  return {
    shown,
    bind: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel },
    onItemClick,
  };
}
