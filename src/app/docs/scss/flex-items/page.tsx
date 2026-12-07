import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/flex-items",
  title: "Flex-элементы",
  description:
    "flex-1 flex-auto flex-initial flex-none flex-[...] basis-* grow grow-0 shrink shrink-0 order-* order-first order-last order-none flex-grow flex-shrink flex-basis порядок размер элемента",
  image: "/og/docs.jpg",
  imageAlt: "Flex-элементы",
  index: true,
});

export default function DocsScssFlexItemsPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Flex-элементы"}</h1>
        <p className="text-gray-500">
          {
            "flex-1 flex-auto flex-initial flex-none flex-[...] basis-* grow grow-0 shrink shrink-0 order-* order-first order-last order-none flex-grow flex-shrink flex-basis порядок размер элемента"
          }
        </p>
      </article>
    </main>
  );
}
