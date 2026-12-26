"use client";

import type { CSSProperties, KeyboardEvent, ReactNode } from "react";
import { useEffect, useId, useRef, useState } from "react";

import { createLensOptics } from "../_internal/create-lens-optics";
import { lastEnabledIndex, nextEnabledIndex } from "../_internal/selection";
import { useLensDrag } from "../_internal/use-lens-drag";
import styles from "./tab-bar.module.scss";

export type TabBarItem = {
  id: string;
  label: string;
  content: ReactNode;
  disabled?: boolean;
};

type Props = {
  label: string;
  tabs: readonly TabBarItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  className?: string;
};

export function TabBar({
  label,
  tabs,
  value,
  defaultValue,
  onValueChange,
  className = "",
}: Props) {
  const [uncontrolledValue, setUncontrolledValue] = useState(
    defaultValue ?? tabs.find((tab) => !tab.disabled)?.id ?? "",
  );
  const isControlled = value !== undefined;
  const requestedValue = isControlled ? value : uncontrolledValue;
  const activeTab =
    tabs.find((tab) => tab.id === requestedValue && !tab.disabled) ??
    tabs.find((tab) => !tab.disabled);
  const activeId = activeTab?.id;
  const activeIndex = tabs.findIndex((tab) => tab.id === activeId);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const barRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLSpanElement>(null);
  const filterRef = useRef<SVGFilterElement>(null);
  const mapRef = useRef<SVGFEImageElement>(null);
  const displacementRef = useRef<SVGFEDisplacementMapElement>(null);
  const id = useId().replaceAll(":", "");

  const selectIndex = (index: number) => {
    const tab = tabs[index];
    if (!tab || tab.disabled) return false;
    if (tab.id === requestedValue) return true;

    if (!isControlled) setUncontrolledValue(tab.id);
    onValueChange?.(tab.id);
    return true;
  };

  const { shown, bind, onItemClick } = useLensDrag(barRef, {
    count: tabs.length,
    active: activeIndex,
    onSelect: selectIndex,
    selectUnderPointer: true,
  });

  useEffect(() => {
    const track = barRef.current;
    const lens = lensRef.current;
    const filter = filterRef.current;
    const map = mapRef.current;
    const displacement = displacementRef.current;
    if (!track || !lens || !filter || !map || !displacement || !tabs.length) {
      return;
    }

    let frame = 0;
    const fit = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const width = lens.offsetWidth;
        const height = lens.offsetHeight;
        if (!width || !height) return;

        const optics = createLensOptics(
          width,
          height,
          window.devicePixelRatio || 1,
        );
        filter.setAttribute("x", String(-optics.pad));
        filter.setAttribute("y", String(-optics.pad));
        filter.setAttribute("width", String(width + optics.pad * 2));
        filter.setAttribute("height", String(height + optics.pad * 2));
        map.setAttribute("x", String(-optics.pad));
        map.setAttribute("y", String(-optics.pad));
        map.setAttribute("width", String(width + optics.pad * 2));
        map.setAttribute("height", String(height + optics.pad * 2));
        map.setAttribute("href", optics.displacement);
        displacement.setAttribute("scale", String(optics.scale));
        track.style.setProperty("--lens-rim-image", `url("${optics.rim}")`);
      });
    };

    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(track);
    observer.observe(lens);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [tabs.length]);

  const slot = 100 / Math.max(tabs.length, 1);
  const style = {
    "--nb-i": String(shown),
    "--nb-w": `${slot}%`,
    "--nb-active-left": `${shown * slot}%`,
    "--nb-slot-width": `${slot}%`,
    "--nb-lens-width": `${slot * 1.32}%`,
    "--lens-filter": `url(#${id}-lens-filter)`,
  } as CSSProperties;

  const onKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let direction: 1 | -1 | undefined;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") direction = 1;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") direction = -1;

    let nextIndex = -1;
    if (direction !== undefined) {
      nextIndex = nextEnabledIndex(tabs, index, direction);
    } else if (event.key === "Home") {
      nextIndex = tabs.findIndex((tab) => !tab.disabled);
    } else if (event.key === "End") {
      nextIndex = lastEnabledIndex(tabs);
    }

    if (nextIndex < 0) return;
    event.preventDefault();
    tabRefs.current[nextIndex]?.focus();
    onItemClick(nextIndex);
  };

  return (
    <div className={`${styles.component} ${className}`}>
      <div className={styles.shell}>
        <div
          ref={barRef}
          {...bind}
          className={styles.track}
          role="tablist"
          aria-label={label}
          style={style}
        >
          <svg
            aria-hidden="true"
            className={styles.filters}
            focusable="false"
            height="0"
            width="0"
          >
            <defs>
              <filter
                ref={filterRef}
                id={`${id}-lens-filter`}
                colorInterpolationFilters="sRGB"
                filterUnits="userSpaceOnUse"
                primitiveUnits="userSpaceOnUse"
                x="-16"
                y="-16"
                width="300"
                height="104"
              >
                <feImage
                  ref={mapRef}
                  x="-16"
                  y="-16"
                  width="300"
                  height="104"
                  preserveAspectRatio="none"
                  result="displacement"
                />
                <feDisplacementMap
                  ref={displacementRef}
                  in="SourceGraphic"
                  in2="displacement"
                  scale="36"
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </filter>
            </defs>
          </svg>
          {activeIndex >= 0 && (
            <span aria-hidden="true" className={styles.selection} />
          )}
          {activeIndex >= 0 && (
            <span ref={lensRef} aria-hidden="true" className={styles.lens}>
              <span className={styles.lensCopy}>
                {tabs.map((tab) => (
                  <span key={tab.id} className={styles.lensCopyTab}>
                    {tab.label}
                  </span>
                ))}
              </span>
            </span>
          )}
          {tabs.map((tab, index) => {
            const isActive = tab.id === activeId;

            return (
              <button
                key={tab.id}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                type="button"
                id={`${id}-tab-${tab.id}`}
                role="tab"
                aria-selected={isActive}
                aria-controls={`${id}-panel-${tab.id}`}
                data-liquid-item=""
                disabled={tab.disabled}
                tabIndex={isActive ? 0 : -1}
                onClick={(event) => onItemClick(index, event.detail)}
                onKeyDown={(event) => onKeyDown(event, index)}
                style={{ "--tab-index": String(index) } as CSSProperties}
                className={`${styles.tab} ${isActive ? styles.activeTab : ""}`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {tabs.map((tab) => (
        <div
          key={tab.id}
          id={`${id}-panel-${tab.id}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${tab.id}`}
          hidden={tab.id !== activeId}
          className={styles.panel}
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
