import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/radius",
  title: "Скругления",
  description:
    "br-* br-full br-round br-none br-t-* br-r-* br-b-* br-l-* br-s-* br-e-* br-tl-* br-tr-* br-br-* br-bl-* border-radius radius rounded скругление радиус углы круг",
  image: "/og/docs.jpg",
  imageAlt: "Скругления",
  index: true,
});

export default function DocsScssRadiusPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Скругления"}</h1>
        <p className="text-gray-500">
          {
            "br-* br-full br-round br-none br-t-* br-r-* br-b-* br-l-* br-s-* br-e-* br-tl-* br-tr-* br-br-* br-bl-* border-radius radius rounded скругление радиус углы круг"
          }
        </p>
      </article>
    </main>
  );
}
