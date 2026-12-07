import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/transition",
  title: "Переходы",
  description:
    "transition transition-all transition-colors transition-opacity transition-shadow transition-transform transition-none duration-* delay-* ease-linear ease-in ease-out ease-in-out ease-* transition-property transition-duration transition-delay transition-timing-function плавность скорость задержка",
  image: "/og/docs.jpg",
  imageAlt: "Переходы",
  index: true,
});

export default function DocsScssTransitionPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Переходы"}</h1>
        <p className="text-gray-500">
          {
            "transition transition-all transition-colors transition-opacity transition-shadow transition-transform transition-none duration-* delay-* ease-linear ease-in ease-out ease-in-out ease-* transition-property transition-duration transition-delay transition-timing-function плавность скорость задержка"
          }
        </p>
      </article>
    </main>
  );
}
