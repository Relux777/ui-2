import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/opacity",
  title: "Прозрачность",
  description:
    "opacity-* opacity-0 opacity-50 opacity-100 alpha прозрачность прозрачный непрозрачность",
  image: "/og/docs.jpg",
  imageAlt: "Прозрачность",
  index: true,
});

export default function DocsScssOpacityPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Прозрачность"}</h1>
        <p className="text-gray-500">
          {
            "opacity-* opacity-0 opacity-50 opacity-100 alpha прозрачность прозрачный непрозрачность"
          }
        </p>
      </article>
    </main>
  );
}
