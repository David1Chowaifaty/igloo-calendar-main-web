import moment from "moment";
import { nextRateParityRun } from "../ir-rate-parity-alert/utils";
const STORAGE_PREFIX = 'ir_rate_parity_';
/**
 * The property's rates kept in this tab, or null when there are none, they can't be read or a newer run is due. That
 * counts from the run they came from, not from when they were stored: last week's rates, read on a Thursday before the
 * new run lands, are already out of date.
 */
export function readStoredRateParity(propertyId, now = new Date()) {
    try {
        const rates = JSON.parse(sessionStorage.getItem(`${STORAGE_PREFIX}${propertyId}`));
        return rates?.runDate && now < nextRateParityRun(moment(rates.runDate, 'YYYY-MM-DD').toDate()) ? rates : null;
    }
    catch {
        return null;
    }
}
/** Keeps the property's rates in this tab. When session storage is full or blocked, the next visit asks the server again. */
export function storeRateParity(propertyId, rates) {
    try {
        sessionStorage.setItem(`${STORAGE_PREFIX}${propertyId}`, JSON.stringify(rates));
    }
    catch (error) {
        console.error('Failed to store the rate parity', error);
    }
}
