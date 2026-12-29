import type { RateParityAlertItem } from "../../services/system/types";
/**
 * What the banner shows of a run: the property's row, null when the run doesn't list it, and when the rates were
 * checked. `runDate` is the run's calendar day (`YYYY-MM-DD`).
 */
export type StoredRateParity = {
    item: RateParityAlertItem | null;
    checkedAt: string | null;
    runDate: string | null;
};
/**
 * The property's rates kept in this tab, or null when there are none, they can't be read, they were stored `maxAgeDays`
 * ago or more, or a newer run is due. The newer run counts from the run they came from, not from when they were stored:
 * last week's rates, read on a Thursday before the new run lands, are already out of date.
 */
export declare function readStoredRateParity(propertyId: number, maxAgeDays: number, now?: Date): StoredRateParity | null;
/** Keeps the property's rates in this tab. When session storage is full or blocked, the next visit asks the server again. */
export declare function storeRateParity(propertyId: number, rates: StoredRateParity): void;
