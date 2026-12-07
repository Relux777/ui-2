import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/content",
  title: "Псевдоэлементы",
  description:
    "content-* content-none before after ::before ::after псевдоэлемент псевдоэлементы содержимое",
  image: "/og/docs.jpg",
  imageAlt: "Псевдоэлементы",
  index: true,
});

export default function DocsScssContentPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Псевдоэлементы"}</h1>
        <p className="text-gray-500">
          {
            "content-* content-none before after ::before ::after псевдоэлемент псевдоэлементы содержимое"
          }
        </p>
      </article>
    </main>
  );
}
