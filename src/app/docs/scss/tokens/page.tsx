import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/tokens",
  title: "Токены и CSS-переменные",
  description:
    "tokens token css variables custom properties var(--...) --color --spacing --radius --shadow переменные токены собственные значения",
  image: "/og/docs.jpg",
  imageAlt: "Токены и CSS-переменные",
  index: true,
});

export default function DocsScssTokensPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">
          {"Токены и CSS-переменные"}
        </h1>
        <p className="text-gray-500">
          {
            "tokens token css variables custom properties var(--...) --color --spacing --radius --shadow переменные токены собственные значения"
          }
        </p>
      </article>
    </main>
  );
}
