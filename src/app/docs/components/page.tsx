import { Menu } from "@/components/ui/Menu";
import { Switch } from "@/components/ui/Switch";
import { TabBar } from "@/components/ui/TabBar";
import { createPageMetadata } from "@/config/seo";
import { ComponentsCodeExample } from "./components-code-example";
import { ComponentsFormDemo } from "./components-form-demo";
import { SpecularHighlightDemo } from "./specular-highlight-demo";

export const metadata = createPageMetadata({
  path: "/docs/components",
  title: "Компоненты",
  description:
    "Примеры компонентов RenDit UI: кнопки, формы, переключатели, вкладки и меню.",
  image: "/og/docs.jpg",
  imageAlt: "Компоненты RenDit UI",
  index: true,
});

const cardClassName = "grid gap-16 p-24 br-24 border bg-surface shadow-2";
const buttonClassName =
  "h-40 px-16 br-full font-13 font-w-600 transition hover:opacity-85";
const inputClassName =
  "h-44 w-full px-14 br-12 border bg-background outline-none focus:border-primary";
const specularCodeExample = `import { createLensOptics } from "@/components/ui/_internal/create-lens-optics";

const optics = createLensOptics(
  width,
  height,
  window.devicePixelRatio || 1,
  specularAngle,
);

for (const node of [filter, displacementMap]) {
  node.setAttribute("x", String(-optics.pad));
  node.setAttribute("y", String(-optics.pad));
  node.setAttribute("width", String(width + optics.pad * 2));
  node.setAttribute("height", String(height + optics.pad * 2));
}

displacementMap.setAttribute("href", optics.displacement);
displacement.setAttribute("scale", String(optics.scale));
lens.style.setProperty("--lens-rim-image", \`url("\${optics.rim}")\`);`;

