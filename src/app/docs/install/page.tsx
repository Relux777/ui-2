import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/install",
  title: "Установка",
  description:
    "install installation download setup npm pnpm yarn bun next.js nextjs scss установка скачать загрузить подключение настройка",
  image: "/og/docs.jpg",
  imageAlt: "Установка",
  index: true,
});

export default function DocsInstallPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Установка"}</h1>
        <p className="text-gray-500">
          {
            "install installation download setup npm pnpm yarn bun next.js nextjs scss установка скачать загрузить подключение настройка"
          }
        </p>
      </article>
    </main>
  );
}
