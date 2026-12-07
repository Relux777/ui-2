import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/flex",
  title: "Направление и перенос",
  description:
    "flex-row flex-row-reverse flex-col flex-col-reverse flex-wrap flex-nowrap flex-wrap-reverse direction wrap направление перенос строка колонка",
  image: "/og/docs.jpg",
  imageAlt: "Направление и перенос",
  index: true,
});

export default function DocsScssFlexPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">
          {"Направление и перенос"}
        </h1>
        <p className="text-gray-500">
          {
            "flex-row flex-row-reverse flex-col flex-col-reverse flex-wrap flex-nowrap flex-wrap-reverse direction wrap направление перенос строка колонка"
          }
        </p>
      </article>
    </main>
  );
}
