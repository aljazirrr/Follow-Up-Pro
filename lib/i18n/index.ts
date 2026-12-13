import { cookies, headers } from "next/headers";
import { dictionaries, type Dictionary, type Locale } from "./dictionaries";

export type { Locale, Dictionary };
export { dictionaries };

/**
 * Resolution order: explicit `locale` cookie, then the browser's
 * Accept-Language header (first tag only), then English.
 */
export function getLocale(): Locale {
  const value = cookies().get("locale")?.value;
  if (value === "nl" || value === "en") return value;

  const accept = headers().get("accept-language")?.toLowerCase() ?? "";
  const first = accept.split(",")[0]?.trim() ?? "";
  return first.startsWith("nl") ? "nl" : "en";
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
