import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/transform",
  title: "Трансформации",
  description:
    "translate-x-* translate-y-* scale-* rotate-* origin-center origin-top origin-bottom origin-left origin-right transform translate scale rotate transform-origin перемещение поворот масштаб увеличение уменьшение",
  image: "/og/docs.jpg",
  imageAlt: "Трансформации",
  index: true,
});

export default function DocsScssTransformPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Трансформации"}</h1>
        <p className="text-gray-500">
          {
            "translate-x-* translate-y-* scale-* rotate-* origin-center origin-top origin-bottom origin-left origin-right transform translate scale rotate transform-origin перемещение поворот масштаб увеличение уменьшение"
          }
        </p>
      </article>
    </main>
  );
}
