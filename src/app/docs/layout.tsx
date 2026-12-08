import { Content2 } from "@/components/ui/Modal/content/content_2";
import { ModalTrigger } from "@/components/ui/Modal/trigger";

export default function DocsLayout({ children }: LayoutProps<"/docs">) {
  return (
    <div className="container grid lg:grid-cols-[260px_1fr] pt-40 gap-40 ">
      <aside className="sticky top-80 max-h-[calc(100dvh-96px)] flex flex-col max-lg:hidden">
        <Content2 />
      </aside>

      {children}

      <div className="lg:hidden fixed left-1/2 z-30 -translate-x-1/2 [inset-block-end:85px]">
        <div>
          <ModalTrigger
            title="Документация"
            position="left"
            phone="bottom"
            button={
              <>
                <span className="w-5 h-5 bg-violet-500 br-full"></span>
                <span>Справка</span>
              </>
            }
            backdrop="dim"
            dim={80}
            close="slide"
            className="bg-surface"
            buttonClassName="flex items-center gap-7 h-30 px-10 br-full shadow-glass br-full backdrop-blur-4 transition-[background,scale] duration-200 ease-out hover:bg-surface-muted/50 active:scale-95"
          >
            <Content2 />
          </ModalTrigger>
        </div>
      </div>
    </div>
  );
}
