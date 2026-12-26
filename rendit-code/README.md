# RenDit Code

RenDit Code собирает CSS из классов, которые встречаются в исходниках проекта.
Токены цветов, теней и скруглений он читает из SCSS или нативного CSS.

## Установка в Next.js

Создайте Next.js-проект с App Router, затем установите движок и выбранный формат
стилей из корня проекта:

```sh
npx create-next-app@latest my-app
cd my-app
npm create rendit@latest
```

Мастер предлагает установить движок вместе с расширением VS Code, только
движок или только расширение. Если проект уже есть, пропустите создание Next.js
и запустите `npm create rendit@latest` в его корне. Нужен Node.js 20.9+ и
Next.js App Router.

npm показан в примере, но не обязателен. Эквивалентные команды:

```sh
pnpm create rendit@latest
yarn create rendit
yarn dlx create-rendit@latest
bunx create-rendit@latest
```

Для Yarn используйте `yarn create rendit` в Yarn Classic (v1), либо
`yarn dlx create-rendit@latest` в Yarn Berry (v2+). Установщик распознаёт
менеджер сначала по `packageManager` в `package.json`, затем по lock-файлу.

Для автоматизированной установки можно передать флаги:

```sh
npm create rendit@latest -- --engine-only --style css
npm create rendit@latest -- --engine-only --style scss
```

Нативный CSS не требует Sass. Вариант SCSS добавляет `sass` в devDependencies.
Установщик подключает стили в Next.js App Router layout, создаёт
`rendit.config.mjs`, добавляет `rendit-engine` и команды `dev`/`build`. CSS
генерируется при запуске этих команд. Расширение можно найти в VS Code по ID
`@id:rendit.rendit-code` или установить командой
`code --install-extension rendit.rendit-code`.

Обновляйте движок соответствующим менеджером:

```sh
npm install --save-dev rendit-engine@latest
pnpm add --save-dev rendit-engine@latest
yarn add --dev rendit-engine@latest # Yarn Classic
yarn up rendit-engine@latest # Yarn Berry
bun add --dev rendit-engine@latest
```

Для подробных инструкций по выбору движка, CSS/SCSS и поиску расширения см.
[руководство по установке](https://ui-2-gamma.vercel.app/docs/install).

## Запуск

В корне проекта:

```sh
npm run dev
```

Для production:

```sh
npm run build
```

Отдельные команды движка:

```sh
node rendit-code/cli.mjs build
node rendit-code/cli.mjs watch
node rendit-code/cli.mjs check "md:p-20 hover:bg-primary/50"
```

После установки npm-пакета `rendit-engine` те же команды доступны как
`rendit build`, `rendit watch` и `rendit check`.

`build` собирает CSS один раз, `watch` следит за изменениями, а `check` показывает
CSS для переданных классов.

## Настройки

Файл `rendit.config.mjs` задаёт ширины экранов и список классов, которые создаются
в коде динамически. Поля можно не указывать — движок использует значения по
умолчанию.

Классы записываются целиком: строку `bg-${color}` генератор не сможет определить.
Добавьте реальные значения в `safelist`:

```js
export default {
  safelist: ["bg-primary", "bg-secondary"],
};
```

Числа без единиц измерения трактуются как пиксели. Для других единиц и собственных
значений используйте, например, `w-50%` или `grid-cols-[1fr_auto]`. Адаптивные
стили и состояния записываются в имени класса: `md:flex`, `hover:bg-primary`.

## Результат

Для CSS сборка создаёт `src/assets/css/generated/rendit-code.css`; для SCSS —
`src/assets/scss/generated/rendit-code.css`. Базовые и сгенерированные стили
подключаются в `app/layout.*` или `src/app/layout.*`. Сгенерированный CSS
обновляется при сборке — вручную редактировать его не нужно.

## Проверки

```sh
npm run rendit-code:test
```

Команда запускает тесты генератора и расширения RenDit Code для VS Code.
