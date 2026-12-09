"use client";

import { type PointerEvent, useId, useRef, useState } from "react";

type Props = {
  label: string;
  description?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  className?: string;
};

export function Switch({
  label,
  description,
  checked,
  defaultChecked = false,
  disabled = false,
  onCheckedChange,
  className = "",
}: Props) {
  const id = useId();
  const [uncontrolledChecked, setUncontrolledChecked] =
    useState(defaultChecked);
  const isControlled = checked !== undefined;
  const isChecked = isControlled ? checked : uncontrolledChecked;
  const [dragProgress, setDragProgress] = useState<number | null>(null);
  const drag = useRef<{
    pointerId: number;
    startX: number;
    startProgress: number;
    progress: number;
    moved: boolean;
  } | null>(null);
  const suppressClick = useRef(false);

  const setChecked = (nextChecked: boolean) => {
    if (nextChecked === isChecked) return;
    if (!isControlled) setUncontrolledChecked(nextChecked);
    onCheckedChange?.(nextChecked);
  };

  const toggle = () => setChecked(!isChecked);

  const onPointerDown = (event: PointerEvent<HTMLSpanElement>) => {
    if (event.button !== 0 || !event.isPrimary || disabled) return;
    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startProgress: isChecked ? 1 : 0,
      progress: isChecked ? 1 : 0,
      moved: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: PointerEvent<HTMLSpanElement>) => {
    const current = drag.current;
    if (!current || event.pointerId !== current.pointerId) return;

    const delta = event.clientX - current.startX;
    if (!current.moved && Math.abs(delta) < 4) return;
    current.moved = true;
    current.progress = Math.max(
      0,
      Math.min(1, current.startProgress + delta / 20),
    );
    setDragProgress(current.progress);
  };

  const onPointerUp = (event: PointerEvent<HTMLSpanElement>) => {
    const current = drag.current;
    if (!current || event.pointerId !== current.pointerId) return;
    drag.current = null;
    if (!current.moved) return;

    setDragProgress(null);
    setChecked(current.progress >= 0.5);
    suppressClick.current = true;
    window.setTimeout(() => {
      suppressClick.current = false;
    }, 0);
  };

  const onPointerCancel = (event: PointerEvent<HTMLSpanElement>) => {
    if (event.pointerId !== drag.current?.pointerId) return;
    drag.current = null;
    setDragProgress(null);
  };

  const progress = dragProgress ?? (isChecked ? 1 : 0);
  const displayedChecked = progress >= 0.5;

  return (
    <div className={`flex items-center justify-between gap-16 ${className}`}>
      <div className="grid gap-3">
        <span id={`${id}-label`} className="font-14 font-w-500">
          {label}
        </span>
        {description && (
          <span
            id={`${id}-description`}
            className="font-12 text-foreground-muted"
          >
            {description}
          </span>
        )}
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={isChecked}
        aria-labelledby={`${id}-label`}
        aria-describedby={description ? `${id}-description` : undefined}
        disabled={disabled}
        onClick={() => {
          if (suppressClick.current) {
            suppressClick.current = false;
            return;
          }
          toggle();
        }}
        className="grid place-items-center shrink-0 size-44 br-full transition-[opacity] duration-200 ease-out disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none"
      >
        <span
          aria-hidden="true"
          onPointerCancel={onPointerCancel}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          className={`flex items-center w-48 h-28 p-3 br-full touch-pan-y transition-colors duration-200 ease-out motion-reduce:transition-none ${
            displayedChecked ? "bg-primary" : "bg-foreground/15"
          }`}
        >
          <span
            className={`size-22 br-full bg-white shadow-2 ${
              dragProgress === null
                ? "transition-transform duration-200 ease-out motion-reduce:transition-none"
                : ""
            }`}
            style={{ transform: `translateX(${progress * 20}px)` }}
          />
        </span>
      </button>
    </div>
  );
}
