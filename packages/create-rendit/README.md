# create-rendit

Интерактивный CLI для установки RenDit Code в Next.js App Router.
Требуется Node.js 20.9+ и существующий проект Next.js с App Router.

```sh
npm create rendit@latest
```

Поддерживаются npm, pnpm, Yarn Classic/Berry и Bun:

```sh
pnpm create rendit@latest
yarn create rendit
yarn dlx create-rendit@latest
bunx create-rendit@latest
```

Для Yarn Classic (v1) используйте `yarn create`; для Yarn Berry (v2+) —
`yarn dlx`. Установщик сначала проверит поле `packageManager` в `package.json`,
затем lock-файл, и установит зависимости через найденный менеджер. Пакеты
публичные; для установки не нужны npm-аккаунт или платная подписка.

Мастер предлагает установить движок вместе с расширением VS Code, только
движок или только расширение. Для движка можно выбрать базовые стили RenDit
на нативном CSS или исходные SCSS-токены.

Полезные режимы:

```sh
npm create rendit@latest -- --yes
npm create rendit@latest -- --engine-only --style css
npm create rendit@latest -- --engine-only --style scss
npm create rendit@latest -- --vscode-only
```

Пакет `create-rendit` запускает меню установки и использует опубликованный
`rendit-engine` для CLI и шаблонов стилей.
