"use client";

import { useState } from "react";

type Props = {
  code: string;
  label: string;
  language?: string;
};

export function InstallCodeBlock({ code, label, language }: Props) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setCopyError(false);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopyError(true);
    }
  };

  return (
    <div className="group/code grid min-w-0 overflow-hidden br-14 border border-foreground/10 bg-[#111318] shadow-2">
      <div className="flex items-center justify-between gap-10 h-44 px-14 border-b border-white/8 bg-white/[0.025]">
        <div className="flex min-w-0 items-center gap-8">
          <span
            className="size-7 shrink-0 br-full bg-emerald-400"
            aria-hidden="true"
          />
          <span className="truncate font-mono font-12 text-white/55">
            {label}
          </span>
        </div>
        <button
          type="button"
          onClick={copyCode}
          aria-label={`Копировать код: ${label}`}
          className="min-w-82 h-30 px-8 br-7 border border-white/8 font-12 text-white/65 transition duration-200 hover:border-white/16 hover:bg-white/6 hover:text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
        >
          {copied ? "Скопировано" : "Копировать"}
        </button>
      </div>
      <pre
        className="min-w-0 overflow-x-auto p-18 font-mono font-13/22 text-white/82 scrollbar-none"
        title={language ? `Код ${language}` : undefined}
      >
        <code className="font-mono">{code}</code>
      </pre>
      {copyError && (
        <output aria-live="polite" className="px-14 pb-12 font-12 text-danger">
          Не удалось скопировать. Выделите код и скопируйте вручную.
        </output>
      )}
    </div>
  );
}
