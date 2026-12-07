import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/text",
  title: "Шрифты",
  description:
    "font-* font-w-* leading-* letter-s-* font-family font-size font-weight line-height letter-spacing размер шрифта семейство начертание жирность высота строки межбуквенный интервал",
  image: "/og/docs.jpg",
  imageAlt: "Шрифты",
  index: true,
});

export default function DocsScssTextPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Шрифты"}</h1>
        <p className="text-gray-500">
          {
            "font-* font-w-* leading-* letter-s-* font-family font-size font-weight line-height letter-spacing размер шрифта семейство начертание жирность высота строки межбуквенный интервал"
          }
        </p>
      </article>
    </main>
  );
}
