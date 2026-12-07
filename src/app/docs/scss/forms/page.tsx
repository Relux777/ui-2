import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/forms",
  title: "Поля форм",
  description:
    "accent-* caret-* resize-none resize-y appearance-none field-sizing-content input textarea form checkbox select поле формы поля ввода цвет курсора изменение размера",
  image: "/og/docs.jpg",
  imageAlt: "Поля форм",
  index: true,
});

export default function DocsScssFormsPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Поля форм"}</h1>
        <p className="text-gray-500">
          {
            "accent-* caret-* resize-none resize-y appearance-none field-sizing-content input textarea form checkbox select поле формы поля ввода цвет курсора изменение размера"
          }
        </p>
      </article>
    </main>
  );
}
