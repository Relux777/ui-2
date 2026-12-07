import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/position",
  title: "Позиционирование",
  description:
    "static relative absolute fixed sticky position позиционирование позиция статическое относительное абсолютное фиксированное липкое",
  image: "/og/docs.jpg",
  imageAlt: "Позиционирование",
  index: true,
});

export default function DocsScssPositionPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Позиционирование"}</h1>
        <p className="text-gray-500">
          {
            "static relative absolute fixed sticky position позиционирование позиция статическое относительное абсолютное фиксированное липкое"
          }
        </p>
      </article>
    </main>
  );
}
