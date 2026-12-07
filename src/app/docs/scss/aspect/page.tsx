import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/aspect",
  title: "Пропорции и box-sizing",
  description:
    "aspect-* aspect-square aspect-video aspect-auto box-border box-content aspect-ratio box-sizing пропорции соотношение сторон квадрат видео 16:9",
  image: "/og/docs.jpg",
  imageAlt: "Пропорции и box-sizing",
  index: true,
});

export default function DocsScssAspectPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">
          {"Пропорции и box-sizing"}
        </h1>
        <p className="text-gray-500">
          {
            "aspect-* aspect-square aspect-video aspect-auto box-border box-content aspect-ratio box-sizing пропорции соотношение сторон квадрат видео 16:9"
          }
        </p>
      </article>
    </main>
  );
}
