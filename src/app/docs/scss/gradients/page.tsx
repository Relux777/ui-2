import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/gradients",
  title: "Градиенты",
  description:
    "bg-gradient-* bg-[linear-gradient(...)] linear-gradient radial-gradient gradients градиент градиенты переход цвета",
  image: "/og/docs.jpg",
  imageAlt: "Градиенты",
  index: true,
});

export default function DocsScssGradientsPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Градиенты"}</h1>
        <p className="text-gray-500">
          {
            "bg-gradient-* bg-[linear-gradient(...)] linear-gradient radial-gradient gradients градиент градиенты переход цвета"
          }
        </p>
      </article>
    </main>
  );
}
