"use client";

import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useState } from "react";
import ChevronRifghtSVG from '@/assets/svg/chevron-right.svg'
import { getActiveDocsLabel } from "@/components/ui/Modal/content/content_2";
import { ModalTrigger } from "@/components/ui/Modal/trigger";

import styles from "./mobile-docs-nav.module.scss";

const EXIT_DURATION = 360;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

type Props = {
  children: ReactNode;
};

type Phase = "enter" | "idle" | "exit";

export function MobileDocsNav({ children }: Props) {
  const pathname = usePathname();
  const [displayedPathname, setDisplayedPathname] = useState(pathname);
  const [phase, setPhase] = useState<Phase>("enter");

  useEffect(() => {
    if (pathname === displayedPathname) return;

    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) {
      setDisplayedPathname(pathname);
      setPhase("idle");
      return;
    }

    setPhase("exit");
    const timeout = window.setTimeout(() => {
      setDisplayedPathname(pathname);
      setPhase("enter");
    }, EXIT_DURATION);

    return () => window.clearTimeout(timeout);
  }, [displayedPathname, pathname]);

  return (
    <div
      className={`lg:hidden fixed flex gap-10 left-1/2 z-30 -translate-x-1/2 [inset-block-end:85px]  ${styles.container} ${phase === "enter" ? styles.enter : ""} ${phase === "exit" ? styles.exit : ""}`}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget && phase === "enter") {
          setPhase("idle");
        }
      }}
    >
      <button type="button" className="flex items-center w-max gap-5 h-30 px-10 br-full bg-background/50 shadow-glass br-full backdrop-blur-4 transition-[background,scale] duration-200 ease-out hover:bg-surface-muted/50 active:scale-95">Справка</button>
      <ModalTrigger
        title="Документация"
        position="left"
        phone="bottom"
        button={
          <>
            <span className="w-5 h-5 bg-violet-500 br-full "></span>
            <span>{getActiveDocsLabel(displayedPathname)}</span>
            <ChevronRifghtSVG width={14} height={14} aria-hidden="true" />
          </>
        }
        backdrop="dim"
        dim={80}
        close="slide"
        className="bg-surface"
        buttonClassName="flex items-center w-max gap-5 h-30 px-10 br-full bg-background/50 shadow-glass br-full backdrop-blur-4 transition-[background,scale] duration-200 ease-out hover:bg-surface-muted/50 active:scale-95"
      >
        {children}
      </ModalTrigger>
    </div>
  );
}
