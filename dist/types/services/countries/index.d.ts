import { type Country, type CountryCurrency, type LevelTwoNaming, type Marketplace } from './types';
export * from './types';
/** The country with the names its marketplaces have in `renamed`. Each country keeps its own copy of the name. */
export declare function withMarketplaceNames(country: Country, renamed: Marketplace[]): Country;
/** Countries setup. Every endpoint but the currencies one is for Super Admins only. */
export declare class CountriesService {
    getCountries(): Promise<Country[]>;
    /** Whole hours only, in order. */
    getGmtOffsets(): Promise<number[]>;
    getLevelTwoNamings(): Promise<LevelTwoNaming[]>;
    getCurrencies(): Promise<CountryCurrency[]>;
    /** Every marketplace, whether or not a country is linked to it. */
    getMarketplaces(): Promise<Marketplace[]>;
    /**
     * Creates the country when its id is negative, otherwise updates it. Its cities and marketplaces are saved with it,
     * and a renamed marketplace is renamed everywhere.
     *
     * Resolves to the country as saved, or to null when it had new items and the backend did not return their ids.
     * Read the countries again then: saving those items a second time would create them twice.
     */
    saveCountry(country: Country): Promise<Country | null>;
}
