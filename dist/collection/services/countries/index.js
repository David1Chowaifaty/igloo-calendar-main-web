import { MOCK_COUNTRIES, MOCK_CURRENCIES, MOCK_LEVEL_TWO_NAMINGS, MOCK_MARKETPLACES } from "./mock-data";
import { CountrySchema } from "./types";
export * from './types';
/** Shared by every `CountriesService` instance, the way a backend would be. Resets on page reload. */
let countries = structuredClone(MOCK_COUNTRIES);
let marketplaces = structuredClone(MOCK_MARKETPLACES);
let lastId = 1000;
/** Gives a real id to an item created in the editor, which carries a negative one. */
function withId(item) {
    return item.id < 0 ? { ...item, id: ++lastId } : item;
}
/** The country with the names its marketplaces have in `renamed`. Each country keeps its own copy of the name. */
export function withMarketplaceNames(country, renamed) {
    return { ...country, marketplaces: country.marketplaces.map(linked => renamed.find(({ id }) => id === linked.id) ?? linked) };
}
/**
 * Countries setup. There is no backend endpoint yet, so every method answers from in-memory mock data.
 * Swap the method bodies for axios calls once the API exists; the signatures are what the components rely on.
 */
export class CountriesService {
    async getCountries() {
        return structuredClone(countries);
    }
    async getLevelTwoNamings() {
        return structuredClone(MOCK_LEVEL_TWO_NAMINGS);
    }
    async getCurrencies() {
        return structuredClone(MOCK_CURRENCIES);
    }
    /** Every marketplace, whether or not a country is linked to it. */
    async getMarketplaces() {
        return structuredClone(marketplaces);
    }
    /** Creates the country when its id is negative, otherwise replaces the saved one. Its cities and marketplaces are saved with it, and a renamed marketplace is renamed everywhere. */
    async saveCountry(country) {
        const parsed = CountrySchema.parse(country);
        const saved = withId({
            ...parsed,
            cities: parsed.cities.map(city => withId({ ...city, pois: city.pois.map(withId) })),
            marketplaces: parsed.marketplaces.map(withId),
        });
        marketplaces = [
            ...marketplaces.map(known => saved.marketplaces.find(({ id }) => id === known.id) ?? known),
            ...saved.marketplaces.filter(linked => !marketplaces.some(known => known.id === linked.id)),
        ];
        const isKnown = countries.some(existing => existing.id === saved.id);
        countries = (isKnown ? countries.map(existing => (existing.id === saved.id ? saved : existing)) : [...countries, saved]).map(existing => withMarketplaceNames(existing, saved.marketplaces));
        return structuredClone(saved);
    }
}
