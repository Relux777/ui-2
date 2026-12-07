import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/inset",
  title: "Смещение",
  description:
    "inset-* inset-x-* inset-y-* top-* right-* bottom-* left-* start-* end-* смещение отступ положение стороны координаты",
  image: "/og/docs.jpg",
  imageAlt: "Смещение",
  index: true,
});

export default function DocsScssInsetPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Смещение"}</h1>
        <p className="text-gray-500">
          {
            "inset-* inset-x-* inset-y-* top-* right-* bottom-* left-* start-* end-* смещение отступ положение стороны координаты"
          }
        </p>
      </article>
    </main>
  );
}
