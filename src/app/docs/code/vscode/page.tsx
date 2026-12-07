import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/code/vscode",
  title: "Расширение VS Code",
  description:
    "vscode vs code extension plugin autocomplete suggestions completion подсказки автодополнение расширение плагин редактор",
  image: "/og/docs.jpg",
  imageAlt: "Расширение VS Code",
  index: true,
});

export default function DocsCodeVscodePage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Расширение VS Code"}</h1>
        <p className="text-gray-500">
          {
            "vscode vs code extension plugin autocomplete suggestions completion подсказки автодополнение расширение плагин редактор"
          }
        </p>
      </article>
    </main>
  );
}
