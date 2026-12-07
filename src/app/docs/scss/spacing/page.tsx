import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/spacing",
  title: "Внутренние и внешние",
  description:
    "p-* px-* py-* ps-* pe-* pt-* pr-* pb-* pl-* m-* mx-* my-* ms-* me-* mt-* mr-* mb-* ml-* pt-safe pb-safe pl-safe pr-safe padding margin отрицательные отступы внутренние внешние",
  image: "/og/docs.jpg",
  imageAlt: "Внутренние и внешние",
  index: true,
});

export default function DocsScssSpacingPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">
          {"Внутренние и внешние"}
        </h1>
        <p className="text-gray-500">
          {
            "p-* px-* py-* ps-* pe-* pt-* pr-* pb-* pl-* m-* mx-* my-* ms-* me-* mt-* mr-* mb-* ml-* pt-safe pb-safe pl-safe pr-safe padding margin отрицательные отступы внутренние внешние"
          }
        </p>
      </article>
    </main>
  );
}
