import { Content2 } from "@/components/ui/Modal/content/content_2";

export default function DocsLayout({ children }: LayoutProps<"/docs">) {
  return (
    <div className="container grid lg:grid-cols-[260px_1fr] pt-40 gap-40">
      <Content2 />
      {children}
    </div>
  );
}
