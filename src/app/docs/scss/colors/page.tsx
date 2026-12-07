import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/colors",
  title: "Цвета и палитра",
  description:
    "color colors palette bg-* text-* border-* outline-* decoration-* fill-* stroke-* accent-* caret-* /50 alpha opacity hex rgb hsl oklch цвет цвета палитра прозрачность контраст",
  image: "/og/docs.jpg",
  imageAlt: "Цвета и палитра",
  index: true,
});

export default function DocsScssColorsPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Цвета и палитра"}</h1>
        <p className="text-gray-500">
          {
            "color colors palette bg-* text-* border-* outline-* decoration-* fill-* stroke-* accent-* caret-* /50 alpha opacity hex rgb hsl oklch цвет цвета палитра прозрачность контраст"
          }
        </p>
      </article>
    </main>
  );
}
