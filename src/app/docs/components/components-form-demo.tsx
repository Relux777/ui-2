"use client";

import { type FormEvent, useState } from "react";

type Props = {
  buttonClassName: string;
  inputClassName: string;
};

export function ComponentsFormDemo({ buttonClassName, inputClassName }: Props) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-16">
      <label className="grid gap-8 font-14 font-w-500">
        Ваше имя
        <input
          type="text"
          name="name"
          autoComplete="name"
          required
          className={inputClassName}
        />
      </label>
      <label className="grid gap-8 font-14 font-w-500">
        Электронная почта
        <input
          type="email"
          name="email"
          autoComplete="email"
          required
          className={inputClassName}
        />
      </label>
      <label className="grid gap-8 font-14 font-w-500">
        Сообщение
        <textarea
          name="message"
          rows={4}
          required
          className="w-full min-h-100 p-14 br-12 border bg-background outline-none focus:border-primary"
        />
      </label>
      <div className="flex flex-wrap items-center gap-12">
        <button type="submit" className={buttonClassName}>
          Отправить пример
        </button>
        {submitted && (
          <output className="font-13 text-foreground-muted">
            Форма проверена; данные никуда не отправлены.
          </output>
        )}
      </div>
    </form>
  );
}
