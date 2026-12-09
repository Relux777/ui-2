"use client";

import { useState } from "react";

type Props = {
  code: string;
  filename?: string;
};

export function ComponentsCodeExample({
  code,
  filename = "component-example.tsx",
}: Props) {
  const [copyError, setCopyError] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyCode = async () => {
    if (!navigator.clipboard?.writeText) {
      setCopyError(true);
      setCopied(false);
      return;
    }

    try {
      await navigator.clipboard.writeText(code);
      setCopyError(false);
      setCopied(true);
    } catch {
      setCopyError(true);
      setCopied(false);
    }
  };

  return (
    <div className="grid gap-8">
      <div className="flex items-center justify-end gap-8">
        <button
          type="button"
          onClick={copyCode}
          className="px-10 py-6 br-8 font-12 text-foreground-muted transition hover:bg-foreground/5 hover:text-foreground"
        >
          {copied ? "Скопировано" : "Копировать"}
        </button>
        <a
          href={`data:text/plain;charset=utf-8,${encodeURIComponent(code)}`}
          download={filename}
          className="px-10 py-6 br-8 font-12 text-foreground-muted transition hover:bg-foreground/5 hover:text-foreground"
        >
          Скачать
        </a>
      </div>
      <pre className="overflow-x-auto p-16 br-12 bg-foreground/5 font-mono font-13 text-foreground-muted">
        <code>{code}</code>
      </pre>
      {copyError && (
        <output aria-live="polite" className="font-12 text-danger">
          Не удалось скопировать код. Выделите его и скопируйте вручную.
        </output>
      )}
    </div>
  );
}
