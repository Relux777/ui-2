import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/code/cli",
  title: "CLI",
  description:
    "cli command terminal build dev watch check команды консоль терминал сборка запуск проверка",
  image: "/og/docs.jpg",
  imageAlt: "CLI",
  index: true,
});

export default function DocsCodeCliPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"CLI"}</h1>
        <p className="text-gray-500">
          {
            "cli command terminal build dev watch check команды консоль терминал сборка запуск проверка"
          }
        </p>
      </article>
    </main>
  );
}
