import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/layers",
  title: "Слои каскада",
  description:
    "@layer cascade layers base utilities components порядок приоритет специфичность каскад слои",
  image: "/og/docs.jpg",
  imageAlt: "Слои каскада",
  index: true,
});

export default function DocsScssLayersPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Слои каскада"}</h1>
        <p className="text-gray-500">
          {
            "@layer cascade layers base utilities components порядок приоритет специфичность каскад слои"
          }
        </p>
      </article>
    </main>
  );
}
