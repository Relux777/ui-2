
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useDeferredValue, useMemo, useRef, useState } from 'react'

import SearchSVG from '@/assets/svg/search.svg'
import XSVG from '@/assets/svg/x.svg'
import { Spotlight } from '../../Spotlight'

type NavLink = {
  label: string
  href: string
  code: string
}

type NavSection = {
  title: string
  links: NavLink[]
}

const linkClassName =
  'flex items-center text-foreground-muted h-32 px-15 transition-colors hover:text-foreground hover:border-foreground/30 aria-[current=page]:text-foreground aria-[current=page]:font-w-600 aria-[current=page]:border-l-2 aria-[current=page]:border-violet-500'

const sections: NavSection[] = [
  {
    title: 'Начало работы',
    links: [
      {
        label: 'Справка',
        href: '/docs',
        code: 'docs documentation help руководство документация поиск навигация',
      },
      {
        label: 'Установка',
        href: '/docs/install',
        code: 'install installation download setup npm pnpm yarn bun next.js nextjs scss установка скачать загрузить подключение настройка',
      },
      {
        label: 'Расширение VS Code',
        href: '/docs/code/vscode',
        code: 'vscode vs code extension plugin autocomplete suggestions completion подсказки автодополнение расширение плагин редактор',
      },
      {
        label: 'Структура проекта',
        href: '/docs/structure',
        code: 'structure project folders files src app components assets scss generated css структура проекта папки файлы',
      },
    ],
  },
  {
    title: 'Движок',
    links: [
      {
        label: 'Синтаксис классов',
        href: '/docs/code/classes',
        code: 'class classname syntax utility utilities p-20 m-10 bg-primary/50 w-240 правила синтаксис классы утилиты запись значения пиксели отрицательные токены',
      },
      {
        label: 'Варианты и состояния',
        href: '/docs/code/variants',
        code: 'hover: focus: focus-visible: active: disabled: visited: checked: first: last: odd: even: group: peer: aria: data: has: before: after: состояние псевдоклассы варианты селекторы',
      },
      {
        label: 'Адаптивность',
        href: '/docs/scss/responsive',
        code: 'responsive breakpoint breakpoints sm: md: lg: xl: 2xl: max-sm: max-md: max-lg: mobile tablet desktop адаптив адаптивность брейкпоинты мобильная планшет компьютер',
      },
      {
        label: 'Свои значения',
        href: '/docs/code/arbitrary',
        code: 'arbitrary custom values w-[240px] h-[100dvh] bg-[#ed70a7] grid-cols-[...] произвольные значения пользовательские значения квадратные скобки css calc var',
      },
      {
        label: 'Динамические классы',
        href: '/docs/code/scanning',
        code: 'scanner scanning scan safelist content source dynamic classes generated генерация сканирование динамические классы список исключения файлы поиск классов',
      },
      {
        label: 'Конфигурация',
        href: '/docs/code/config',
        code: 'config configuration rendit.config.mjs theme colors spacing radius shadows fonts gradients breakpoints настройки конфигурация тема токены',
      },
      {
        label: 'CLI',
        href: '/docs/code/cli',
        code: 'cli command terminal build dev watch check команды консоль терминал сборка запуск проверка',
      },
    ],
  },
  {
    title: 'Основы',
    links: [
      {
        label: 'Цвета и палитра',
        href: '/docs/scss/colors',
        code: 'color colors palette bg-* text-* border-* outline-* decoration-* fill-* stroke-* accent-* caret-* /50 alpha opacity hex rgb hsl oklch цвет цвета палитра прозрачность контраст',
      },
      {
        label: 'Токены и CSS-переменные',
        href: '/docs/scss/tokens',
        code: 'tokens token css variables custom properties var(--...) --color --spacing --radius --shadow переменные токены собственные значения',
      },
      {
        label: 'Тёмная тема',
        href: '/docs/scss/dark',
        code: 'dark: dark mode theme light theme color-scheme светлая тёмная темная тема переключение режим оформления',
      },
      {
        label: 'Слои каскада',
        href: '/docs/scss/layers',
        code: '@layer cascade layers base utilities components порядок приоритет специфичность каскад слои',
      },
    ],
  },
  {
    title: 'Раскладка',
    links: [
      {
        label: 'Отображение',
        href: '/docs/scss/display',
        code: 'block inline inline-block flex inline-flex grid inline-grid contents table table-row table-cell flow-root list-item hidden display visible invisible isolate sr-only not-sr-only отображение скрыть показать',
      },
      {
        label: 'Позиционирование',
        href: '/docs/scss/position',
        code: 'static relative absolute fixed sticky position позиционирование позиция статическое относительное абсолютное фиксированное липкое',
      },
      {
        label: 'Смещение',
        href: '/docs/scss/inset',
        code: 'inset-* inset-x-* inset-y-* top-* right-* bottom-* left-* start-* end-* смещение отступ положение стороны координаты',
      },
      {
        label: 'Z-index',
        href: '/docs/scss/z-index',
        code: 'z-* z-0 z-10 z-20 z-auto z-index zindex слои наложение порядок глубина',
      },
      {
        label: 'Переполнение',
        href: '/docs/scss/overflow',
        code: 'overflow-auto overflow-hidden overflow-clip overflow-visible overflow-scroll overflow-x-* overflow-y-* overscroll-auto overscroll-contain overscroll-none overscroll-y-* прокрутка переполнение обрезка скролл',
      },
      {
        label: 'Видимость и доступность',
        href: '/docs/scss/visibility',
        code: 'visible invisible sr-only not-sr-only visibility accessibility доступность скрытый невидимый screen reader скринридер',
      },
      {
        label: 'Контейнерные запросы',
        href: '/docs/scss/container',
        code: '@container container queries @sm: @md: @lg: container-type контейнерные запросы адаптация родитель размер контейнера',
      },
      {
        label: 'Изображения',
        href: '/docs/scss/object',
        code: 'object-contain object-cover object-fill object-none object-scale-down object-center object-fit image video изображение картинки картинка видео заполнение обрезка',
      },
    ],
  },
  {
    title: 'Flexbox',
    links: [
      {
        label: 'Направление и перенос',
        href: '/docs/scss/flex',
        code: 'flex-row flex-row-reverse flex-col flex-col-reverse flex-wrap flex-nowrap flex-wrap-reverse direction wrap направление перенос строка колонка',
      },
      {
        label: 'Flex-элементы',
        href: '/docs/scss/flex-items',
        code: 'flex-1 flex-auto flex-initial flex-none flex-[...] basis-* grow grow-0 shrink shrink-0 order-* order-first order-last order-none flex-grow flex-shrink flex-basis порядок размер элемента',
      },
      {
        label: 'Выравнивание',
        href: '/docs/scss/align',
        code: 'items-start items-end items-center items-baseline items-stretch self-auto self-start self-end self-center self-baseline self-stretch justify-start justify-end justify-center justify-between justify-around justify-evenly justify-stretch content-* justify-items-* justify-self-* place-items-* place-content-* place-self-* выравнивание alignment',
      },
    ],
  },
  {
    title: 'Grid',
    links: [
      {
        label: 'Колонки, строки и автосетка',
        href: '/docs/scss/grid',
        code: 'grid-cols-* grid-rows-* grid-cols-none grid-rows-none grid-cols-subgrid grid-rows-subgrid grid-fill-* grid-fit-* auto-fill auto-fit repeat minmax колонки строки сетка автоматическая адаптивная',
      },
      {
        label: 'Размещение элементов',
        href: '/docs/scss/grid-cells',
        code: 'col-span-* row-span-* col-span-full row-span-full col-start-* col-end-* row-start-* row-end-* grid-flow-row grid-flow-col grid-flow-dense grid-column grid-row ячейки размещение объединение',
      },
    ],
  },
  {
    title: 'Сетка .row',
    links: [
      {
        label: '12-колоночная сетка',
        href: '/docs/scss/row',
        code: 'row col col-auto col-1 col-2 col-3 col-4 col-5 col-6 col-7 col-8 col-9 col-10 col-11 col-12 offset-* gutter-* gutter-x-* gutter-y-* 12 columns bootstrap колонки сетка отступы между колонками',
      },
    ],
  },
  {
    title: 'Отступы',
    links: [
      {
        label: 'Внутренние и внешние',
        href: '/docs/scss/spacing',
        code: 'p-* px-* py-* ps-* pe-* pt-* pr-* pb-* pl-* m-* mx-* my-* ms-* me-* mt-* mr-* mb-* ml-* pt-safe pb-safe pl-safe pr-safe padding margin отрицательные отступы внутренние внешние',
      },
      {
        label: 'Промежутки',
        href: '/docs/scss/gap',
        code: 'gap-* gap-x-* gap-y-* space-x-* space-y-* column-gap row-gap расстояние промежуток расстояния между элементами',
      },
    ],
  },
  {
    title: 'Размеры',
    links: [
      {
        label: 'Ширина',
        href: '/docs/scss/width',
        code: 'w-* min-w-* max-w-* size-* w-auto w-full w-min w-max w-fit min-w-0 max-w-none width min-width max-width inline-size ширина минимальная максимальная ограничение размер',
      },
      {
        label: 'Высота',
        href: '/docs/scss/height',
        code: 'h-* min-h-* max-h-* h-auto h-full h-screen h-dvh h-svh h-lvh min-h-0 max-h-none height min-height max-height block-size высота минимальная максимальная viewport экран',
      },
      {
        label: 'Пропорции и box-sizing',
        href: '/docs/scss/aspect',
        code: 'aspect-* aspect-square aspect-video aspect-auto box-border box-content aspect-ratio box-sizing пропорции соотношение сторон квадрат видео 16:9',
      },
    ],
  },
  {
    title: 'Типографика',
    links: [
      {
        label: 'Шрифты',
        href: '/docs/scss/text',
        code: 'font-* font-w-* leading-* letter-s-* font-family font-size font-weight line-height letter-spacing размер шрифта семейство начертание жирность высота строки межбуквенный интервал',
      },
      {
        label: 'Выравнивание текста',
        href: '/docs/scss/text-align',
        code: 'text-left text-center text-right text-justify text-start text-end text-wrap text-nowrap text-balance text-pretty text-align выравнивание текста',
      },
      {
        label: 'Оформление текста',
        href: '/docs/scss/decoration',
        code: 'uppercase lowercase capitalize normal-case italic not-italic underline overline line-through no-underline decoration-* underline-offset-* indent-* tabular-nums text-decoration оформление регистр курсив подчёркивание зачёркивание',
      },
      {
        label: 'Перенос и обрезка',
        href: '/docs/scss/wrap',
        code: 'truncate text-ellipsis line-clamp-* whitespace-normal whitespace-nowrap whitespace-pre whitespace-pre-line whitespace-pre-wrap whitespace-break-spaces break-normal break-words break-all hyphens-auto hyphens-manual hyphens-none перенос обрезка многоточие',
      },
      {
        label: 'Списки',
        href: '/docs/scss/lists',
        code: 'list-disc list-decimal list-none list-inside list-outside list-style маркеры нумерация список списки',
      },
    ],
  },
  {
    title: 'Фон',
    links: [
      {
        label: 'Фоновое изображение',
        href: '/docs/scss/background',
        code: 'bg-none bg-cover bg-contain bg-center bg-no-repeat background-image background-size background-position background-repeat фон картинка изображение позиция размер',
      },
      {
        label: 'Градиенты',
        href: '/docs/scss/gradients',
        code: 'bg-gradient-* bg-[linear-gradient(...)] linear-gradient radial-gradient gradients градиент градиенты переход цвета',
      },
    ],
  },
  {
    title: 'Границы',
    links: [
      {
        label: 'Границы',
        href: '/docs/scss/borders',
        code: 'border border-0 border-2 border-x-* border-y-* border-t-* border-r-* border-b-* border-l-* border-s-* border-e-* border-solid border-dashed border-dotted border-none border-color border-width рамка границы толщина сторона цвет',
      },
      {
        label: 'Скругления',
        href: '/docs/scss/radius',
        code: 'br-* br-full br-round br-none br-t-* br-r-* br-b-* br-l-* br-s-* br-e-* br-tl-* br-tr-* br-br-* br-bl-* border-radius radius rounded скругление радиус углы круг',
      },
      {
        label: 'Обводка',
        href: '/docs/scss/outline',
        code: 'outline outline-none outline-* outline-offset-* outline-color outline-width outline-style обводка контур фокус рамка снаружи',
      },
    ],
  },
  {
    title: 'Эффекты',
    links: [
      {
        label: 'Прозрачность',
        href: '/docs/scss/opacity',
        code: 'opacity-* opacity-0 opacity-50 opacity-100 alpha прозрачность прозрачный непрозрачность',
      },
      {
        label: 'Тени',
        href: '/docs/scss/shadows',
        code: 'shadow-* shadow-none shadow-1 shadow-2 shadow-3 shadow-4 shadow-5 shadow-6 shadow-glass box-shadow тень тени свечение',
      },
      {
        label: 'Размытие',
        href: '/docs/scss/blur',
        code: 'blur-* blur-none backdrop-blur-* backdrop-blur-none filter backdrop-filter размытие блюр задний фон стекло glass',
      },
    ],
  },
  {
    title: 'Движение',
    links: [
      {
        label: 'Переходы',
        href: '/docs/scss/transition',
        code: 'transition transition-all transition-colors transition-opacity transition-shadow transition-transform transition-none duration-* delay-* ease-linear ease-in ease-out ease-in-out ease-* transition-property transition-duration transition-delay transition-timing-function плавность скорость задержка',
      },
      {
        label: 'Трансформации',
        href: '/docs/scss/transform',
        code: 'translate-x-* translate-y-* scale-* rotate-* origin-center origin-top origin-bottom origin-left origin-right transform translate scale rotate transform-origin перемещение поворот масштаб увеличение уменьшение',
      },
    ],
  },
  {
    title: 'Взаимодействие',
    links: [
      {
        label: 'Курсор',
        href: '/docs/scss/cursor',
        code: 'cursor-auto cursor-default cursor-pointer cursor-text cursor-move cursor-help cursor-not-allowed cursor-none cursor-grab cursor-grabbing cursor-zoom-in курсор указатель мышь',
      },
      {
        label: 'Касание и выделение',
        href: '/docs/scss/pointer',
        code: 'pointer-events-none pointer-events-auto select-none select-text select-all touch-auto touch-none touch-manipulation touch-pan-x touch-pan-y взаимодействие касание выделение текста сенсорный экран',
      },
      {
        label: 'Прокрутка',
        href: '/docs/scss/scroll',
        code: 'scroll-smooth scroll-mt-* scroll-pt-* scrollbar-thin scrollbar-none overflow-auto overflow-hidden overscroll-auto overscroll-contain overscroll-none скролл прокрутка полоса прокрутки скрыть scrollbar',
      },
      {
        label: 'Поля форм',
        href: '/docs/scss/forms',
        code: 'accent-* caret-* resize-none resize-y appearance-none field-sizing-content input textarea form checkbox select поле формы поля ввода цвет курсора изменение размера',
      },
      {
        label: 'Псевдоэлементы',
        href: '/docs/scss/content',
        code: 'content-* content-none before after ::before ::after псевдоэлемент псевдоэлементы содержимое',
      },
    ],
  },
]

