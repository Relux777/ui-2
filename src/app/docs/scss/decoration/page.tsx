import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/decoration",
  title: "Оформление текста",
  description:
    "uppercase lowercase capitalize normal-case italic not-italic underline overline line-through no-underline decoration-* underline-offset-* indent-* tabular-nums text-decoration оформление регистр курсив подчёркивание зачёркивание",
  image: "/og/docs.jpg",
  imageAlt: "Оформление текста",
  index: true,
});

export default function DocsScssDecorationPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Оформление текста"}</h1>
        <p className="text-gray-500">
          {
            "uppercase lowercase capitalize normal-case italic not-italic underline overline line-through no-underline decoration-* underline-offset-* indent-* tabular-nums text-decoration оформление регистр курсив подчёркивание зачёркивание"
          }
        </p>
      </article>
    </main>
  );
}
