"use client";

import Link from "next/link";
import { useDeferredValue, useId, useMemo, useState } from "react";

import SearchSVG from "@/assets/svg/search.svg";
import { useModalClose } from "..";

const components = [
  {
    label: "Кнопки",
    href: "/docs/components#buttons",
    keywords: "button buttons кнопка кнопки действия primary secondary danger",
  },
  {
    label: "Поля ввода",
    href: "/docs/components#fields",
    keywords: "input field поля ввод текст email password disabled",
  },
  {
    label: "Формы",
    href: "/docs/components#forms",
    keywords: "form forms форма формы submit отправка label validation",
  },
  {
    label: "Переключатель",
    href: "/docs/components#switch",
    keywords:
      "switch toggle переключатель тумблер состояние включить выключить",
  },
  {
    label: "Панель вкладок",
    href: "/docs/components#tab-bar",
    keywords: "tabs tab bar вкладки панели навигация tabpanel",
  },
  {
    label: "Блик жидкого стекла",
    href: "/docs/components#specular-highlight",
    keywords: "liquid glass specular highlight блик жидкое стекло",
  },
  {
    label: "Выпадающее меню",
    href: "/docs/components#menu",
    keywords: "menu dropdown меню действия ссылки disclosure",
  },
];

export function Content3() {
  const close = useModalClose();
  const searchId = useId();
  const resultsId = useId();
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query.trim().toLocaleLowerCase());

  const filteredComponents = useMemo(() => {
    if (!deferredQuery) return components;

    const words = deferredQuery.split(/\s+/);
    return components.filter((component) => {
      const searchableText =
        `${component.label} ${component.href} ${component.keywords}`.toLocaleLowerCase();
      return words.every((word) => searchableText.includes(word));
    });
  }, [deferredQuery]);

  return (
    <nav aria-label="Меню компонентов" className="grid gap-16 min-h-0">
      <div className="relative flex items-center h-44 px-14 br-full shadow-glass">
        <SearchSVG
          width={20}
          height={20}
          aria-hidden="true"
          className="mr-10 shrink-0"
        />
        <input
          id={searchId}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.currentTarget.value)}
          placeholder="Поиск компонентов"
          aria-label="Поиск компонентов по названию и ключевым словам"
          aria-controls={resultsId}
          className="h-36 w-full min-w-0 flex-1 bg-transparent outline-none font-14 caret-blue-500 touch:text-[16px] placeholder:text-foreground-subtle"
        />
      </div>

      <ul
        id={resultsId}
        className="grid gap-2 overflow-y-auto overscroll-contain"
      >
        {filteredComponents.length > 0 ? (
          filteredComponents.map((component) => (
            <li key={component.href}>
              <Link
                href={component.href}
                onClick={close}
                className="flex items-center h-36 px-15 text-foreground-muted hover:text-foreground"
              >
                {component.label}
              </Link>
            </li>
          ))
        ) : (
          <li className="px-10 py-16 text-foreground-muted font-14">
            Ничего не найдено. Попробуйте «кнопки», «input» или «форма».
          </li>
        )}
      </ul>
    </nav>
  );
}