const normalizeSearch = (value: string) =>
  value
    .toLocaleLowerCase('ru')
    .replace(/ё/g, 'е')
    .trim()

export function getActiveDocsLabel(pathname: string) {
  for (const section of sections) {
    const activeLink = section.links.find((link) => link.href === pathname)
    if (activeLink) return activeLink.label
  }

  return 'Справка'
}

const escapeRegExp = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const matchesCode = (code: string, query: string) => {
  const tokens = normalizeSearch(code).split(/\s+/)

  return tokens.some((token) => {
    if (token.includes(query)) return true

    if (!token.includes('*')) return false

    const pattern = token
      .split('*')
      .map(escapeRegExp)
      .join('.*')

    return new RegExp(`^${pattern}$`, 'i').test(query)
  })
}

const matchesLink = (link: NavLink, query: string) => {
  const words = query.split(/\s+/).filter(Boolean)

  return words.every((word) => {
    return (
      normalizeSearch(link.label).includes(word) ||
      normalizeSearch(link.href).includes(word) ||
      matchesCode(link.code, word)
    )
  })
}

export function Content2() {
  const pathname = usePathname()
  const searchInputRef = useRef<HTMLInputElement>(null)

  const [searchQuery, setSearchQuery] = useState('')
  const deferredQuery = useDeferredValue(searchQuery)

  const normalizedQuery = normalizeSearch(deferredQuery)
  const hasSearchQuery = searchQuery.length > 0

  const filteredSections = useMemo(() => {
    if (!normalizedQuery) return sections

    return sections
      .map((section) => ({
        ...section,
        links: section.links.filter((link) =>
          matchesLink(link, normalizedQuery),
        ),
      }))
      .filter((section) => section.links.length > 0)
  }, [normalizedQuery])

  const clearSearch = () => {
    setSearchQuery('')
    searchInputRef.current?.focus()
  }

  return (
      <nav aria-label="Левое меню" className="grid gap-20 min-h-0">
        <div className={[
            'relative flex items-center overflow-hidden isolate bg-transparent br-full ',
            'h-44 shadow-glass',
            'max-lg:mx-20'
           
          ].join(' ')}>
  
          <Spotlight />

          <div className="mx-5 flex flex-1 items-center br-full">
            <SearchSVG
              width={20}
              height={20}
              aria-hidden="true"
              className="mx-5 shrink-0"
            />

            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.currentTarget.value)}
              placeholder="Поиск по документации"
              aria-label="Поиск по документации"
              aria-controls="docs-navigation-results"
              className="h-36 w-full min-w-0 flex-1 bg-transparent outline-none font-14 caret-blue-500 touch:text-[16px] [&::-webkit-search-cancel-button]:hidden placeholder:text-foreground-subtle "
            />

            <button
              type="button"
              aria-label="Очистить поиск"
              aria-hidden={!hasSearchQuery}
              tabIndex={hasSearchQuery ? 0 : -1}
              disabled={!hasSearchQuery}
              onClick={clearSearch}
              className={[
                'grid h-28 min-w-0 shrink-0 place-items-center overflow-hidden br-full',
                'transition-[width,opacity,transform] duration-200 ease-out shadow-1',
                hasSearchQuery
                  ? 'mr-4 w-28 opacity-100 scale-100'
                  : 'mr-0 w-0 opacity-0 scale-75 pointer-events-none',
              ].join(' ')}
            >
              <XSVG width={14} height={14} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          id="docs-navigation-results"
          className={[
            'relative grid overflow-y-auto ',
            'gap-20 min-h-0',
            'overscroll-contain scrollbar-thin [scrollbar-color:rgba(255,255,255,0.25)_transparent]',
            'max-lg:ml-20'
            
          ].join(' ')}>
          {filteredSections.length > 0 ? (
            filteredSections.map((section) => (
              <section key={section.title}>
                <h3 className="h-30 font-w-400">
                  {section.title}
                </h3>

                <ul className="border-l border-foreground/8">
                  {section.links.map((link) => {
                    const isActive = pathname === link.href

                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          aria-current={isActive ? 'page' : undefined}
                          className={linkClassName}
                        >
                          <span className="min-w-0 flex-1">
                            {link.label}
                          </span>
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </section>
            ))
          ) : (
            <p className="px-10 py-20 text-foreground-muted font-14">
              Ничего не нашлось. Попробуйте класс целиком (`w-20`, `hover:`) или тему: «тени», «шрифт».
            </p>
          )}
        </div>
      </nav>
    
  )
}
