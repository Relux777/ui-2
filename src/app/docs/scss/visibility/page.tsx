import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/visibility",
  title: "Видимость и доступность",
  description:
    "visible invisible sr-only not-sr-only visibility accessibility доступность скрытый невидимый screen reader скринридер",
  image: "/og/docs.jpg",
  imageAlt: "Видимость и доступность",
  index: true,
});

export default function DocsScssVisibilityPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">
          {"Видимость и доступность"}
        </h1>
        <p className="text-gray-500">
          {
            "visible invisible sr-only not-sr-only visibility accessibility доступность скрытый невидимый screen reader скринридер"
          }
        </p>
      </article>
    </main>
  );
}
