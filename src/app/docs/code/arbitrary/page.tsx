import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/code/arbitrary",
  title: "Свои значения",
  description:
    "arbitrary custom values w-[240px] h-[100dvh] bg-[#ed70a7] grid-cols-[...] произвольные значения пользовательские значения квадратные скобки css calc var",
  image: "/og/docs.jpg",
  imageAlt: "Свои значения",
  index: true,
});

export default function DocsCodeArbitraryPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Свои значения"}</h1>
        <p className="text-gray-500">
          {
            "arbitrary custom values w-[240px] h-[100dvh] bg-[#ed70a7] grid-cols-[...] произвольные значения пользовательские значения квадратные скобки css calc var"
          }
        </p>
      </article>
    </main>
  );
}
