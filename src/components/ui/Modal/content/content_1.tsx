
"use client";

import { useModalClose } from "..";

export function Content1() {
  const close = useModalClose();

  const handleConfirm = () => {
    // Здесь размещается действие подтверждения.
    // Например, удаление выбранного файла.
    close();
  };

  return (
    <div className="flex flex-col gap-16">
      <p className="font-14 text-foreground-muted leading-1.5">
        Файл «Отчёт за июнь.pdf» будет удалён безвозвратно.
        Это действие нельзя отменить.
      </p>

      <div className="flex items-center justify-end gap-8">
        <button
          type="button"
          onClick={close}
          className="h-40 px-16 br-full border bg-surface font-13 font-w-600 transition hover:bg-surface-muted active:scale-97 motion-reduce:transition-none"
        >
          Отмена
        </button>

        <button
          type="button"
          onClick={handleConfirm}
          className="h-40 px-16 br-full bg-danger text-white font-13 font-w-600 transition hover:opacity-85 active:scale-97 motion-reduce:transition-none"
        >
          Удалить
        </button>
      </div>
    </div>
  );
}
