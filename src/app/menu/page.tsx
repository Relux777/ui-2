import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/menu",
  title: "Меню",
  description: "Навигация по разделам сайта RenDit UI.",
  index: false,
});

export default function MenuPage() {
  return (
    <main className="container py-80">
      <h1 className="font-36/40 font-w-400 mb-10">Разделы сайта</h1>
      <p className="text-gray-500">Выберите нужную страницу RenDit UI.</p>
    </main>
  );
}
