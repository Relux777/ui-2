"use client";

import { type ReactNode, useRef } from "react";

import {
  Modal,
  type ModalBackdrop,
  type ModalClose,
  type ModalHandle,
  type ModalPosition,
  type ModalTone,
} from "./index";

type Props = {
  title: string;
  subtitle?: ReactNode;
  position?: ModalPosition;
  phone?: ModalPosition;
  backdrop?: ModalBackdrop;
  dim?: number;
  tone?: ModalTone;
  blur?: number;
  close?: ModalClose;
  button?: ReactNode;
  buttonClassName?: string;
  className?: string;
  children: ReactNode;
};

export function ModalTrigger({
  title,
  subtitle,
  position = "center",
  phone,
  backdrop,
  dim,
  tone,
  blur,
  close,
  button = "Открыть",
  buttonClassName = "",
  className = "",
  children,
}: Props) {
  const ref = useRef<ModalHandle>(null);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => ref.current?.open()}
        className={buttonClassName}
      >
        {button}
      </button>

      <Modal
        ref={ref}
        title={title}
        subtitle={subtitle}
        position={position}
        phone={phone}
        backdrop={backdrop}
        dim={dim}
        tone={tone}
        blur={blur}
        close={close}
        className={className}
      >
        {children}
      </Modal>
    </>
  );
}
