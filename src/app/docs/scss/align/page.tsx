import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/align",
  title: "Выравнивание",
  description:
    "items-start items-end items-center items-baseline items-stretch self-auto self-start self-end self-center self-baseline self-stretch justify-start justify-end justify-center justify-between justify-around justify-evenly justify-stretch content-* justify-items-* justify-self-* place-items-* place-content-* place-self-* выравнивание alignment",
  image: "/og/docs.jpg",
  imageAlt: "Выравнивание",
  index: true,
});

export default function DocsScssAlignPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Выравнивание"}</h1>
        <p className="text-gray-500">
          {
            "items-start items-end items-center items-baseline items-stretch self-auto self-start self-end self-center self-baseline self-stretch justify-start justify-end justify-center justify-between justify-around justify-evenly justify-stretch content-* justify-items-* justify-self-* place-items-* place-content-* place-self-* выравнивание alignment"
          }
        </p>
      </article>
    </main>
  );
}
