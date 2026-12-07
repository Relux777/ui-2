import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/width",
  title: "Ширина",
  description:
    "w-* min-w-* max-w-* size-* w-auto w-full w-min w-max w-fit min-w-0 max-w-none width min-width max-width inline-size ширина минимальная максимальная ограничение размер",
  image: "/og/docs.jpg",
  imageAlt: "Ширина",
  index: true,
});

export default function DocsScssWidthPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Ширина"}</h1>
        <p className="text-gray-500">
          {
            "w-* min-w-* max-w-* size-* w-auto w-full w-min w-max w-fit min-w-0 max-w-none width min-width max-width inline-size ширина минимальная максимальная ограничение размер"
          }
        </p>
      </article>
    </main>
  );
}
