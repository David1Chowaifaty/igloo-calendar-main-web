export interface SharedDialCode {
    /** The country a number belongs to when no area code below claims it. */
    main: string;
    /** Country code -> the digits its national numbers start with. */
    areas: Record<string, readonly string[]>;
    /** Prefixes that belong to no country, such as toll-free. */
    shared?: readonly string[];
}
/**
 * Dial codes several countries use, and the area codes that tell them apart. Every other dial code
 * names its country by itself.
 */
export declare const SHARED_DIAL_CODES: Readonly<Record<string, SharedDialCode>>;
