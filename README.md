# RenDit UI

Компоненты, дизайн-токены и CSS-движок для React-проектов.

## Начало работы

Создайте Next.js-проект, затем запустите установщик из его корня:

```sh
npx create-next-app@latest my-app
cd my-app
npm create rendit@latest
```

В установщике выберите движок, расширение VS Code и CSS или SCSS. Он работает с
npm, pnpm, Yarn Classic/Berry и Bun; установит зависимости через менеджер,
который указан в `packageManager` или определяется по lock-файлу.

```sh
npm install
npm run dev
```

Для production-сборки:

```sh
npm run build
npm run start
```

## Команды

| Команда | Назначение |
| --- | --- |
| `npm run dev` | Запустить сайт и пересборку стилей при изменениях |
| `npm run build` | Собрать стили и production-версию сайта |
| `npm run start` | Запустить собранный сайт |
| `npm run lint` | Проверить код |
| `npm run rendit-code:test` | Запустить тесты движка и расширения |

## В проекте

- `src/assets/scss/settings/` — цвета, размеры и другие дизайн-токены.
- `rendit-code/` — генератор CSS, его команды и интеграция с VS Code.
- `packages/create-rendit/` — интерактивный npm-установщик.
- `rendit.config.mjs` — настройки генератора.

CSS создаётся на основе классов в исходниках и записывается в
`src/assets/{css|scss}/generated/`. Эти файлы обновляются при сборке — вручную
их менять не нужно.

Имена опубликованных npm-пакетов: `rendit-engine` (движок и команда CLI
`rendit`) и `create-rendit` (установщик для команды `npm create rendit`).

## Документация

- [RenDit Code](rendit-code/README.md)
- [Пакет установщика](packages/create-rendit/README.md)
- [Расширение для VS Code](rendit-code/vscode/README.md)
- [История версий](CHANGELOG.md)

Для production задайте `NEXT_PUBLIC_SITE_URL` — полный адрес сайта без пути,
например `https://example.com`. Без переменной используется адрес проекта на Vercel.
