import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/grid-cells",
  title: "Размещение элементов",
  description:
    "col-span-* row-span-* col-span-full row-span-full col-start-* col-end-* row-start-* row-end-* grid-flow-row grid-flow-col grid-flow-dense grid-column grid-row ячейки размещение объединение",
  image: "/og/docs.jpg",
  imageAlt: "Размещение элементов",
  index: true,
});

export default function DocsScssGridCellsPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">
          {"Размещение элементов"}
        </h1>
        <p className="text-gray-500">
          {
            "col-span-* row-span-* col-span-full row-span-full col-start-* col-end-* row-start-* row-end-* grid-flow-row grid-flow-col grid-flow-dense grid-column grid-row ячейки размещение объединение"
          }
        </p>
      </article>
    </main>
  );
}
