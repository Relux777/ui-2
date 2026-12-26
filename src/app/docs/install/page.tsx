import { createPageMetadata } from "@/config/seo";
import { DocsQuickLinksDesktop } from "../docs-quick-links";
import { InstallCodeBlock } from "./install-code-block";

export const metadata = createPageMetadata({
  path: "/docs/install",
  title: "Установка RenDit",
  description:
    "Установите RenDit Code в Next.js через npm, pnpm, Yarn или Bun. Выберите CSS или SCSS, найдите расширение VS Code и обновляйте движок.",
  image: "/og/docs.jpg",
  imageAlt: "Установка и обновление RenDit Code",
  index: true,
});

export default function DocsInstallPage() {
  return (
    <main className="flex min-w-0 pb-80">
      <article className="min-w-0 max-w-740 flex-1">
        <header className="relative isolate overflow-hidden mb-40 pt-8 pb-32">
          <div
            aria-hidden="true"
            className="absolute -right-80 -top-120 -z-10 size-280 br-full bg-violet-500/12 blur-64"
          />
          <h1 className="max-w-620 font-42/48 max-sm:font-34/40 font-w-600 mb-14">
            Установите RenDit в Next.js
          </h1>
          <p className="max-w-620 font-17/28 text-foreground-muted">
            Один мастер подключит CSS-движок, выбранные стили и команды
            разработки. Работает с npm, pnpm, Yarn и Bun.
          </p>
        </header>

        <section id="npm-install" className="scroll-mt-80">
          <div className="flex items-start gap-12 mb-16">
            <span className="grid place-items-center shrink-0 size-34 br-full bg-violet-500 text-white font-13 font-w-700 shadow-2">
              1
            </span>
            <h2 className="pt-2 font-24/32 font-w-600">
              Создайте проект и запустите RenDit
            </h2>
          </div>
          <p className="mb-16 font-15/26 text-foreground-muted">
            Для нового проекта создайте Next.js App Router и запустите мастер из
            папки проекта:
          </p>
          <InstallCodeBlock
            label="Новый проект · npm"
            language="PowerShell · npm"
            code={`npx create-next-app@latest my-app
cd my-app
npm create rendit@latest`}
          />
          <p className="mt-14 font-14/24 text-foreground-muted">
            Если Next.js-проект уже создан, перейдите в его корневую папку и
            выполните только{" "}
            <code className="font-mono">npm create rendit@latest</code>. Нужны
            Node.js 20.9 или новее и App Router. Для новой установки требуется
            подключение к npm Registry; публичные пакеты доступны без
            npm-аккаунта и платной подписки.
          </p>
        </section>

        <section id="package-managers" className="scroll-mt-80 mt-48">
          <h2 className="font-24/32 font-w-600 mb-12">
            npm, pnpm, Yarn или Bun
          </h2>
          <p className="mb-16 font-15/26 text-foreground-muted">
            Подойдут все четыре пакетных менеджера. Используйте команду,
            соответствующую lock-файлу проекта: установщик распознает{" "}
            <code className="font-mono">packageManager</code> в{" "}
            <code className="font-mono">package.json</code> (это поле имеет
            приоритет), а если его нет — lock-файл, и установит зависимости
            через этот менеджер.
          </p>
          <div className="grid gap-10">
            <InstallCodeBlock
              label="npm"
              language="PowerShell · npm"
              code={`npx create-next-app@latest my-app
cd my-app
npm create rendit@latest`}
            />
            <InstallCodeBlock
              label="pnpm"
              language="PowerShell · pnpm"
              code={`pnpm create next-app@latest my-app
cd my-app
pnpm create rendit@latest`}
            />
            <InstallCodeBlock
              label="Yarn Classic · v1"
              language="PowerShell · Yarn"
              code={`yarn create next-app my-app
cd my-app
yarn create rendit`}
            />
            <InstallCodeBlock
              label="Yarn Berry · v2+"
              language="PowerShell · Yarn"
              code={`yarn dlx create-next-app@latest my-app
cd my-app
yarn dlx create-rendit@latest`}
            />
            <InstallCodeBlock
              label="Bun"
              language="PowerShell · Bun"
              code={`bun create next-app@latest my-app
cd my-app
bunx create-rendit@latest`}
            />
          </div>
          <p className="mt-16 font-14/24 text-foreground-muted">
            Команда <code className="font-mono">npm create rendit@latest</code>{" "}
            — это пример для npm, а не требование. Для Yarn Classic используйте
            <code className="font-mono"> yarn create rendit</code>; в Yarn Berry
            — <code className="font-mono">yarn dlx create-rendit@latest</code>.
            При этом установленные зависимости и lock-файл остаются под
            управлением выбранного менеджера.
          </p>
        </section>

        <section id="choices" className="scroll-mt-80 mt-48">
          <div className="flex items-start gap-12 mb-16">
            <span className="grid place-items-center shrink-0 size-34 br-full bg-violet-500 text-white font-13 font-w-700 shadow-2">
              2
            </span>
            <h2 className="pt-2 font-24/32 font-w-600">
              Выберите, что установить
            </h2>
          </div>
          <p className="mb-16 font-15/26 text-foreground-muted">
            Перемещайтесь стрелками ↑ и ↓, подтвердите выбор клавишей Enter.
            Рекомендуемый вариант подключает и движок, и расширение редактора.
          </p>
          <InstallCodeBlock
            label="Меню установщика"
            language="Интерактивный выбор"
            code={`Что установить?
› Движок + расширение VS Code (рекомендуем)
  Движок RenDit Code
  Только расширение VS Code`}
          />
          <p className="mt-16 mb-12 font-15/26 text-foreground-muted">
            Если выбран движок, установщик спросит, какой комплект стилей
            подключить. Выбор расширения без движка второго вопроса не
            показывает:
          </p>
          <InstallCodeBlock
            label="Формат стилей"
            language="Интерактивный выбор"
            code={`Какой формат стилей подключить?
› RenDit CSS (современный CSS, без Sass)
  RenDit SCSS (токены и стили на Sass)`}
          />
        </section>

        <section id="styles" className="scroll-mt-80 mt-48">
          <h2 className="font-24/32 font-w-600 mb-12">CSS или SCSS?</h2>
          <p className="mb-18 font-15/26 text-foreground-muted">
            Оба варианта содержат базовые стили, дизайн-токены и сбрасываемые
            стили RenDit. Движок читает токены и создаёт CSS-классы для цветов,
            теней, скруглений и других значений.
          </p>
          <div className="grid sm:grid-cols-2 gap-18">
            <div className="grid content-start gap-10">
              <h3 className="font-17/24 font-w-600">RenDit CSS</h3>
              <p className="font-14/22 text-foreground-muted">
                Готовый нативный CSS, который браузер подключает напрямую. Sass
                не требуется; хороший выбор для нового проекта.
              </p>
              <code className="font-12 text-foreground-muted">
                src/assets/css/rendit.css
              </code>
            </div>
            <div className="grid content-start gap-10">
              <h3 className="font-17/24 font-w-600">RenDit SCSS</h3>
              <p className="font-14/22 text-foreground-muted">
                Исходные SCSS-токены можно менять и расширять. Для него
                установщик добавит пакет <code className="font-mono">sass</code>
                .
              </p>
              <code className="font-12 text-foreground-muted">
                src/assets/scss/RenDit_UI.scss
              </code>
            </div>
          </div>
          <p className="mt-18 font-14/24 text-foreground-muted">
            В обоих вариантах RenDit Code генерирует отдельный файл утилит и
            добавляет импорты в корневой App Router layout.
          </p>
        </section>

        <section id="options" className="scroll-mt-80 mt-48">
          <h2 className="font-24/32 font-w-600 mb-12">Запуск без меню</h2>
          <p className="mb-16 font-15/26 text-foreground-muted">
            Например, чтобы установить только движок с SCSS. Для npm аргументы
            установщика отделяются от аргументов npm двойным дефисом:
          </p>
          <div className="grid gap-10">
            <InstallCodeBlock
              label="npm · движок и SCSS"
              language="npm"
              code="npm create rendit@latest -- --engine-only --style scss"
            />
            <InstallCodeBlock
              label="pnpm · движок и SCSS"
              language="pnpm"
              code="pnpm create rendit@latest --engine-only --style scss"
            />
            <InstallCodeBlock
              label="Yarn Classic · движок и SCSS"
              language="Yarn Classic"
              code="yarn create rendit --engine-only --style scss"
            />
            <InstallCodeBlock
              label="Yarn Berry · движок и SCSS"
              language="Yarn Berry"
              code="yarn dlx create-rendit@latest --engine-only --style scss"
            />
            <InstallCodeBlock
              label="Bun · движок и SCSS"
              language="Bun"
              code="bunx create-rendit@latest --engine-only --style scss"
            />
            <InstallCodeBlock
              label="Движок и CSS · рекомендуемый комплект"
              language="npm"
              code="npm create rendit@latest -- --yes"
            />
            <InstallCodeBlock
              label="Только расширение VS Code"
              language="npm"
              code="npm create rendit@latest -- --vscode-only"
            />
            <InstallCodeBlock
              label="Указать папку проекта"
              language="npm"
              code="npm create rendit@latest -- --dir ../my-app"
            />
          </div>
          <p className="mt-16 font-14/24 text-foreground-muted">
            Полный список можно посмотреть командой{" "}
            <code className="font-mono">
              npm create rendit@latest -- --help
            </code>
            .
          </p>
        </section>

        <section id="what-changes" className="scroll-mt-80 mt-48">
          <h2 className="font-24/32 font-w-600 mb-12">
            Что установщик настроит за вас
          </h2>
          <ul className="grid gap-10 text-15/24 text-foreground-muted">
            <li>
              Определит выбранный пакетный менеджер и обновит зависимости.
            </li>
            <li>
              Добавит <code className="font-mono">rendit-engine</code> и команды
              генерации CSS для разработки и production-сборки.
            </li>
            <li>
              Скопирует выбранные стили, не перезаписывая уже существующие
              файлы.
            </li>
            <li>
              Создаст <code className="font-mono">rendit.config.mjs</code> с
              путями и настройками выбранного CSS/SCSS-варианта.
            </li>
            <li>
              Подключит базовые и генерируемые стили в Next.js App Router
              layout.
            </li>
            <li>
              При выборе SCSS добавит пакет{" "}
              <code className="font-mono">sass</code>. При выборе CSS Sass не
              устанавливается.
            </li>
            <li>
              Сохранит прежние команды <code className="font-mono">dev</code> и{" "}
              <code className="font-mono">build</code> под именами{" "}
              <code className="font-mono">next:dev</code> и{" "}
              <code className="font-mono">next:build</code>, если заменяет их.
            </li>
          </ul>
          <p className="mt-16 font-14/24 text-foreground-muted">
            Существующий <code className="font-mono">rendit.config.mjs</code>{" "}
            установщик намеренно не перезаписывает. Для уже подключённого движка
            обновите зависимость штатной командой своего менеджера.
          </p>
        </section>

        <section id="update" className="scroll-mt-80 mt-48">
          <h2 className="font-24/32 font-w-600 mb-12">Обновление</h2>
          <p className="mb-16 font-15/26 text-foreground-muted">
            Обновляйте движок тем же пакетным менеджером, которым установили
            проект. Например:
          </p>
          <div className="grid gap-10">
            <InstallCodeBlock
              label="npm"
              language="npm"
              code="npm install --save-dev rendit-engine@latest"
            />
            <InstallCodeBlock
              label="pnpm"
              language="pnpm"
              code="pnpm add --save-dev rendit-engine@latest"
            />
            <InstallCodeBlock
              label="Yarn Classic · v1"
              language="Yarn Classic"
              code="yarn add --dev rendit-engine@latest"
            />
            <InstallCodeBlock
              label="Yarn Berry · v2+"
              language="Yarn Berry"
              code="yarn up rendit-engine@latest"
            />
            <InstallCodeBlock
              label="Bun"
              language="Bun"
              code="bun add --dev rendit-engine@latest"
            />
          </div>
          <p className="mt-16 font-14/24 text-foreground-muted">
            Команда устанавливает последнюю опубликованную версию движка и
            обновляет файлы зависимостей проекта. Расширение VS Code — отдельный
            пакет Marketplace; VS Code обновляет его автоматически. Чтобы
            переустановить вручную, выполните{" "}
            <code className="font-mono">
              code --install-extension rendit.rendit-code --force
            </code>
            .
          </p>
        </section>

        <section id="versions" className="scroll-mt-80 mt-48">
          <h2 className="font-24/32 font-w-600 mb-12">
            Версии и совместимость
          </h2>
          <p className="mb-16 font-15/26 text-foreground-muted">
            Установщик выводит свою версию и версию движка перед меню. Версии
            можно посмотреть отдельно:
          </p>
          <div className="grid gap-10">
            <InstallCodeBlock
              label="Версия установщика"
              language="npm"
              code="npm view create-rendit version"
            />
            <InstallCodeBlock
              label="Версия движка"
              language="npm"
              code="npm view rendit-engine version"
            />
            <InstallCodeBlock
              label="Задать версию установщика"
              language="npm"
              code="npm create rendit@0.1.1"
            />
          </div>
          <p className="mt-16 font-14/24 text-foreground-muted">
            Требуется Node.js 20.9 или новее для Next.js 16. Расширению нужен VS
            Code 1.90+. Установщик, движок и расширение выпускаются независимо и
            могут иметь разные номера версий.
          </p>
          <p className="mt-12 font-14/24 text-foreground-muted">
            Если команда установки вернула{" "}
            <code className="font-mono">E404</code>, проверьте доступность
            пакетов и адрес npm Registry. Ожидаемый адрес:
            <code className="font-mono"> https://registry.npmjs.org/</code>.
          </p>
          <div className="mt-12 grid gap-10">
            <InstallCodeBlock
              label="Проверить установщик"
              language="npm"
              code="npm view create-rendit version"
            />
            <InstallCodeBlock
              label="Проверить движок"
              language="npm"
              code="npm view rendit-engine version"
            />
            <InstallCodeBlock
              label="Проверить registry"
              language="npm"
              code="npm config get registry"
            />
          </div>
        </section>

        <section id="vscode" className="scroll-mt-80 mt-48">
          <h2 className="font-24/32 font-w-600 mb-12">
            Установка расширения VS Code
          </h2>
          <p className="font-15/26 text-foreground-muted">
            Откройте VS Code, перейдите в Extensions сочетанием{" "}
            <code className="font-mono">Ctrl+Shift+X</code> и найдите по точному
            ID: <code className="font-mono">@id:rendit.rendit-code</code>.
            Выберите <strong>RenDit Code — подсказки классов</strong> от
            издателя <code className="font-mono">RenDit</code> и нажмите
            Install.
          </p>
          <p className="mt-12 font-14/24 text-foreground-muted">
            Можно установить из терминала:{" "}
            <code className="font-mono">
              code --install-extension rendit.rendit-code
            </code>
            . Страница расширения:{" "}
            <a
              className="text-secondary underline underline-offset-4"
              href="https://marketplace.visualstudio.com/items?itemName=rendit.rendit-code"
              target="_blank"
              rel="noreferrer"
            >
              RenDit Code в Visual Studio Marketplace
            </a>
            .
          </p>
          <p className="mt-12 font-14/24 text-foreground-muted">
            Если команда <code className="font-mono">code</code> недоступна на
            Windows, закройте и снова откройте терминал, затем проверьте{" "}
            <code className="font-mono">where.exe code</code>. На macOS
            выполните в Command Palette VS Code команду{" "}
            <code className="font-mono">
              Shell Command: Install 'code' command in PATH
            </code>
            . Затем найдите расширение по ID выше.
          </p>
          <p className="mt-12 font-14/24 text-foreground-muted">
            Автодополнение включается в доверенной папке и работает в TSX, JSX,
            TypeScript, JavaScript, HTML, Markdown/MDX, Vue, Svelte и Astro.
            Установка только расширения не добавляет движок и стили в проект.
          </p>
        </section>
      </article>

      <DocsQuickLinksDesktop />
    </main>
  );
}
