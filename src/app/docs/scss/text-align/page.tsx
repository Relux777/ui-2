import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/text-align",
  title: "Выравнивание текста",
  description:
    "text-left text-center text-right text-justify text-start text-end text-wrap text-nowrap text-balance text-pretty text-align выравнивание текста",
  image: "/og/docs.jpg",
  imageAlt: "Выравнивание текста",
  index: true,
});

export default function DocsScssTextAlignPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Выравнивание текста"}</h1>
        <p className="text-gray-500">
          {
            "text-left text-center text-right text-justify text-start text-end text-wrap text-nowrap text-balance text-pretty text-align выравнивание текста"
          }
        </p>
      </article>
    </main>
  );
}
