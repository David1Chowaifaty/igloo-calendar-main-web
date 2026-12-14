export const DEFAULT_RATE_PARITY_FILTERS = { property: 'all', country: 'all' };
const byCountryThenGap = (a, b) => a.country.localeCompare(b.country, undefined, { sensitivity: 'base' }) || b.pct_higher - a.pct_higher;
/** Sorted by country A→Z, then by % higher (biggest gap first). */
export function filterRateParityItems(items, filters) {
    const matchesProperty = (item) => !filters.property || filters.property === 'all' || String(item.ac_id) === filters.property;
    const matchesCountry = (item) => !filters.country || filters.country === 'all' || item.country === filters.country;
    return items.filter(item => matchesProperty(item) && matchesCountry(item)).sort(byCountryThenGap);
}
/** Unique countries present in the items, A→Z. */
export function getRateParityCountries(items) {
    return [...new Set(items.map(item => item.country))].sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }));
}
