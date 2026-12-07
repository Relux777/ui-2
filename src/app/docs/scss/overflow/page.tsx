import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/overflow",
  title: "Переполнение",
  description:
    "overflow-auto overflow-hidden overflow-clip overflow-visible overflow-scroll overflow-x-* overflow-y-* overscroll-auto overscroll-contain overscroll-none overscroll-y-* прокрутка переполнение обрезка скролл",
  image: "/og/docs.jpg",
  imageAlt: "Переполнение",
  index: true,
});

export default function DocsScssOverflowPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Переполнение"}</h1>
        <p className="text-gray-500">
          {
            "overflow-auto overflow-hidden overflow-clip overflow-visible overflow-scroll overflow-x-* overflow-y-* overscroll-auto overscroll-contain overscroll-none overscroll-y-* прокрутка переполнение обрезка скролл"
          }
        </p>
      </article>
    </main>
  );
}
