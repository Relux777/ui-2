import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/dark",
  title: "Тёмная тема",
  description:
    "dark: dark mode theme light theme color-scheme светлая тёмная темная тема переключение режим оформления",
  image: "/og/docs.jpg",
  imageAlt: "Тёмная тема",
  index: true,
});

export default function DocsScssDarkPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Тёмная тема"}</h1>
        <p className="text-gray-500">
          {
            "dark: dark mode theme light theme color-scheme светлая тёмная темная тема переключение режим оформления"
          }
        </p>
      </article>
    </main>
  );
}
