import { type Country, type CountryCurrency, type LevelTwoNaming, type Marketplace } from './types';
export * from './types';
/** The country with the names its marketplaces have in `renamed`. Each country keeps its own copy of the name. */
export declare function withMarketplaceNames(country: Country, renamed: Marketplace[]): Country;
/**
 * Countries setup. There is no backend endpoint yet, so every method answers from in-memory mock data.
 * Swap the method bodies for axios calls once the API exists; the signatures are what the components rely on.
 */
export declare class CountriesService {
    getCountries(): Promise<Country[]>;
    getLevelTwoNamings(): Promise<LevelTwoNaming[]>;
    getCurrencies(): Promise<CountryCurrency[]>;
    /** Every marketplace, whether or not a country is linked to it. */
    getMarketplaces(): Promise<Marketplace[]>;
    /** Creates the country when its id is negative, otherwise replaces the saved one. Its cities and marketplaces are saved with it, and a renamed marketplace is renamed everywhere. */
    saveCountry(country: Country): Promise<Country>;
}
