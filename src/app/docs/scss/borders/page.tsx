import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/borders",
  title: "Границы",
  description:
    "border border-0 border-2 border-x-* border-y-* border-t-* border-r-* border-b-* border-l-* border-s-* border-e-* border-solid border-dashed border-dotted border-none border-color border-width рамка границы толщина сторона цвет",
  image: "/og/docs.jpg",
  imageAlt: "Границы",
  index: true,
});

export default function DocsScssBordersPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Границы"}</h1>
        <p className="text-gray-500">
          {
            "border border-0 border-2 border-x-* border-y-* border-t-* border-r-* border-b-* border-l-* border-s-* border-e-* border-solid border-dashed border-dotted border-none border-color border-width рамка границы толщина сторона цвет"
          }
        </p>
      </article>
    </main>
  );
}
