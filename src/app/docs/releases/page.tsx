import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/releases",
  title: "Обновления",
  description:
    "История выпусков RenDit UI. Версии, новые возможности и исправления.",
  image: "/og/docs.jpg",
  imageAlt: "Обновления RenDit UI",
  index: true,
});

export default function DocsReleasesPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">Обновления</h1>
        <p className="text-foreground-muted">
          История выпусков RenDit UI. Последние изменения собраны по версиям.
        </p>

        <section
          id="0-1-0"
          aria-labelledby="release-0-1-0"
          className="grid gap-16 mt-40 p-24 br-24 border bg-surface shadow-2"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-8">
            <h2 id="release-0-1-0" className="font-24 font-w-600">
              Версия 0.1.0
            </h2>
            <time
              dateTime="2026-12-06"
              className="font-13 text-foreground-muted"
            >
              6 декабря 2026
            </time>
          </div>
          <p className="font-14 text-foreground-muted">
            Первый выпуск RenDit UI: компоненты для React, SCSS-дизайн-токены и
            генератор CSS RenDit Code.
          </p>
        </section>
      </article>
    </main>
  );
}
