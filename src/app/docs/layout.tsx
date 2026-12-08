import { Content2 } from "@/components/ui/Modal/content/content_2";
import { MobileDocsNav } from "./mobile-docs-nav";

export default function DocsLayout({ children }: LayoutProps<"/docs">) {
  return (
    <div className="container grid lg:grid-cols-[260px_1fr] pt-40 gap-40 ">
      <div className="col-span-full fixed top-9 left-1/2 z-30 -translate-x-1/2">
        <div className="flex p-3 gap-2 items-center br-full bg-foreground/5 backdrop-blur-4 self-start max-w-full overflow-x-auto scrollbar-none">
          <button type="button" className="h-36 br-full px-14 bg-surface text-foreground  shadow-2">Справка</button>
          <button type="button" className="h-36 br-full px-14">Компоненты</button>
          <button type="button" className="h-36 br-full px-14">Обновления</button>
        </div>
      </div>
      <aside className="sticky top-80 max-h-[calc(100dvh-96px)] flex flex-col max-lg:hidden">
        <Content2 />
      </aside>

      {children}

      <MobileDocsNav>
        <Content2 />
      </MobileDocsNav>
    </div>
  );
}
