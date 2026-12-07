import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/code/scanning",
  title: "Динамические классы",
  description:
    "scanner scanning scan safelist content source dynamic classes generated генерация сканирование динамические классы список исключения файлы поиск классов",
  image: "/og/docs.jpg",
  imageAlt: "Динамические классы",
  index: true,
});

export default function DocsCodeScanningPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Динамические классы"}</h1>
        <p className="text-gray-500">
          {
            "scanner scanning scan safelist content source dynamic classes generated генерация сканирование динамические классы список исключения файлы поиск классов"
          }
        </p>
      </article>
    </main>
  );
}
