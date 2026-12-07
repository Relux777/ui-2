import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/grid",
  title: "Колонки, строки и автосетка",
  description:
    "grid-cols-* grid-rows-* grid-cols-none grid-rows-none grid-cols-subgrid grid-rows-subgrid grid-fill-* grid-fit-* auto-fill auto-fit repeat minmax колонки строки сетка автоматическая адаптивная",
  image: "/og/docs.jpg",
  imageAlt: "Колонки, строки и автосетка",
  index: true,
});

export default function DocsScssGridPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">
          {"Колонки, строки и автосетка"}
        </h1>
        <p className="text-gray-500">
          {
            "grid-cols-* grid-rows-* grid-cols-none grid-rows-none grid-cols-subgrid grid-rows-subgrid grid-fill-* grid-fit-* auto-fill auto-fit repeat minmax колонки строки сетка автоматическая адаптивная"
          }
        </p>
      </article>
    </main>
  );
}
