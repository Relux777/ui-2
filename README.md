# RenDit UI

Компоненты, дизайн-токены и CSS-движок для React-проектов.

## Начало работы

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
- `rendit.config.mjs` — настройки генератора.

CSS создаётся на основе классов в исходниках и записывается в
`src/assets/scss/generated/`. Эти файлы обновляются при сборке — вручную их менять
не нужно.

## Документация

- [RenDit Code](rendit-code/README.md)
- [Расширение для VS Code](rendit-code/vscode/README.md)
- [История версий](CHANGELOG.md)

Для production задайте `NEXT_PUBLIC_SITE_URL` — полный адрес сайта без пути,
например `https://example.com`. Без переменной используется адрес проекта на Vercel.
