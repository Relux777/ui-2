import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/row",
  title: "12-колоночная сетка",
  description:
    "row col col-auto col-1 col-2 col-3 col-4 col-5 col-6 col-7 col-8 col-9 col-10 col-11 col-12 offset-* gutter-* gutter-x-* gutter-y-* 12 columns bootstrap колонки сетка отступы между колонками",
  image: "/og/docs.jpg",
  imageAlt: "12-колоночная сетка",
  index: true,
});

export default function DocsScssRowPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"12-колоночная сетка"}</h1>
        <p className="text-gray-500">
          {
            "row col col-auto col-1 col-2 col-3 col-4 col-5 col-6 col-7 col-8 col-9 col-10 col-11 col-12 offset-* gutter-* gutter-x-* gutter-y-* 12 columns bootstrap колонки сетка отступы между колонками"
          }
        </p>
      </article>
    </main>
  );
}
