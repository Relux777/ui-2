"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  type PointerEvent as ReactPointerEvent,
  useEffect,
  useRef,
  useState,
} from "react";

import ChevronRightSVG from "@/assets/svg/chevron-right.svg";

export type MenuItem = {
  id: string;
  label: string;
  href?: string;
  disabled?: boolean;
  separatorBefore?: boolean;
  onSelect?: () => void;
};

type Props = {
  label: string;
  items: readonly MenuItem[];
  align?: "start" | "end";
  className?: string;
};

const itemClassName =
  "flex items-center w-full min-h-40 px-12 br-10 text-left font-14 text-foreground-muted transition-colors hover:bg-foreground/5 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-45 motion-reduce:transition-none";

export function Menu({ label, items, align = "end", className = "" }: Props) {
  const router = useRouter();
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const triggerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const scrub = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    index: number;
    active: boolean;
  } | null>(null);
  const suppressClick = useRef(false);
  const [isOpen, setIsOpen] = useState(false);
  const [placement, setPlacement] = useState<"above" | "below">("below");
  const [scrubbedIndex, setScrubbedIndex] = useState<number | null>(null);
  const [menuOverflows, setMenuOverflows] = useState(false);
  const alignClassName = align === "start" ? "left-0" : "right-0";

  useEffect(() => {
    if (!isOpen) return;

    const updatePlacement = () => {
      const trigger = triggerRef.current;
      const menu = menuRef.current;
      if (!trigger || !menu) return;

      const triggerRect = trigger.getBoundingClientRect();
      const availableBelow = window.innerHeight - triggerRect.bottom;
      const availableAbove = triggerRect.top;
      const menuHeight = Math.min(menu.scrollHeight, window.innerHeight * 0.6);
      setMenuOverflows(menu.scrollHeight > menu.clientHeight + 1);
      setPlacement(
        availableBelow < menuHeight + 16 && availableAbove > availableBelow
          ? "above"
          : "below",
      );
    };
    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !detailsRef.current?.contains(event.target)
      ) {
        if (detailsRef.current) detailsRef.current.open = false;
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      if (detailsRef.current) detailsRef.current.open = false;
      triggerRef.current?.focus();
    };

    updatePlacement();
    window.addEventListener("resize", updatePlacement);
    window.addEventListener("scroll", updatePlacement, true);
    document.addEventListener("pointerdown", closeOnOutsidePointer);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      window.removeEventListener("resize", updatePlacement);
      window.removeEventListener("scroll", updatePlacement, true);
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  const selectItem = (item: MenuItem) => {
    item.onSelect?.();
    if (detailsRef.current) detailsRef.current.open = false;
  };
  const activateScrubbedItem = (item: MenuItem) => {
    item.onSelect?.();
    if (item.href) router.push(item.href);
    if (detailsRef.current) detailsRef.current.open = false;
  };
  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (
      event.button !== 0 ||
      !event.isPrimary ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    const target = event.target;
    if (!(target instanceof Element)) return;
    const item = target.closest<HTMLElement>("[data-menu-item]");
    const index = Number(item?.dataset.menuItem);
    if (!item || !Number.isInteger(index) || items[index]?.disabled) return;

    scrub.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      index,
      active: false,
    };
  };
  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const current = scrub.current;
    if (!current || event.pointerId !== current.pointerId) return;

    if (!current.active) {
      const dx = event.clientX - current.startX;
      const dy = event.clientY - current.startY;
      if (Math.hypot(dx, dy) < 6) return;
      current.active = true;
      if (event.pointerType === "mouse") {
        menuRef.current?.setPointerCapture(event.pointerId);
      }
    }

    const target = document.elementFromPoint(event.clientX, event.clientY);
    const item = target?.closest<HTMLElement>("[data-menu-item]");
    const index = Number(item?.dataset.menuItem);
    current.index =
      item && Number.isInteger(index) && !items[index]?.disabled ? index : -1;
    setScrubbedIndex(current.index >= 0 ? current.index : null);
  };
  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const current = scrub.current;
    if (!current || event.pointerId !== current.pointerId) return;
    scrub.current = null;
    setScrubbedIndex(null);
    if (current.active) {
      suppressClick.current = true;
      window.setTimeout(() => {
        suppressClick.current = false;
      }, 0);
      if (current.index >= 0) {
        const item = items[current.index];
        if (item) activateScrubbedItem(item);
      }
    }
  };
  const onPointerCancel = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerId !== scrub.current?.pointerId) return;
    scrub.current = null;
    setScrubbedIndex(null);
  };
  const placementClassName =
    placement === "above" ? "bottom-[calc(100%+8px)]" : "top-[calc(100%+8px)]";

  return (
    <details
      ref={detailsRef}
      onToggle={(event) => setIsOpen(event.currentTarget.open)}
      className={`group relative inline-block ${className}`}
    >
      <summary
        ref={triggerRef}
        className="relative flex items-center gap-8 h-40 px-14 br-full liquid-glass cursor-pointer list-none text-foreground transition-[scale] duration-200 ease-out hover:scale-[1.02] active:scale-95 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <span>{label}</span>
        <ChevronRightSVG
          width={16}
          height={16}
          aria-hidden="true"
          className="rotate-90 text-foreground-muted"
        />
      </summary>

      <div
        ref={menuRef}
        onPointerCancel={onPointerCancel}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        className={`absolute ${alignClassName} ${placementClassName} z-20 min-w-200 max-h-[60vh] overflow-y-auto overscroll-contain p-6 br-16 liquid-glass shadow-6 ${
          menuOverflows ? "touch-pan-y" : "touch-none"
        }`}
      >
        <nav aria-label={label}>
          <ul className="grid gap-2">
            {items.map((item, index) => (
              <li
                key={item.id}
                data-menu-item={index}
                className={
                  scrubbedIndex === index ? "br-10 bg-foreground/10" : ""
                }
              >
                {item.separatorBefore && (
                  <hr className="my-5 border-foreground/10" />
                )}
                {item.href && !item.disabled ? (
                  <Link
                    href={item.href}
                    draggable={false}
                    onClick={(event) => {
                      if (suppressClick.current) {
                        event.preventDefault();
                        suppressClick.current = false;
                        return;
                      }
                      selectItem(item);
                    }}
                    className={itemClassName}
                  >
                    {item.label}
                  </Link>
                ) : item.disabled ? (
                  <button
                    type="button"
                    disabled
                    className={`${itemClassName} opacity-45`}
                  >
                    {item.label}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={(event) => {
                      if (suppressClick.current) {
                        event.preventDefault();
                        suppressClick.current = false;
                        return;
                      }
                      selectItem(item);
                    }}
                    className={`${itemClassName} ${
                      scrubbedIndex === index ? "bg-foreground/10" : ""
                    }`}
                  >
                    {item.label}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </details>
  );
}
