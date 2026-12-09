"use client";

import { usePathname } from "next/navigation";

import DotsCircleSVG from "@/assets/svg/dots-circle.svg";
import ChevronRightSVG from "@/assets/svg/chevron-right.svg";
import EyeSVG from "@/assets/svg/eye.svg";
import { Content2 } from "@/components/ui/Modal/content/content_2";
import { Content3 } from "@/components/ui/Modal/content/content_3";
import { Content4 } from "@/components/ui/Modal/content/content_4";
import { ModalTrigger } from "@/components/ui/Modal/trigger";

const mobileMenuButtonClassName =
  "flex justify-center items-center size-36 lg:hidden br-full bg-background/50 shadow-glass backdrop-blur-4 transition-[background,scale] duration-200 ease-out hover:bg-surface-muted/50 active:scale-95";

export function DocsNavigation() {
  const pathname = usePathname().replace(/\/+$/, "") || "/";
  const isComponentsPage = pathname.startsWith("/docs/components");
  const isReleasesPage = pathname.startsWith("/docs/releases");
  const isDocsPage = !isComponentsPage && !isReleasesPage;

  return (
    <>
      <div className="flex justify-center items-center col-span-full fixed max-lg:bottom-90 lg:top-14 left-1/2 z-30 -translate-x-1/2 gap-10">

        <div>
          <button type="button" className="flex items-center gap-7 h-36 px-7 w-max br-full text-primary backdrop-blur-4 shadow-glass bg-background/50 lg:hidden">
            <EyeSVG width={18} height={18} aria-hidden="true" />
            <span>1. Введение</span>
            <ChevronRightSVG width={18} height={18} aria-hidden="true" className="rotate-90" />
          </button>
          <ul>
            <li>контент быстрый</li>
          </ul>
        </div>
        {isDocsPage && (
          <ModalTrigger
            title="Документация"
            position="left"
            phone="bottom"
            button={
              <>
                <span className="sr-only">Открыть меню документации</span>
                <DotsCircleSVG width={24} height={24} aria-hidden="true" />
              </>
            }
            backdrop="dim"
            dim={80}
            close="slide"
            className="bg-surface"
            buttonClassName={mobileMenuButtonClassName}
          >
            <Content2 />
          </ModalTrigger>
        )}
        {isComponentsPage && (
          <ModalTrigger
            title="Компоненты"
            position="left"
            phone="bottom"
            button={
              <>
                <span className="sr-only">Открыть меню компонентов</span>
                <DotsCircleSVG width={18} height={18} aria-hidden="true" />
              </>
            }
            backdrop="dim"
            dim={80}
            close="slide"
            className="bg-surface"
            buttonClassName={mobileMenuButtonClassName}
          >
            <Content3 />
          </ModalTrigger>
        )}
        {isReleasesPage && (
          <ModalTrigger
            title="Обновления"
            position="left"
            phone="bottom"
            button={
              <>
                <span className="sr-only">Открыть меню обновлений</span>
                <DotsCircleSVG width={18} height={18} aria-hidden="true" />
              </>
            }
            backdrop="dim"
            dim={80}
            close="slide"
            className="bg-surface"
            buttonClassName={mobileMenuButtonClassName}
          >
            <Content4 />
          </ModalTrigger>
        )}
      </div>

      <aside className="sticky top-80 max-h-[calc(100dvh-96px)] flex flex-col max-lg:hidden">
        {isComponentsPage ? (
          <Content3 />
        ) : isReleasesPage ? (
          <Content4 />
        ) : (
          <Content2 />
        )}
      </aside>
    </>
  );
}
