# RenDit Code

RenDit Code собирает CSS из классов, которые встречаются в исходниках проекта.
Токены цветов, теней и скруглений он читает из SCSS.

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

Сборка создаёт файлы в `src/assets/scss/generated/`. Главный файл —
`rendit-code.css`; он подключён в `src/app/layout.tsx`. Редактировать созданный CSS
вручную не нужно.

## Проверки

```sh
npm run rendit-code:test
```

Команда запускает тесты генератора и расширения RenDit Code для VS Code.
