type MobileFocusEntry = Pick<
  IntersectionObserverEntry,
  "isIntersecting"
>;

type MobileFocusListener = (activeCardId: string | null) => void;

let activeMobileServiceCardId: string | null = null;
const mobileFocusListeners = new Set<MobileFocusListener>();

function notifyMobileFocusListeners() {
  mobileFocusListeners.forEach(listener => listener(activeMobileServiceCardId));
}

/**
 * Cards are observed against a narrow, centre-line focus band. Stacked cards
 * cannot overlap within that band, so the observer result selects one card.
 */
export function isServiceCardInMobileFocus(entry: MobileFocusEntry) {
  return entry.isIntersecting;
}

/**
 * Keeps cards in a single services grid mutually exclusive on touch screens.
 * Each mounted card subscribes to the same coordinator; moving the focus band
 * onto a new card immediately clears any previously revealed visual.
 */
export function activateMobileServiceCard(cardId: string) {
  if (activeMobileServiceCardId === cardId) return;
  activeMobileServiceCardId = cardId;
  notifyMobileFocusListeners();
}

export function clearMobileServiceCard(cardId: string) {
  if (activeMobileServiceCardId !== cardId) return;
  activeMobileServiceCardId = null;
  notifyMobileFocusListeners();
}

export function subscribeToMobileServiceFocus(listener: MobileFocusListener) {
  mobileFocusListeners.add(listener);
  listener(activeMobileServiceCardId);

  return () => {
    mobileFocusListeners.delete(listener);
  };
}
