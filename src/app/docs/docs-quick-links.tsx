"use client";

import { usePathname } from "next/navigation";
import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

import ChevronRightSVG from "@/assets/svg/chevron-right.svg";
import EyeSVG from "@/assets/svg/eye.svg";
import { useModalClose } from "@/components/ui/Modal";
import { ModalTrigger } from "@/components/ui/Modal/trigger";

import {
  DOCS_QUICK_LINKS_BY_PATH,
  type DocsQuickLink,
} from "./docs-quick-links-config";

type QuickLinksContextValue = {
  items: readonly DocsQuickLink[];
  activeId: string | null;
};

const EMPTY_LINKS: readonly DocsQuickLink[] = [];
const DocsQuickLinksContext = createContext<QuickLinksContextValue>({
  items: EMPTY_LINKS,
  activeId: null,
});

export function DocsQuickLinksProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname().replace(/\/+$/, "") || "/";
  const items = DOCS_QUICK_LINKS_BY_PATH[pathname] ?? EMPTY_LINKS;
  const [activeSection, setActiveSection] = useState<{
    pathname: string;
    id: string | null;
  }>({ pathname, id: items[0]?.id ?? null });
  const activeId =
    activeSection.pathname === pathname
      ? activeSection.id
      : (items[0]?.id ?? null);

  useEffect(() => {
    const sections = items
      .map((item) => ({
        id: item.id,
        element: document.getElementById(item.id),
      }))
      .filter(
        (section): section is { id: string; element: HTMLElement } =>
          section.element instanceof HTMLElement,
      );

    if (sections.length === 0) return;

    const updateActiveSection = () => {
      const activationLine = Math.min(120, window.innerHeight * 0.2);
      let nextActiveId = sections[0].id;

      for (const section of sections) {
        if (section.element.getBoundingClientRect().top > activationLine) {
          break;
        }
        nextActiveId = section.id;
      }

      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 1
      ) {
        nextActiveId = sections[sections.length - 1].id;
      }

      setActiveSection((current) =>
        current.pathname === pathname && current.id === nextActiveId
          ? current
          : { pathname, id: nextActiveId },
      );
    };

    let frame = 0;
    const scheduleUpdate = () => {
      if (frame !== 0) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        updateActiveSection();
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, [items, pathname]);

  return (
    <DocsQuickLinksContext.Provider value={{ items, activeId }}>
      {children}
    </DocsQuickLinksContext.Provider>
  );
}

function useDocsQuickLinks() {
  return useContext(DocsQuickLinksContext);
}

function QuickLinksList({
  items,
  activeId,
  onSelect,
}: {
  items: readonly DocsQuickLink[];
  activeId: string | null;
  onSelect?: () => void;
}) {
  return (
    <ol className="relative grid gap-7 before:absolute before:left-[19px] max-lg:before:left-[25px] before:top-24 before:bottom-24 before:w-2 before:br-full before:bg-foreground/8 max-lg:mx-10 max-lg:mb-40">
      {items.map((item, index) => {
        const isActive = item.id === activeId;

        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={isActive ? "location" : undefined}
              onClick={onSelect}
              className="relative flex items-center gap-10 br-full p-6 transition-colors hover:bg-foreground/5 active:bg-foreground/8 max-lg:p-10"
            >
              <span
                className={`grid place-items-center shrink-0 br-full size-26 max-lg:size-30 shadow-[0_0_0_3px_var(--surface)] font-w-700 font-12 transition-[background-color,color] duration-300 ease-out motion-reduce:transition-none ${
                  isActive
                    ? "bg-violet-500 text-white"
                    : "bg-surface-muted text-foreground-muted"
                }`}
              >
                {index + 1}
              </span>
              <span
                className={`transition-[font-weight] duration-300 ease-out motion-reduce:transition-none ${
                  isActive ? "font-w-600" : ""
                }`}
              >
                {item.label}
              </span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}

export function DocsQuickLinksDesktop() {
  const { items, activeId } = useDocsQuickLinks();

  if (items.length === 0) return null;

  return (
    <aside className="max-lg:hidden w-200">
      <nav className="sticky top-80">
        <h3 className="h-30 font-w-400">На этой странице</h3>
        <QuickLinksList items={items} activeId={activeId} />
      </nav>
    </aside>
  );
}

function DocsQuickLinksModal() {
  const { items, activeId } = useDocsQuickLinks();
  const close = useModalClose();

  return (
    <nav aria-label="Быстрые переходы">
      <QuickLinksList items={items} activeId={activeId} onSelect={close} />
    </nav>
  );
}

export function DocsQuickLinksMobile() {
  const { items, activeId } = useDocsQuickLinks();
  const activeIndex = items.findIndex((item) => item.id === activeId);

  if (items.length === 0) return null;

  const activeItem = items[activeIndex === -1 ? 0 : activeIndex];

  return (
    <ModalTrigger
      title="Быстрые переходы"
      position="left"
      phone="bottom"
      backdrop="dim"
      dim={80}
      close="slide"
      className="bg-surface"
      buttonClassName="flex items-center gap-7 h-36 px-7 w-max br-full text-primary backdrop-blur-4 shadow-glass bg-background/50 lg:hidden"
      button={
        <>
          <EyeSVG width={18} height={18} aria-hidden="true" />
          <span>
            {activeIndex === -1 ? 1 : activeIndex + 1}. {activeItem.label}
          </span>
          <ChevronRightSVG
            width={18}
            height={18}
            aria-hidden="true"
            className="rotate-90"
          />
        </>
      }
    >
      <DocsQuickLinksModal />
    </ModalTrigger>
  );
}
