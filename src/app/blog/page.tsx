import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/blog",
  title: "Блог",
  description: "Публикации и новости проекта RenDit UI.",
  index: false,
});

export default function BlogPage() {
  return <main>Блог</main>;
}
