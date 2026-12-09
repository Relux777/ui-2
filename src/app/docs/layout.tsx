import { DocsNavigation } from "./docs-navigation";
import { DocsQuickLinksProvider } from "./docs-quick-links";
import { DocsTabs } from "./docs-tabs";

export default function DocsLayout({ children }: LayoutProps<"/docs">) {
  return (
    <DocsQuickLinksProvider>
      <div className="container grid lg:grid-cols-[230px_1fr] pt-40 max-lg:pt-10 max-lg:gap-20 gap-30">
        <div className="flex justify-center items-center col-span-full lg:fixed lg:top-14 lg:left-1/2 z-30 lg:-translate-x-1/2 gap-10 overflow-x-auto scrollbar-none">
          <DocsTabs />
        </div>
        <DocsNavigation />
        {children}
      </div>
    </DocsQuickLinksProvider>
  );
}
