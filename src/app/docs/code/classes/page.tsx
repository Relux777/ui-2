import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/code/classes",
  title: "Синтаксис классов",
  description:
    "class classname syntax utility utilities p-20 m-10 bg-primary/50 w-240 правила синтаксис классы утилиты запись значения пиксели отрицательные токены",
  image: "/og/docs.jpg",
  imageAlt: "Синтаксис классов",
  index: true,
});

export default function DocsCodeClassesPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Синтаксис классов"}</h1>
        <p className="text-gray-500">
          {
            "class classname syntax utility utilities p-20 m-10 bg-primary/50 w-240 правила синтаксис классы утилиты запись значения пиксели отрицательные токены"
          }
        </p>
      </article>
    </main>
  );
}
