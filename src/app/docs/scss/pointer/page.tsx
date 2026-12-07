import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/pointer",
  title: "Касание и выделение",
  description:
    "pointer-events-none pointer-events-auto select-none select-text select-all touch-auto touch-none touch-manipulation touch-pan-x touch-pan-y взаимодействие касание выделение текста сенсорный экран",
  image: "/og/docs.jpg",
  imageAlt: "Касание и выделение",
  index: true,
});

export default function DocsScssPointerPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Касание и выделение"}</h1>
        <p className="text-gray-500">
          {
            "pointer-events-none pointer-events-auto select-none select-text select-all touch-auto touch-none touch-manipulation touch-pan-x touch-pan-y взаимодействие касание выделение текста сенсорный экран"
          }
        </p>
      </article>
    </main>
  );
}
