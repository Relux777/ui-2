import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/object",
  title: "Изображения",
  description:
    "object-contain object-cover object-fill object-none object-scale-down object-center object-fit image video изображение картинки картинка видео заполнение обрезка",
  image: "/og/docs.jpg",
  imageAlt: "Изображения",
  index: true,
});

export default function DocsScssObjectPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Изображения"}</h1>
        <p className="text-gray-500">
          {
            "object-contain object-cover object-fill object-none object-scale-down object-center object-fit image video изображение картинки картинка видео заполнение обрезка"
          }
        </p>
      </article>
    </main>
  );
}
