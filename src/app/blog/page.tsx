import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/blog",
  title: "Блог",
  description:
    "Заметки о React-компонентах, дизайн-токенах и разработке RenDit UI.",
  image: "/og/blog.jpg",
  imageAlt: "Блог RenDit UI — заметки о компонентах и разработке интерфейсов",
  index: false,
});

export default function BlogPage() {
  return (
    <main className="container py-80">
      <header className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">Блог RenDit UI</h1>
        <p className="text-gray-500">
          Заметки о компонентах, дизайн-токенах и разработке интерфейсов.
        </p>
        <p className="text-gray-400 mt-20">Публикации готовятся.</p>
      </header>
    </main>
  );
}
