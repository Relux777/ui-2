"use client";

// Модальное окно на <dialog> — то же оформление RenDit SCSS, что у .sheet.
// Настоящее окно открывается через showModal(): браузер удерживает фокус,
// помещает диалог в top layer и закрывает его по Escape.
//
// position — расположение на компьютере/планшете; phone — расположение на телефоне.
// Нижний лист можно смахнуть вниз за шапку. Свайп доступен только на экранах <620px.
// backdrop: blur / dim / none; close: slide / fade / none.
// inline используется только для превью внутри родительской рамки конструктора.
// Содержимое закрывает окно через useModalClose().

import  X  from "@/assets/svg/x.svg";
import { usePathname } from "next/navigation";
import {
  type CSSProperties,
  createContext,
  type PointerEvent,
  type ReactNode,
  type Ref,
  useCallback,
  useContext,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
} from "react";

export type ModalHandle = { open: () => void; close: () => void };
export type ModalPosition = "center" | "right" | "left" | "bottom";
export type ModalBackdrop = "blur" | "dim" | "none";
export type ModalTone = "theme" | "dark" | "light";
export type ModalClose = "slide" | "fade" | "none";

type Props = {
  ref?: Ref<ModalHandle>;
  /** id окна — удобно для тестов и связи с триггером */
  id?: string;
  /** обязательный доступный заголовок диалога */
  title: string;
  /** необязательное описание под заголовком */
  subtitle?: ReactNode;
  /** позиция на компьютере и планшете */
  position?: ModalPosition;
  /** позиция на телефоне; по умолчанию bottom */
  phone?: ModalPosition;
  /** blur — затемнение с размытием; dim — фон без размытия; none — без подложки */
  backdrop?: ModalBackdrop;
  /** плотность фона в режиме dim, диапазон 0–100; по умолчанию 80 */
  dim?: number;
  /** цвет подложки в режиме dim */
  tone?: ModalTone;
  /** сила размытия в режиме blur, px; по умолчанию 8 */
  blur?: number;
  /** анимация программного закрытия: slide / fade / none */
  close?: ModalClose;
  /** классы самого окна: ширина, радиус, фон и т. п. */
  className?: string;
  /** окно внутри родительской рамки — только для превью */
  inline?: boolean;
  children: ReactNode;
};

type DragState = {
  pointerId: number;
  y: number;
  dy: number;
  height: number;
};

const SWIPE_CLOSE = 110;
const PHONE_QUERY = "(width < 620px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const NO_SWIPE =
  'button, a, input, textarea, select, label, [contenteditable="true"], [role="button"], [role="slider"], [data-no-swipe]';

