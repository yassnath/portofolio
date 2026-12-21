import { en } from "./locales/en";
import { indonesian } from "./locales/in";
export { profile, contactLinks, type Language } from "./profile";

export const portfolioCopy = {
  en,
  in: indonesian,
} as const;

export type PortfolioCopy = (typeof portfolioCopy)[keyof typeof portfolioCopy];
