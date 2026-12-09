import type { RefObject } from "react";

import {
  type LensDragOptions,
  useLensDrag,
} from "../ui/_internal/use-lens-drag";

type TabDragOptions = Omit<LensDragOptions, "itemSelector">;

export function useTabDrag(
  barRef: RefObject<HTMLElement | null>,
  options: TabDragOptions,
) {
  return useLensDrag(barRef, {
    ...options,
    itemSelector: "[data-nav-item]",
    preserveModifiedClicks: true,
  });
}
