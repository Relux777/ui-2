export type DocsQuickLink = {
  id: string;
  label: string;
};

export const DOCS_QUICK_LINKS_BY_PATH: Readonly<
  Record<string, readonly DocsQuickLink[]>
> = {
  "/docs": [
    { id: "introduction", label: "Введение" },
    { id: "layout", label: "Из чего состоит" },
    { id: "sections", label: "Разделы" },
  ],
};
