import { Platform } from 'react-native';
import { parseCents } from './basket';

const cheapShark = 'https://www.cheapshark.com';

function normalizeTitle(title) {
  return title.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
    .replace(/[’']/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

async function fetchJson(url, headers = undefined) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch(url, { headers, signal: controller.signal });
    if (response.status === 429) throw new Error('Too many requests. Wait a moment and try again.');
    if (!response.ok) throw new Error('The service could not be reached. Try again in a moment.');
    return await response.json();
  } finally {
    clearTimeout(timeout);
  }
}

/** @returns {Promise<import('./basket').Listing[]>} */
export async function searchGames(title) {
  const expandedTitle = title.replace(/\bgta\b/gi, 'Grand Theft Auto');
  const query = normalizeTitle(expandedTitle);
  if (!query) return [];
  const words = query.split(' ');
  const url = `${cheapShark}/api/1.0/games?title=${encodeURIComponent(query)}&limit=30`;
  // Browsers supply their own User-Agent. Native requests identify this app.
  const headers = Platform.OS === 'web' ? undefined : { 'User-Agent': 'GameBasket-CA1/1.0' };
  const results = await fetchJson(url, headers);
  if (!Array.isArray(results)) throw new Error('Game search sent an unexpected response.');

  const matches = results.flatMap(game => {
    const priceCents = parseCents(String(game.cheapest ?? ''));
    if (!game.gameID || typeof game.external !== 'string' || priceCents == null) return [];

    const candidate = normalizeTitle(game.external);
    const titleWords = candidate.split(' ');
    if (!words.every(word => titleWords.includes(word))) return [];
    const rank = candidate === query ? 0 : candidate.startsWith(query + ' ') ? 1 : 2;

    const listing = {
      id: String(game.gameID),
      title: game.external,
      cover: typeof game.thumb === 'string' && game.thumb.startsWith('https://') ? game.thumb : '',
      dealId: typeof game.cheapestDealID === 'string' ? game.cheapestDealID : '',
      priceCents,
    };
    return [{ listing, rank }];
  });
  return matches.sort((a, b) => a.rank - b.rank).map(match => match.listing);
}

export function dealUrl(dealId) {
  // CheapShark can return an already encoded ID. Encode it exactly once.
  const encodedId = encodeURIComponent(decodeURIComponent(dealId));
  return `${cheapShark}/redirect?dealID=${encodedId}`;
}
