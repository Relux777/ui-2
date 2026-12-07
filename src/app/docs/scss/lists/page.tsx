import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/lists",
  title: "Списки",
  description:
    "list-disc list-decimal list-none list-inside list-outside list-style маркеры нумерация список списки",
  image: "/og/docs.jpg",
  imageAlt: "Списки",
  index: true,
});

export default function DocsScssListsPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Списки"}</h1>
        <p className="text-gray-500">
          {
            "list-disc list-decimal list-none list-inside list-outside list-style маркеры нумерация список списки"
          }
        </p>
      </article>
    </main>
  );
}
