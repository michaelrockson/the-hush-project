import { landingLinks } from "@/features/landing/landing.links";

export const authLinks = {
  home: landingLinks.home,
  signIn: landingLinks.signIn,
  signUp: landingLinks.signUp,
  terms: landingLinks.terms,
  privacy: landingLinks.privacy,
} as const;
