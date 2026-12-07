import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/background",
  title: "Фоновое изображение",
  description:
    "bg-none bg-cover bg-contain bg-center bg-no-repeat background-image background-size background-position background-repeat фон картинка изображение позиция размер",
  image: "/og/docs.jpg",
  imageAlt: "Фоновое изображение",
  index: true,
});

export default function DocsScssBackgroundPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Фоновое изображение"}</h1>
        <p className="text-gray-500">
          {
            "bg-none bg-cover bg-contain bg-center bg-no-repeat background-image background-size background-position background-repeat фон картинка изображение позиция размер"
          }
        </p>
      </article>
    </main>
  );
}