export default function DocsComponentsPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">Компоненты</h1>
        <p className="text-foreground-muted">
          Примеры элементов интерфейса в стиле RenDit UI. Используйте меню слева
          или поиск по названию и ключевым словам.
        </p>

        <div className="grid gap-32 mt-40">
          <section id="buttons" className={cardClassName}>
            <div>
              <h2 className="font-22 font-w-600">Кнопки</h2>
              <p className="mt-6 font-14 text-foreground-muted">
                Состояния и варианты оформления для действий.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-10">
              <button
                type="button"
                className={`${buttonClassName} bg-primary text-primary-foreground`}
              >
                Основное действие
              </button>
              <button
                type="button"
                className={`${buttonClassName} border bg-surface`}
              >
                Вторичное
              </button>
              <button
                type="button"
                className={`${buttonClassName} text-foreground-muted`}
              >
                Тихое действие
              </button>
              <button
                type="button"
                disabled
                className={`${buttonClassName} bg-primary text-primary-foreground disabled:opacity-50`}
              >
                Недоступно
              </button>
            </div>
          </section>

          <section id="fields" className={cardClassName}>
            <div>
              <h2 className="font-22 font-w-600">Поля ввода</h2>
              <p className="mt-6 font-14 text-foreground-muted">
                Подписывайте каждое поле и задавайте подходящий тип ввода.
              </p>
            </div>
            <div className="grid gap-16 sm:grid-cols-2">
              <label className="grid gap-8 font-14 font-w-500">
                Имя
                <input
                  type="text"
                  name="name"
                  placeholder="Например, Анна"
                  className={inputClassName}
                />
              </label>
              <label className="grid gap-8 font-14 font-w-500">
                Электронная почта
                <input
                  type="email"
                  name="email"
                  placeholder="name@example.com"
                  className={inputClassName}
                />
              </label>
            </div>
          </section>

          <section id="forms" className={cardClassName}>
            <div>
              <h2 className="font-22 font-w-600">Форма</h2>
              <p className="mt-6 font-14 text-foreground-muted">
                Пример формы с подписями, обязательными полями и подтверждением
                отправки без передачи данных на сервер.
              </p>
            </div>
            <ComponentsFormDemo
              buttonClassName={`${buttonClassName} bg-primary text-primary-foreground`}
              inputClassName={inputClassName}
            />
          </section>

          <section id="switch" className={cardClassName}>
            <div className="grid gap-6">
              <h2 className="font-22 font-w-600">Переключатель</h2>
              <p className="font-14 text-foreground-muted">
                Используйте для независимой настройки, которая применяется
                сразу. Переключайте нажатием или перетаскиванием ползунка;
                клавиатура и скринридер распознают состояние элемента.
              </p>
            </div>
            <div className="grid gap-8 max-w-500">
              <Switch
                label="Показывать уведомления"
                description="Пример включённого состояния"
                defaultChecked
              />
              <Switch
                label="Сохранять историю"
                description="Пример выключенного состояния"
              />
              <Switch label="Недоступная настройка" disabled />
            </div>
            <ComponentsCodeExample
              filename="switch-example.tsx"
              code={`<Switch
  label="Показывать уведомления"
  description="Получать важные обновления"
  defaultChecked
/>`}
            />
            <p className="font-13 text-foreground-muted">
              Для внешнего управления передайте{" "}
              <code className="font-mono">checked</code> и{" "}
              <code className="font-mono">onCheckedChange</code>; для локального
              — используйте <code className="font-mono">defaultChecked</code>.
            </p>
          </section>

          <section id="tab-bar" className={cardClassName}>
            <div className="grid gap-6">
              <h2 className="font-22 font-w-600">Панель вкладок</h2>
              <p className="font-14 text-foreground-muted">
                Переключает связанные панели содержимого нажатием или
                перетаскиванием линзы. Поддерживает клавиши стрелок, Home и End,
                а также связи tab/tabpanel для вспомогательных технологий.
              </p>
              <p className="font-13 text-foreground-muted">
                Для переноса в проект скопируйте{" "}
                <code className="font-mono">ui/TabBar</code> и общие файлы из{" "}
                <code className="font-mono">ui/_internal</code>; для SCSS
                Modules потребуется пакет{" "}
                <code className="font-mono">sass</code>. Пример ниже можно
                скопировать или скачать.
              </p>
            </div>
            <div
              className="br-24 p-16"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, transparent 39.5%, rgb(255 255 255 / 55%) 39.8%, transparent 40.1%), linear-gradient(135deg, #d7edce 0%, #a69adf 33%, #5600c6 58%, #7800a8 100%)",
              }}
            >
              <TabBar
                label="Срок отчёта"
                defaultValue="week"
                tabs={[
                  {
                    id: "day",
                    label: "День",
                    content: <p className="font-14">Данные за сегодня.</p>,
                  },
                  {
                    id: "week",
                    label: "Неделя",
                    content: (
                      <p className="font-14">Сводка за последние семь дней.</p>
                    ),
                  },
                  {
                    id: "month",
                    label: "Месяц",
                    content: <p className="font-14">Обзор за текущий месяц.</p>,
                  },
                ]}
              />
            </div>
            <ComponentsCodeExample
              filename="tab-bar-example.tsx"
              code={`<TabBar
  label="Срок отчёта"
  defaultValue="week"
  tabs={[
    { id: "day", label: "День", content: <p>Данные за сегодня.</p> },
    { id: "week", label: "Неделя", content: <p>Сводка за неделю.</p> },
    { id: "month", label: "Месяц", content: <p>Обзор за месяц.</p> },
  ]}
/>`}
            />
            <p className="font-13 text-foreground-muted">
              Вкладки должны переключать связанное содержимое, а не выполнять
              переход на другой URL. Для навигации между страницами используйте
              ссылки.
            </p>
          </section>

          <section id="specular-highlight" className={cardClassName}>
            <div className="grid gap-6">
              <h2 className="font-22 font-w-600">Блик жидкого стекла</h2>
              <p className="font-14 text-foreground-muted">
                Изменяйте угол источника света: блик следует за направлением
                нормали по краю линзы. Попробуйте перетащить ползунок на
                телефоне или клавишами со стрелками.
              </p>
            </div>
            <SpecularHighlightDemo />
            <ComponentsCodeExample
              filename="specular-highlight.ts"
              code={specularCodeExample}
            />
            <p className="font-13 text-foreground-muted">
              Карта преломления задаёт форму линзы, а угол управляет только
              направлением блика.
            </p>
          </section>

          <section id="menu" className={cardClassName}>
            <div className="grid gap-6">
              <h2 className="font-22 font-w-600">Выпадающее меню</h2>
              <p className="font-14 text-foreground-muted">
                Нативный disclosure-список для редких действий и ссылок. Пункты
                можно пролистывать перетаскиванием; выбор срабатывает при
                отпускании. Меню закрывается по Escape, щелчку вне меню и после
                выбора, а положение подстраивается к свободному месту.
              </p>
            </div>
            <div className="flex justify-start py-8">
              <Menu
                label="Разделы"
                items={[
                  {
                    id: "buttons",
                    label: "Кнопки",
                    href: "/docs/components#buttons",
                  },
                  {
                    id: "switch",
                    label: "Переключатели",
                    href: "/docs/components#switch",
                  },
                  {
                    id: "tab-bar",
                    label: "Вкладки",
                    href: "/docs/components#tab-bar",
                    separatorBefore: true,
                  },
                ]}
              />
            </div>
            <ComponentsCodeExample
              filename="menu-example.tsx"
              code={`<Menu
  label="Действия"
  align="end"
  items={[
    { id: "profile", label: "Профиль", href: "/profile" },
    { id: "settings", label: "Настройки", onSelect: () => console.log("settings") },
    { id: "archive", label: "Архив", disabled: true },
  ]}
/>`}
            />
            <p className="font-13 text-foreground-muted">
              Для простых ссылок предпочтительны обычные навигационные ссылки.
              Меню удобно, когда список второстепенных действий нужно свернуть.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
