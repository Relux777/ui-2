import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/scroll",
  title: "Прокрутка",
  description:
    "scroll-smooth scroll-mt-* scroll-pt-* scrollbar-thin scrollbar-none overflow-auto overflow-hidden overscroll-auto overscroll-contain overscroll-none скролл прокрутка полоса прокрутки скрыть scrollbar",
  image: "/og/docs.jpg",
  imageAlt: "Прокрутка",
  index: true,
});

export default function DocsScssScrollPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Прокрутка"}</h1>
        <p className="text-gray-500">
          {
            "scroll-smooth scroll-mt-* scroll-pt-* scrollbar-thin scrollbar-none overflow-auto overflow-hidden overscroll-auto overscroll-contain overscroll-none скролл прокрутка полоса прокрутки скрыть scrollbar"
          }
        </p>
      </article>
    </main>
  );
}
