import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/outline",
  title: "Обводка",
  description:
    "outline outline-none outline-* outline-offset-* outline-color outline-width outline-style обводка контур фокус рамка снаружи",
  image: "/og/docs.jpg",
  imageAlt: "Обводка",
  index: true,
});

export default function DocsScssOutlinePage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Обводка"}</h1>
        <p className="text-gray-500">
          {
            "outline outline-none outline-* outline-offset-* outline-color outline-width outline-style обводка контур фокус рамка снаружи"
          }
        </p>
      </article>
    </main>
  );
}
