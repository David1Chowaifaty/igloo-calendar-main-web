import type { ICountry } from "../../../../models/IBooking";
export type CountrySearch = (query: string) => ICountry[];
/** Prepares the list once, so that each key only compares strings. */
export declare function createCountrySearch(countries: ICountry[]): CountrySearch;
