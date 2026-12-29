/** Formats an offset in hours for display: `2` is "GMT+2", `5.5` is "GMT+5:30", `0` is "GMT". */
export declare function formatGmtOffset(offset: number): string;
/** Select value for a city that follows its country, stored as a null offset. */
export declare const COUNTRY_DEFAULT_OFFSET = "default";
/** Options for picking one of `offsets`. */
export declare const getOffsetOptions: (offsets: number[]) => {
    value: string;
    label: string;
}[];
/** Offsets a city can pick, its country's first. */
export declare function getCityOffsetOptions(countryOffset: number | null | undefined, offsets: number[]): {
    value: string;
    label: string;
}[];
