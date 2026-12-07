import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/z-index",
  title: "Z-index",
  description:
    "z-* z-0 z-10 z-20 z-auto z-index zindex слои наложение порядок глубина",
  image: "/og/docs.jpg",
  imageAlt: "Z-index",
  index: true,
});

export default function DocsScssZIndexPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Z-index"}</h1>
        <p className="text-gray-500">
          {
            "z-* z-0 z-10 z-20 z-auto z-index zindex слои наложение порядок глубина"
          }
        </p>
      </article>
    </main>
  );
}
