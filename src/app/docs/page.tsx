import Link from "next/link";
import { createPageMetadata } from "@/config/seo";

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
        <section id="introduction" className="h-500">
          <h1 className="font-36/40 font-w-400 mb-10">Справка РенДит UI</h1>
          <p className="text-gray-500">
            Краткие инструкции по компонентам, SCSS-токенам и классам RenDit Code.
          </p>
        </section>
        <section id="layout" className="h-500">
          <h2 className="font-36/40 font-w-400 mb-10">Из чего состоит</h2>
          <p className="text-gray-500">
            Краткие инструкции по компонентам, SCSS-токенам и классам RenDit Code.
          </p>
        </section>
        <section id="sections" className="h-500">
          <h2 className="font-36/40 font-w-400 mb-10">Разделы</h2>
          <p className="text-gray-500">
            Краткие инструкции по компонентам, SCSS-токенам и классам RenDit Code.
          </p>
        </section>
      </div>

      <aside className="max-lg:hidden w-200">
        <nav className="sticky top-80">
          <h3 className="h-30 font-w-400">На этой странице</h3>
          <ol className="relative grid gap-7 before:absolute before:left-[19px] before:top-24 before:bottom-24 before:w-2 before:br-full before:bg-foreground/8">
            <li>
              <Link href='/docs/#introduction' className="relative flex items-center gap-10 br-full p-6 transition-colors hover:bg-foreground/5 active:bg-foreground/8 ">
                <span className="grid place-items-center shrink-0 br-full size-26 bg-surface-muted shadow-[0_0_0_3px_var(--surface)] text-foreground-muted font-w-700 font-12 bg-violet-500 text-white">1</span>
                <span className="font-w-600">Введение</span>
              </Link>
            </li>
            <li>
              <Link href='/docs/#layout' className="relative flex items-center gap-10 br-full p-6 transition-colors hover:bg-foreground/5 active:bg-foreground/8">
                <span className="grid place-items-center shrink-0 br-full size-26 bg-surface-muted shadow-[0_0_0_3px_var(--surface)] text-foreground-muted font-w-700 font-12">2</span>
                <span>Из чего состоит</span>
              </Link>
            </li>
            <li>
              <Link href='/docs/#sections' className="relative flex items-center gap-10 br-full p-6 transition-colors hover:bg-foreground/5 active:bg-foreground/8">
                <span className="grid place-items-center shrink-0 br-full size-26 bg-surface-muted shadow-[0_0_0_3px_var(--surface)] text-foreground-muted font-w-700 font-12">3</span>
                <span>Разделы</span>
              </Link>
            </li>
          </ol>
        </nav>
      </aside>

    </main>
  );
}