function clamp(value: number, min: number, max: number, fallback: number) {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

function dimColor(dim: number, tone: ModalTone) {
  if (tone === "dark") return `rgb(0 0 0 / ${dim}%)`;
  if (tone === "light") return `rgb(255 255 255 / ${dim}%)`;
  return `color-mix(in oklab, var(--background) ${dim}%, transparent)`;
}

const ModalCloseContext = createContext<ModalHandle["close"]>(() => {});

/** Возвращает функцию закрытия Modal, внутри которого находится компонент. */
export function useModalClose() {
  return useContext(ModalCloseContext);
}

export function Modal({
  ref,
  id,
  title,
  subtitle,
  position = "center",
  phone = "bottom",
  backdrop = "blur",
  dim = 80,
  tone = "theme",
  blur = 8,
  close: closeMode = "slide",
  className = "",
  inline = false,
  children,
}: Props) {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const subtitleId = useId();

  const [inlineOpen, setInlineOpen] = useState(false);
  const downOnBackdrop = useRef(false);
  const drag = useRef<DragState | null>(null);

  // Обработчик и страховочный таймер текущей анимации свайпа.
  const exitEnd = useRef<((event: TransitionEvent) => void) | null>(null);
  const exitTimer = useRef<number | null>(null);

  const safeDim = clamp(dim, 0, 100, 80);
  const safeBlur = clamp(blur, 0, 64, 8);
  const hasSubtitle = subtitle !== undefined && subtitle !== null && subtitle !== false;

  const clearExit = useCallback(() => {
    const dialog = dialogRef.current;

    if (dialog && exitEnd.current) {
      dialog.removeEventListener("transitionend", exitEnd.current);
    }
    exitEnd.current = null;

    if (exitTimer.current !== null) {
      window.clearTimeout(exitTimer.current);
      exitTimer.current = null;
    }
  }, []);

  // Очищает временные inline-стили жеста. Вызывается при обычном закрытии,
  // отмене жеста и перед новым открытием.
  const resetMotionStyles = useCallback((target = dialogRef.current) => {
    drag.current = null;
    if (!target) return;

    target.style.removeProperty("transition");
    target.style.removeProperty("translate");
    target.style.removeProperty("opacity");
    target.style.removeProperty("--sheet-drag");
    delete target.dataset.dragging;
  }, []);

  const close = useCallback(() => {
    downOnBackdrop.current = false;

    if (inline) {
      clearExit();
      setInlineOpen(false);
      return;
    }

    const dialog = dialogRef.current;
    if (!dialog || !dialog.open || dialog.dataset.closing) return;

    clearExit();
    resetMotionStyles(dialog);
    delete dialog.dataset.swipeExit;

    if (
      closeMode === "none" ||
      window.matchMedia(REDUCED_MOTION_QUERY).matches
    ) {
      dialog.style.transition = "none";
      dialog.close();
      return;
    }

    // Оставляем dialog в верхнем слое до конца анимации: Safari иначе
    // может сразу убрать его после вызова close().
    dialog.dataset.closing = "";
    dialog.style.setProperty("--sheet-drag", "1");

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      clearExit();
      dialog.style.transition = "none";
      dialog.close();
    };

    const onEnd = (event: TransitionEvent) => {
      if (
        closeMode === "slide" &&
        event.target === dialog &&
        event.propertyName === "translate"
      ) {
        finish();
      }
    };

    if (closeMode === "slide") {
      exitEnd.current = onEnd;
      dialog.addEventListener("transitionend", onEnd);
    }

    exitTimer.current = window.setTimeout(
      finish,
      closeMode === "fade" ? 400 : 650,
    );
  }, [clearExit, closeMode, inline, resetMotionStyles]);

  useImperativeHandle(
    ref,
    () => ({
      open() {
        if (inline) {
          clearExit();
          setInlineOpen(true);
          return;
        }

        const dialog = dialogRef.current;
        if (!dialog) return;

        if (dialog.open) {
          if (!dialog.dataset.closing) return;
          clearExit();
          resetMotionStyles(dialog);
          delete dialog.dataset.closing;
          delete dialog.dataset.swipeExit;
          return;
        }

        clearExit();
        resetMotionStyles(dialog);
        delete dialog.dataset.closing;
        delete dialog.dataset.swipeExit;
        dialog.showModal();
      },
      close,
    }),
    [clearExit, close, inline, resetMotionStyles],
  );

  // Смена маршрута закрывает оставшееся открытым окно.
  // biome-ignore lint/correctness/useExhaustiveDependencies: закрываем только при смене pathname
  useEffect(() => {
    close();
  }, [pathname, close]);

  // На размонтировании не оставляем таймеры и слушатели transitionend.
  useEffect(() => {
    return () => {
      clearExit();
      resetMotionStyles();
    };
  }, [clearExit, resetMotionStyles]);

  const swipeable = phone === "bottom" && !inline;

  const cancelDrag = (event: PointerEvent<HTMLElement>) => {
    const active = drag.current;
    if (!active || active.pointerId !== event.pointerId) return;
    resetMotionStyles();
  };

  // Завершает жест после анимации. translate/opacity намеренно остаются на
  // закрытом dialog: это не даёт close="fade" или close="none" вернуть лист
  // в исходное положение между окончанием жеста и закрытием. open() всё очищает.
  const startSwipeExit = (
    property: "translate" | "opacity",
    duration: number,
    easing: string,
  ) => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) return;

    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      clearExit();
      dialog.dataset.swipeExit = "";
      dialog.style.removeProperty("transition");
      dialog.style.setProperty("--sheet-drag", "1");
      dialog.close();
    };

    const onEnd = (event: TransitionEvent) => {
      if (event.target !== dialog || event.propertyName !== property) return;
      finish();
    };

    exitEnd.current = onEnd;
    dialog.addEventListener("transitionend", onEnd);
    exitTimer.current = window.setTimeout(finish, duration + 140);

    // Во время отпускания фон мягко уходит вместе с листом.
    dialog.style.setProperty("--sheet-drag", "1");

    if (property === "translate") {
      dialog.style.transition = `translate ${duration}ms ${easing}`;
      dialog.style.translate = "0 100%";
    } else {
      dialog.style.transition = `opacity ${duration}ms ${easing}`;
      dialog.style.opacity = "0";
    }
  };

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    if (
      !swipeable ||
      !window.matchMedia(PHONE_QUERY).matches ||
      event.button !== 0 ||
      !event.isPrimary
    ) {
      return;
    }

    const target = event.target;
    if (target instanceof Element && target.closest(NO_SWIPE)) return;

    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) return;

    clearExit();
    resetMotionStyles(dialog);

    drag.current = {
      pointerId: event.pointerId,
      y: event.clientY,
      dy: 0,
      height: dialog.offsetHeight || 1,
    };

    // Во время движения не запускаем CSS transition — лист следует за пальцем.
    dialog.style.transition = "none";

    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      resetMotionStyles(dialog);
    }
  };

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const active = drag.current;
    const dialog = dialogRef.current;
    if (!active || active.pointerId !== event.pointerId || !dialog) return;

    active.dy = Math.max(0, event.clientY - active.y);
    dialog.style.translate = `0 ${active.dy}px`;
    dialog.dataset.dragging = "";
    dialog.style.setProperty(
      "--sheet-drag",
      Math.min(1, active.dy / active.height).toFixed(3),
    );
  };

  const onPointerUp = (event: PointerEvent<HTMLElement>) => {
    const active = drag.current;
    const dialog = dialogRef.current;
    if (!active || active.pointerId !== event.pointerId || !dialog) return;

    drag.current = null;
    delete dialog.dataset.dragging;

    if (active.dy > SWIPE_CLOSE) {
      // При отключённых анимациях закрываем сразу. Иначе способ ухода
      // соответствует close, при этом положение листа сохраняется до закрытия.
      if (window.matchMedia(REDUCED_MOTION_QUERY).matches) {
        close();
      } else if (closeMode === "slide") {
        startSwipeExit("translate", 300, "ease-in");
      } else if (closeMode === "fade") {
        startSwipeExit("opacity", 220, "ease");
      } else {
        dialog.dataset.swipeExit = "";
        dialog.style.setProperty("--sheet-drag", "1");
        dialog.close();
      }
      return;
    }

    // Порог не пройден — возвращаем лист на место с CSS-пружиной.
    dialog.style.removeProperty("transition");
    dialog.style.removeProperty("translate");
    dialog.style.removeProperty("--sheet-drag");
  };

  const dialogStyle = {
    "--modal-dim": `${safeDim}%`,
    "--modal-blur": `${safeBlur}px`,
  } as CSSProperties;

  const inlineBackdropStyle: CSSProperties = {
    ...(backdrop === "dim"
      ? { backgroundColor: dimColor(safeDim, tone) }
      : {}),
    ...(backdrop === "blur"
      ? {
          backdropFilter: `blur(${safeBlur}px)`,
          WebkitBackdropFilter: `blur(${safeBlur}px)`,
        }
      : {}),
  };

  return (
    <>
      {inline && (
        <div
          aria-hidden="true"
          data-modal-backdrop
          data-open={inlineOpen || undefined}
          onClick={close}
          style={inlineBackdropStyle}
          className={`absolute inset-0 opacity-0 pointer-events-none transition-opacity duration-300 motion-reduce:transition-none data-open:opacity-100 data-open:pointer-events-auto ${
            backdrop === "blur" ? "bg-black/28" : ""
          }`}
        />
      )}

      {/* biome-ignore lint/a11y/useKeyWithClickEvents: клик по нативной подложке dialog закрывает окно; клавиатурное закрытие обеспечивается Escape через onCancel. */}
      <dialog
        ref={dialogRef}
        id={id}
        aria-labelledby={titleId}
        aria-describedby={hasSubtitle ? subtitleId : undefined}
        data-pos={position}
        data-phone={phone}
        data-backdrop={backdrop}
        data-tone={tone}
        data-close={closeMode}
        data-inline={inline || undefined}
        open={inline ? inlineOpen || undefined : undefined}
        style={dialogStyle}
        className={`modal ${className}`}
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onPointerDown={(event) => {
          downOnBackdrop.current = event.target === event.currentTarget;
        }}
        onClick={(event) => {
          const onBackdrop =
            event.target === event.currentTarget && downOnBackdrop.current;

          downOnBackdrop.current = false;

          if (onBackdrop) close();
        }}
      >
        <div className="flex flex-col h-full max-h-[inherit]">
          <header
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={cancelDrag}
            onLostPointerCapture={cancelDrag}
            className="relative shrink-0 flex items-center gap-12 px-20 pt-18 pb-14 touch-none sm:touch-auto"
          >
            <span
              aria-hidden="true"
              className="sm:hidden absolute top-8 left-1/2 -translate-x-1/2 w-40 h-5 br-full bg-foreground/15"
            />

            <div className="flex flex-col min-w-0">
              <h2 id={titleId} className="font-18 font-w-700 -letter-s-1">
                {title}
              </h2>
              {hasSubtitle && (
                <div
                  id={subtitleId}
                  className="truncate font-13 text-foreground-muted"
                >
                  {subtitle}
                </div>
              )}
            </div>

            <button
              type="button"
              aria-label="Закрыть"
              onClick={close}
              className="ml-auto size-40 shrink-0 br-full grid place-items-center bg-foreground/5 text-foreground/70 transition hover:bg-foreground/10 hover:text-foreground active:scale-92 motion-reduce:transition-none"
            >
              <X width={18} height={18} aria-hidden="true" />
            </button>
          </header>

          <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-20 pt-2 pb-20">
            <ModalCloseContext.Provider value={close}>
              {children}
            </ModalCloseContext.Provider>
          </div>
        </div>
      </dialog>
    </>
  );
}
