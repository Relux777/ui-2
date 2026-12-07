import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/height",
  title: "Высота",
  description:
    "h-* min-h-* max-h-* h-auto h-full h-screen h-dvh h-svh h-lvh min-h-0 max-h-none height min-height max-height block-size высота минимальная максимальная viewport экран",
  image: "/og/docs.jpg",
  imageAlt: "Высота",
  index: true,
});

export default function DocsScssHeightPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Высота"}</h1>
        <p className="text-gray-500">
          {
            "h-* min-h-* max-h-* h-auto h-full h-screen h-dvh h-svh h-lvh min-h-0 max-h-none height min-height max-height block-size высота минимальная максимальная viewport экран"
          }
        </p>
      </article>
    </main>
  );
}
