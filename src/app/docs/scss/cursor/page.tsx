import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/cursor",
  title: "Курсор",
  description:
    "cursor-auto cursor-default cursor-pointer cursor-text cursor-move cursor-help cursor-not-allowed cursor-none cursor-grab cursor-grabbing cursor-zoom-in курсор указатель мышь",
  image: "/og/docs.jpg",
  imageAlt: "Курсор",
  index: true,
});

export default function DocsScssCursorPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Курсор"}</h1>
        <p className="text-gray-500">
          {
            "cursor-auto cursor-default cursor-pointer cursor-text cursor-move cursor-help cursor-not-allowed cursor-none cursor-grab cursor-grabbing cursor-zoom-in курсор указатель мышь"
          }
        </p>
      </article>
    </main>
  );
}
