import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/shadows",
  title: "Тени",
  description:
    "shadow-* shadow-none shadow-1 shadow-2 shadow-3 shadow-4 shadow-5 shadow-6 shadow-glass box-shadow тень тени свечение",
  image: "/og/docs.jpg",
  imageAlt: "Тени",
  index: true,
});

export default function DocsScssShadowsPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Тени"}</h1>
        <p className="text-gray-500">
          {
            "shadow-* shadow-none shadow-1 shadow-2 shadow-3 shadow-4 shadow-5 shadow-6 shadow-glass box-shadow тень тени свечение"
          }
        </p>
      </article>
    </main>
  );
}
