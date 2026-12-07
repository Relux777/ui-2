import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/code/config",
  title: "Конфигурация",
  description:
    "config configuration rendit.config.mjs theme colors spacing radius shadows fonts gradients breakpoints настройки конфигурация тема токены",
  image: "/og/docs.jpg",
  imageAlt: "Конфигурация",
  index: true,
});

export default function DocsCodeConfigPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Конфигурация"}</h1>
        <p className="text-gray-500">
          {
            "config configuration rendit.config.mjs theme colors spacing radius shadows fonts gradients breakpoints настройки конфигурация тема токены"
          }
        </p>
      </article>
    </main>
  );
}
