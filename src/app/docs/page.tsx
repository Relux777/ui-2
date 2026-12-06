import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs",
  title: "Документация",
  description: "Справочные материалы по RenDit UI и RenDit Code.",
  index: false,
});

export default function DocsPage() {
  return <main>Справка</main>;
}
