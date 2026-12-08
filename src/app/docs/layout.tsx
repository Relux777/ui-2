import { DocsNavigation } from "./docs-navigation";

export default function DocsLayout({ children }: LayoutProps<"/docs">) {
  return (
    <div className="container grid lg:grid-cols-[260px_1fr] pt-40 max-lg:pt-10 max-lg:gap-20 gap-40">
      <DocsNavigation />
      {children}
    </div>
  );
}
