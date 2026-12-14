import type { RateParityAlertItem } from "../../services/system/types";
/** `property` is an AC id as a string, or 'all'; `country` is a country name, or 'all'. */
export type RateParityFilters = {
    property: string;
    country: string;
};
export declare const DEFAULT_RATE_PARITY_FILTERS: RateParityFilters;
/** Sorted by country A→Z, then by % higher (biggest gap first). */
export declare function filterRateParityItems(items: RateParityAlertItem[], filters: RateParityFilters): RateParityAlertItem[];
/** Unique countries present in the items, A→Z. */
export declare function getRateParityCountries(items: RateParityAlertItem[]): string[];
