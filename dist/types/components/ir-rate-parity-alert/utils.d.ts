import type { RateParityAlertItem } from "../../services/system/types";
/** `search` matches the property's name or code; `country` is a country name, or 'all'. */
export type RateParityFilters = {
    search: string;
    country: string;
};
export declare const DEFAULT_RATE_PARITY_FILTERS: RateParityFilters;
/** Sorted by country A→Z, then by % higher (biggest gap first). */
export declare function filterRateParityItems(items: RateParityAlertItem[], filters: RateParityFilters): RateParityAlertItem[];
/** Stay dates with the year written once ("Dec 22 – Dec 24, 2026"), unless the stay crosses into a new year. */
export declare function formatStay(checkin: string, checkout: string): string;
/** Unique countries present in the items, A→Z. */
export declare function getRateParityCountries(items: RateParityAlertItem[]): string[];
/** The English part of a name written in both Arabic and English, as many are. Arabic-only names are kept as they are. */
export declare function getEnglishName(name: string): string;
/**
 * A Google Hotels search for the property with its stay dates, 2 adults and the currency of our prices selected.
 * It searches by name, so Google may list several hotels: the API doesn't return Google's own hotel id.
 */
export declare function getGoogleHotelsUrl(item: RateParityAlertItem): string;
