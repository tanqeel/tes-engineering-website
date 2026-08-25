type MobileFocusEntry = Pick<
  IntersectionObserverEntry,
  "isIntersecting"
>;

/**
 * Cards are observed against a narrow, centre-line focus band. Stacked cards
 * cannot overlap within that band, so the observer result selects one card.
 */
export function isServiceCardInMobileFocus(entry: MobileFocusEntry) {
  return entry.isIntersecting;
}
