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
  "/docs/install": [
    { id: "npm-install", label: "Новый проект" },
    { id: "package-managers", label: "Пакетные менеджеры" },
    { id: "choices", label: "Выбор компонентов" },
    { id: "styles", label: "CSS или SCSS" },
    { id: "options", label: "Флаги CLI" },
    { id: "what-changes", label: "Изменения проекта" },
    { id: "update", label: "Обновление" },
    { id: "versions", label: "Версии" },
    { id: "vscode", label: "Расширение VS Code" },
  ],
};
