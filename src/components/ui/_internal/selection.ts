export function nextEnabledIndex(
  items: readonly { disabled?: boolean }[],
  currentIndex: number,
  direction: 1 | -1,
) {
  if (items.length === 0) return -1;

  for (let offset = 1; offset <= items.length; offset++) {
    const index =
      (currentIndex + direction * offset + items.length) % items.length;
    if (!items[index].disabled) return index;
  }

  return -1;
}

export function lastEnabledIndex(items: readonly { disabled?: boolean }[]) {
  for (let index = items.length - 1; index >= 0; index--) {
    if (!items[index].disabled) return index;
  }
  return -1;
}
