import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/docs/scss/responsive",
  title: "Адаптивность",
  description:
    "responsive breakpoint breakpoints sm: md: lg: xl: 2xl: max-sm: max-md: max-lg: mobile tablet desktop адаптив адаптивность брейкпоинты мобильная планшет компьютер",
  image: "/og/docs.jpg",
  imageAlt: "Адаптивность",
  index: true,
});

export default function DocsScssResponsivePage() {
  return (
    <main className="min-w-0 pb-80">
      <article className="max-w-700">
        <h1 className="font-36/40 font-w-400 mb-10">{"Адаптивность"}</h1>
        <p className="text-gray-500">
          {
            "responsive breakpoint breakpoints sm: md: lg: xl: 2xl: max-sm: max-md: max-lg: mobile tablet desktop адаптив адаптивность брейкпоинты мобильная планшет компьютер"
          }
        </p>
      </article>
    </main>
  );
}
