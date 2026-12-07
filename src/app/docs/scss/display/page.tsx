import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/display",
  title: "Отображение",
  description:
    "block inline inline-block flex inline-flex grid inline-grid contents table table-row table-cell flow-root list-item hidden display visible invisible isolate sr-only not-sr-only отображение скрыть показать",
  image: "/og/docs.jpg",
  imageAlt: "Отображение",
  index: true,
});

export default function DocsScssDisplayPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Отображение"}</h1>
        <p className="text-gray-500">
          {
            "block inline inline-block flex inline-flex grid inline-grid contents table table-row table-cell flow-root list-item hidden display visible invisible isolate sr-only not-sr-only отображение скрыть показать"
          }
        </p>
      </article>
    </main>
  );
}
