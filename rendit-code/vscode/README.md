# RenDit Code для VS Code

## RenDit UI и RenDit Code — единый движок классов от проекта до редактора

**RenDit UI** генерирует CSS для утилитных классов проекта, а **RenDit Code**
подсказывает эти классы в VS Code. Используйте их вместе: расширение читает
конфигурацию, токены и движок проекта, чтобы подсказки соответствовали
сгенерированным стилям.

Расширение можно установить и отдельно: встроенный движок сразу предоставляет
стандартные классы RenDit Code. Чтобы подсказки учитывали собственные токены и
настройки проекта, установите RenDit UI по
[руководству по установке](https://ui-2-gamma.vercel.app/docs/install).

[Установить из Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=rendit.rendit-code) ·
[Документация RenDit](https://ui-2-gamma.vercel.app/docs/install) ·
[Исходный код](https://github.com/Relux777/ui-2/tree/main/rendit-code/vscode) ·
[Сообщить о проблеме](https://github.com/Relux777/ui-2/issues)

## Установка

В VS Code откройте **Extensions** (`Ctrl+Shift+X`), найдите `RenDit Code` и
нажмите **Install**. Чтобы найти именно это расширение, введите ID
`rendit.rendit-code`.

Или установите из терминала:

```sh
code --install-extension rendit.rendit-code
```

Для установки из скачанного файла `.vsix` используйте **Extensions: Install from
VSIX...** в Command Palette (`Ctrl+Shift+P`) либо команду:

```sh
code --install-extension rendit-code.vsix
```

## Быстрый старт

Откройте доверенную папку проекта и начните вводить классы в `className`.
Например:

```tsx
<button className="flex items-center gap-8 br-8 bg-violet-500 px-12 py-8 text-white hover:bg-violet-600">
  Открыть проект
</button>
```

Список обновляется по мере ввода. Например, наберите `bg-violet` и выберите
нужный цвет. После `hover:` расширение предложит варианты для состояния
наведения. Классы `br-8`, `px-12` и `gap-8` используют значения в пикселях.

Подсказки работают также в HTML-атрибуте `class`, строковых переменных вроде
`buttonClassName` и функциях классов:

```tsx
import clsx from "clsx";

const buttonClassName = "flex items-center gap-8 px-12 py-8";
const classes = clsx("bg-violet-500 text-white", "hover:bg-violet-600");

<button className={clsx(buttonClassName, classes)}>Кнопка</button>
```

По умолчанию распознаются `cn`, `clsx`, `cva`, `twMerge` и `tv`. Список можно
изменить в настройках `renditCode.classFunctions`.

## Что умеет расширение

- **Автодополнение классов и вариантов.** Ищет классы по началу и по
  вхождению; например, `padding-bottom` находит соответствующие `pb-*` классы.
- **Описание CSS при наведении.** Наведите курсор на класс, чтобы увидеть CSS,
  сгенерированный движком.
- **Образцы цветов.** Рядом с классами цвета отображается образец; для
  цветовых классов он также виден в списке подсказок.
- **Проверка неизвестных классов.** По желанию показывает предупреждения,
  если класс отсутствует в подключённом движке.

Для примера класс `hover:bg-violet-600` генерирует правило:

```css
@media (hover: hover) and (pointer: fine) {
  .hover\:bg-violet-600:hover {
    background-color: var(--violet-600);
  }
}
```

## Проверка неизвестных классов

Проверка выключена по умолчанию. Чтобы включить её, откройте настройки VS Code
и задайте:

```json
{
  "renditCode.validateClasses": true
}
```

Расширение проверяет статические строки в атрибутах классов, строковых
переменных с именами `class`, `className` или `classes`, а также в аргументах
распознаваемых функций. Динамические выражения оно не оценивает.

## Настройки

Настройки можно изменить в `settings.json` пользователя или рабочего
пространства:

```json
{
  "renditCode.colorDecorators": true,
  "renditCode.validateClasses": false,
  "renditCode.classFunctions": ["cn", "clsx", "cva", "twMerge", "tv"]
}
```

`colorDecorators` включает образцы цветов, `validateClasses` — диагностику
неизвестных классов, а `classFunctions` задаёт имена функций, строковые
аргументы которых содержат классы.

## Использование токенов проекта

Без дополнительной настройки расширение использует встроенную копию RenDit
Code. Если в проекте есть `rendit.config.mjs`, оно загрузит настройки и токены
проекта. При наличии локального движка будет использован он:

1. `rendit-code/core` в проекте;
2. `node_modules/rendit-engine/core`;
3. встроенный движок расширения.

Так подсказки, CSS при наведении и проверка классов учитывают палитру и
настройки вашего проекта. После изменения конфигурации выполните команду
**RenDit Code: обновить настройки и токены** из Command Palette.

Расширение работает в доверенных папках. В Restricted Mode VS Code его
возможности недоступны.

## Поддерживаемые языки

Расширение обрабатывает классы в следующих типах файлов:

| Файлы | Язык в VS Code |
| --- | --- |
| `.tsx` | TypeScript React |
| `.jsx` | JavaScript React |
| `.ts` | TypeScript |
| `.js` | JavaScript |
| `.html` | HTML |
| `.md`, `.mdx` | Markdown, MDX |
| `.vue` | Vue |
| `.svelte` | Svelte |
| `.astro` | Astro |

Подсказки, наведение и проверка классов работают в строках `className` и
`class`, строковых переменных с именами `class`, `className` или `classes`, а
также внутри настроенных функций классов. CSS- и SCSS-файлы не сканируются:
расширение предназначено для разметки и кода компонентов.

## Требования

- Visual Studio Code 1.90 или новее.
- Node.js не требуется для установки расширения из Marketplace.

Лицензия: MIT.
