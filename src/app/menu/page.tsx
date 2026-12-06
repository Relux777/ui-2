import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/menu",
  title: "Меню",
  description: "Навигация по разделам сайта RenDit UI.",
  index: false,
});

export default function MenuPage() {
  return <main>Меню</main>;
}
