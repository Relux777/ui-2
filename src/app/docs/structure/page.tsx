import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/structure",
  title: "Структура проекта",
  description:
    "structure project folders files src app components assets scss generated css структура проекта папки файлы",
  image: "/og/docs.jpg",
  imageAlt: "Структура проекта",
  index: true,
});

export default function DocsStructurePage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Структура проекта"}</h1>
        <p className="text-gray-500">
          {
            "structure project folders files src app components assets scss generated css структура проекта папки файлы"
          }
        </p>
      </article>
    </main>
  );
}
