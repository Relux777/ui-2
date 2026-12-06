# RenDit UI

Система дизайн-токенов, React-компоненты и собственный CSS-движок для создания адаптивных интерфейсов.

## Разработка

```sh
npm install
npm run dev
```

Перед публикацией проверьте проект:

```sh
npm run lint
npm run rendit-code:test
npm run build
```

## SEO и адрес сайта

Основные метаданные, Open Graph, Twitter Cards и Schema.org задаются в `src/app/layout.tsx`.
У каждой страницы свой заголовок и описание в соответствующем `src/app/**/page.tsx`.
Пустые разделы остаются `noindex`, пока не будут наполнены полезным содержимым.

`NEXT_PUBLIC_SITE_URL` задаёт канонический origin сайта без пути, например
`https://example.com`. По умолчанию используется текущий адрес проекта
`https://ui-2-gamma.vercel.app`.

Для обхода сайта доступны `/robots.txt`, `/sitemap.xml` и `/llms.txt`.
`llms.txt` — статичный файл в `public/llms.txt`; если canonical-домен меняется,
обновите в нём ссылку на главную страницу.

`llms.txt` — дополнительная карта проекта для AI-инструментов, а не сигнал ранжирования Google.
