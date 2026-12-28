import type { ICountry } from "../../../models/IBooking";
export interface PhoneNumber {
    /** Missing while the dial code is unfinished or unknown. */
    country?: ICountry;
    /** Digits after the dial code. */
    nationalNumber: string;
    /** The full number in E.164 form, such as `+9613123456`. Empty when nothing was typed. */
    value: string;
    /** The country is known and the length is one E.164 allows. Does not check each country's own rules. */
    isPossible: boolean;
}
/** Countries by dial code digits, with the longest code to look for. */
export interface DialIndex {
    byDial: ReadonlyMap<string, ICountry[]>;
    longest: number;
}
/** Keeps digits and the marks people write between them. Arabic digits become Latin ones. */
export declare const cleanPhoneText: (text: string) => string;
/** Full numbers start with `+`, or with `00` where the keypad has no plus. */
export declare const isInternational: (text: string) => boolean;
/** Built once per country list, so that reading a number costs a few map lookups. */
export declare function createDialIndex(countries: ICountry[]): DialIndex;
/** Reads what was typed or pasted. Without a dial code, the number belongs to `current`. */
export declare function parsePhoneNumber(text: string, index: DialIndex, current?: ICountry): PhoneNumber;
