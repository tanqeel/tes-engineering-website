function getScrollProgress(
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number
) {
  const scrollableHeight = scrollHeight - clientHeight;

  if (scrollableHeight <= 0) {
    return 0;
  }

  return Math.min(1, Math.max(0, scrollTop / scrollableHeight));
}

export function calculateScrollProgress(
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number
) {
  return getScrollProgress(scrollTop, scrollHeight, clientHeight);
}

export function documentScrollProgress(
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number
) {
  return getScrollProgress(scrollTop, scrollHeight, clientHeight);
}
