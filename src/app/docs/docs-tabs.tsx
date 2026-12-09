"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import BlocksSVG from "@/assets/svg/blocks.svg";
import LightBulbSVG from "@/assets/svg/light-bulb-1.svg";
import StarSVG from "@/assets/svg/star.svg";

const topLinkClassName = "flex items-center gap-3 h-30 br-full px-7";
const activeTopLinkClassName = "bg-surface text-foreground shadow-2";

export function DocsTabs() {
  const pathname = usePathname().replace(/\/+$/, "") || "/";
  const isComponentsPage = pathname.startsWith("/docs/components");
  const isReleasesPage = pathname.startsWith("/docs/releases");
  const isDocsPage = !isComponentsPage && !isReleasesPage;

  return (
    <ul className="flex items-center p-3 gap-2 br-full bg-foreground/5 backdrop-blur-4 overflow-x-auto scrollbar-none">
      <li>
        <Link
          href="/docs"
          aria-current={isDocsPage ? "page" : undefined}
          className={`${topLinkClassName} ${isDocsPage ? activeTopLinkClassName : ""}`}
        >
          <LightBulbSVG
            width={17}
            height={17}
            aria-hidden="true"
            className="shrink-0"
          />
          <span>Справка</span>
        </Link>
      </li>
      <li>
        <Link
          href="/docs/components"
          aria-current={isComponentsPage ? "page" : undefined}
          className={`${topLinkClassName} ${isComponentsPage ? activeTopLinkClassName : ""}`}
        >
          <BlocksSVG
            width={17}
            height={17}
            aria-hidden="true"
            className="shrink-0"
          />
          <span>Компоненты</span>
        </Link>
      </li>
      <li>
        <Link
          href="/docs/releases"
          aria-current={isReleasesPage ? "page" : undefined}
          className={`${topLinkClassName} ${isReleasesPage ? activeTopLinkClassName : ""}`}
        >
          <StarSVG
            width={17}
            height={17}
            aria-hidden="true"
            className="shrink-0"
          />
          <span>Обновления</span>
        </Link>
      </li>
    </ul>
  );
}
