import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/blur",
  title: "Размытие",
  description:
    "blur-* blur-none backdrop-blur-* backdrop-blur-none filter backdrop-filter размытие блюр задний фон стекло glass",
  image: "/og/docs.jpg",
  imageAlt: "Размытие",
  index: true,
});

export default function DocsScssBlurPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Размытие"}</h1>
        <p className="text-gray-500">
          {
            "blur-* blur-none backdrop-blur-* backdrop-blur-none filter backdrop-filter размытие блюр задний фон стекло glass"
          }
        </p>
      </article>
    </main>
  );
}
