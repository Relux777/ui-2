import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/code/variants",
  title: "Варианты и состояния",
  description:
    "hover: focus: focus-visible: active: disabled: visited: checked: first: last: odd: even: group: peer: aria: data: has: before: after: состояние псевдоклассы варианты селекторы",
  image: "/og/docs.jpg",
  imageAlt: "Варианты и состояния",
  index: true,
});

export default function DocsCodeVariantsPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">
          {"Варианты и состояния"}
        </h1>
        <p className="text-gray-500">
          {
            "hover: focus: focus-visible: active: disabled: visited: checked: first: last: odd: even: group: peer: aria: data: has: before: after: состояние псевдоклассы варианты селекторы"
          }
        </p>
      </article>
    </main>
  );
}
