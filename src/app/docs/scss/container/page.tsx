import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/container",
  title: "Контейнерные запросы",
  description:
    "@container container queries @sm: @md: @lg: container-type контейнерные запросы адаптация родитель размер контейнера",
  image: "/og/docs.jpg",
  imageAlt: "Контейнерные запросы",
  index: true,
});

export default function DocsScssContainerPage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">
          {"Контейнерные запросы"}
        </h1>
        <p className="text-gray-500">
          {
            "@container container queries @sm: @md: @lg: container-type контейнерные запросы адаптация родитель размер контейнера"
          }
        </p>
      </article>
    </main>
  );
}
