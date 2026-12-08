import { createPageMetadata } from "@/config/seo";
import { ComponentsFormDemo } from "./components-form-demo";

export const metadata = createPageMetadata({
  path: "/docs/components",
  title: "Компоненты",
  description:
    "Примеры компонентов RenDit UI: кнопки, поля ввода и формы с поиском по ключевым словам.",
  image: "/og/docs.jpg",
  imageAlt: "Компоненты RenDit UI",
  index: true,
});

const cardClassName = "grid gap-16 p-24 br-24 border bg-surface shadow-2";
const buttonClassName =
  "h-40 px-16 br-full font-13 font-w-600 transition hover:opacity-85";
const inputClassName =
  "h-44 w-full px-14 br-12 border bg-background outline-none focus:border-primary";

export default function DocsComponentsPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">Компоненты</h1>
        <p className="text-foreground-muted">
          Примеры кнопок, полей и форм в стиле RenDit UI. Используйте меню слева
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
        </div>
      </article>
    </main>
  );
}
