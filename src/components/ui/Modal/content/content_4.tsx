"use client";

import Link from "next/link";

import { useModalClose } from "..";

export function Content4() {
  const close = useModalClose();

  return (
    <nav aria-label="История обновлений">
      <ul>
        <li>
          <Link
            href="/docs/releases#0-1-0"
            onClick={close}
            aria-current="page"
            className="flex items-center justify-between h-40 px-15 br-12 bg-surface text-foreground shadow-2"
          >
            <span>Версия 0.1.0</span>
            <time
              dateTime="2026-12-06"
              className="font-12 text-foreground-muted"
            >
              6 декабря 2026
            </time>
          </Link>
        </li>
      </ul>
    </nav>
  );
}
