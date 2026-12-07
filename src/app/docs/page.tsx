import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs",
  title: "Документация",
  description:
    "Краткое руководство по RenDit UI: компоненты, SCSS-токены и классы CSS-движка.",
  image: "/og/docs.jpg",
  imageAlt: "Документация RenDit UI — компоненты, токены и стили",
  index: false,
});

export default function DocsPage() {
  return (
    <main className="container py-80">
      <header className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">Документация RenDit UI</h1>
        <p className="text-gray-500">
          Краткие инструкции по компонентам, SCSS-токенам и классам RenDit Code.
        </p>
        <p className="text-gray-400 mt-20">Материалы готовятся.</p>
      </header>
    </main>
  );
}
