export function documentScrollProgress(
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number
) {
  const scrollableHeight = Math.max(0, scrollHeight - clientHeight);
  if (scrollableHeight === 0) return 0;

  return Math.min(1, Math.max(0, scrollTop / scrollableHeight));
}
