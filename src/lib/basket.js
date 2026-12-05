/** @typedef {{ id: string, title: string, cover: string, priceCents: number, dealId: string }} Listing */
/** @typedef {Listing & { priority: 'Must Buy' | 'Maybe', note: string }} SavedGame */

export const USD_TO_SGD_RATE = 1.35;

export function parseCents(text) {
  const amount = text.trim();
  if (!/^(?:\d+(?:\.\d{0,2})?|\.\d{1,2})$/.test(amount)) return null;

  const cents = Math.round(Number(amount) * 100);
  return Number.isSafeInteger(cents) ? cents : null;
}

export function formatMoney(cents, currency) {
  const prefix = currency === 'USD' ? 'US$' : 'S$';
  return prefix + (cents / 100).toFixed(2);
}

/** @param {SavedGame[]} games */
export function summarizeBasket(games, mustBuyOnly, budgetCents) {
  let count = 0;
  let usdCents = 0;

  for (const game of games) {
    if (mustBuyOnly && game.priority !== 'Must Buy') continue;
    usdCents += game.priceCents;
    count += 1;
  }

  const sgdCents = Math.round(usdCents * USD_TO_SGD_RATE);
  const budgetDifference = budgetCents == null ? null : budgetCents - sgdCents;

  return { count, usdCents, sgdCents, budgetDifference };
}
