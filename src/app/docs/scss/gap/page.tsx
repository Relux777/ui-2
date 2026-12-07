import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/gap",
  title: "Промежутки",
  description:
    "gap-* gap-x-* gap-y-* space-x-* space-y-* column-gap row-gap расстояние промежуток расстояния между элементами",
  image: "/og/docs.jpg",
  imageAlt: "Промежутки",
  index: true,
});

export default function DocsScssGapPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Промежутки"}</h1>
        <p className="text-gray-500">
          {
            "gap-* gap-x-* gap-y-* space-x-* space-y-* column-gap row-gap расстояние промежуток расстояния между элементами"
          }
        </p>
      </article>
    </main>
  );
}
