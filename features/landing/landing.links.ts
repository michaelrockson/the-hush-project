/**
 * Every destination the landing page points at, in one place.
 * Routes that don't exist yet (search, auth, coffee, history, the footer's
 * project and contact pages) are placeholders to swap once those features land.
 * The LinkedIn, X and email values are placeholders too.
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
  history: "/history",
  loop: `#${landingSectionIds.loop}`,
  howItHelps: `#${landingSectionIds.howItHelps}`,
  whyItsFree: `#${landingSectionIds.whyItsFree}`,
  seeRelated: `#${landingSectionIds.searchPreview}`,
  privacy: "/privacy",
  terms: "/terms",
  cookies: "/cookies",
  caseStudy: "/case-study",
  designCanvas: "/design-canvas",
  feedback: "/feedback",
  reportProblem: "/report-a-problem",
  contactEmail: "mailto:hello@example.com",
  github: "https://github.com/michaelrockson/the-hush-project",
  linkedin: "https://www.linkedin.com/in/michaelrockson/",
  x: "https://x.com/rocksoncodes",
} as const;

export function buildSearchHref(query: string): string {
  const params = new URLSearchParams({ q: query });
  return `${landingLinks.search}?${params.toString()}`;
}
