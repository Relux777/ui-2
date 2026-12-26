import { createPageMetadata } from "@/config/seo";
import { DocsQuickLinksDesktop } from "./docs-quick-links";

export const metadata = createPageMetadata({
  path: "/docs",
  title: "Документация",
  description:
    "Краткое руководство по RenDit UI: компоненты, SCSS-токены и классы CSS-движка.",
  image: "/og/docs.jpg",
  imageAlt: "Документация RenDit UI — компоненты, токены и стили",
  index: true,
});

export default function DocsPage() {
  return (
    <main className="flex">
      <div className="flex-1">
        <section id="introduction" className="h-500 scroll-mt-80">
          <h1 className="font-36/40 font-w-400 mb-10">Справка РенДит UI</h1>
          <p className="text-gray-500">
            Краткие инструкции по компонентам, SCSS-токенам и классам RenDit
            Code.
          </p>
        </section>
        <section id="layout" className="h-500 scroll-mt-80">
          <h2 className="font-36/40 font-w-400 mb-10">Из чего состоит</h2>
          <p className="text-gray-500">
            Краткие инструкции по компонентам, SCSS-токенам и классам RenDit
            Code.
          </p>
        </section>
        <section id="sections" className="h-500 scroll-mt-80 ">
          <h2 className="font-36/40 font-w-400 mb-10">Разделы</h2>
          <p className="text-gray-500">
            Краткие инструкции по компонентам, SCSS-токенам и классам RenDit
            Code.
          </p>
        </section>
      </div>

      <DocsQuickLinksDesktop />
    </main>
  );
}
