import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/wrap",
  title: "Перенос и обрезка",
  description:
    "truncate text-ellipsis line-clamp-* whitespace-normal whitespace-nowrap whitespace-pre whitespace-pre-line whitespace-pre-wrap whitespace-break-spaces break-normal break-words break-all hyphens-auto hyphens-manual hyphens-none перенос обрезка многоточие",
  image: "/og/docs.jpg",
  imageAlt: "Перенос и обрезка",
  index: true,
});

export default function DocsScssWrapPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Перенос и обрезка"}</h1>
        <p className="text-gray-500">
          {
            "truncate text-ellipsis line-clamp-* whitespace-normal whitespace-nowrap whitespace-pre whitespace-pre-line whitespace-pre-wrap whitespace-break-spaces break-normal break-words break-all hyphens-auto hyphens-manual hyphens-none перенос обрезка многоточие"
          }
        </p>
      </article>
    </main>
  );
}
