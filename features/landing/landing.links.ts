/**
 * Every destination the landing page points at, in one place.
 * Routes that don't exist yet (search, auth, coffee) are placeholders to swap
 * once those features land.
 */
export const landingSectionIds = {
  loop: "the-loop",
  howItHelps: "how-it-helps",
  whyItsFree: "why-its-free",
  searchPreview: "search-preview",
  buyCoffee: "buy-a-coffee",
} as const;

export const landingLinks = {
  home: "/",
  search: "/search",
  signIn: "/sign-in",
  signUp: "/sign-up",
  buyCoffee: `#${landingSectionIds.buyCoffee}`,
  makeNote: `#${landingSectionIds.howItHelps}`,
  seeRelated: `#${landingSectionIds.searchPreview}`,
  privacy: "/privacy",
  terms: "/terms",
  contact: "/contact",
} as const;

export function buildSearchHref(query: string): string {
  const params = new URLSearchParams({ q: query });
  return `${landingLinks.search}?${params.toString()}`;
}
