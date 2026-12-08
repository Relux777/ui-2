"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import BlocksSVG from "@/assets/svg/blocks.svg";
import DotsCircleSVG from "@/assets/svg/dots-circle.svg";
import LightBulbSVG from "@/assets/svg/light-bulb-1.svg";
import StarSVG from "@/assets/svg/star.svg";
import { Content2 } from "@/components/ui/Modal/content/content_2";
import { Content3 } from "@/components/ui/Modal/content/content_3";
import { Content4 } from "@/components/ui/Modal/content/content_4";
import { ModalTrigger } from "@/components/ui/Modal/trigger";

const topLinkClassName = "flex items-center gap-3 h-30 br-full px-7";
const activeTopLinkClassName = "bg-surface text-foreground shadow-2";
const mobileMenuButtonClassName =
  "flex justify-center items-center h-40 min-w-40 lg:hidden br-full bg-background/50 shadow-9 backdrop-blur-4 transition-[background,scale] duration-200 ease-out hover:bg-surface-muted/50 active:scale-95";

export function DocsNavigation() {
  const pathname = usePathname().replace(/\/+$/, "") || "/";
  const isComponentsPage = pathname.startsWith("/docs/components");
  const isReleasesPage = pathname.startsWith("/docs/releases");
  const isDocsPage = !isComponentsPage && !isReleasesPage;

  return (
    <>
      <div className="flex justify-center col-span-full fixed max-lg:bottom-90 lg:top-14 left-1/2 z-30 -translate-x-1/2 gap-10">
        <ul className="flex items-center p-3 gap-2 br-full bg-foreground/5 backdrop-blur-4">
          <li>
            <Link
              href="/docs"
              aria-current={isDocsPage ? "page" : undefined}
              className={`${topLinkClassName} ${isDocsPage ? activeTopLinkClassName : ""}`}
            >
              <LightBulbSVG width={17} height={17} aria-hidden="true" />
              <span>Справка</span>
            </Link>
          </li>
          <li>
            <Link
              href="/docs/components"
              aria-current={isComponentsPage ? "page" : undefined}
              className={`${topLinkClassName} ${isComponentsPage ? activeTopLinkClassName : ""}`}
            >
              <BlocksSVG width={17} height={17} aria-hidden="true" />
              <span>Компоненты</span>
            </Link>
          </li>
          <li>
            <Link
              href="/docs/releases"
              aria-current={isReleasesPage ? "page" : undefined}
              className={`${topLinkClassName} ${isReleasesPage ? activeTopLinkClassName : ""}`}
            >
              <StarSVG width={17} height={17} aria-hidden="true" />
              <span>Обновления</span>
            </Link>
          </li>
        </ul>

        {isDocsPage && (
          <ModalTrigger
            title="Документация"
            position="left"
            phone="bottom"
            button={
              <>
                <span className="sr-only">Открыть меню документации</span>
                <DotsCircleSVG width={18} height={18} aria-hidden="true" />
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
