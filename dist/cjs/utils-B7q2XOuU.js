'use strict';

var moment = require('./moment-CdViwxPQ.js');
var t = require('./t-Bzpk4HGQ.js');
var irDate = require('./ir-date-XPmSP1S5.js');

const DEFAULT_RATE_PARITY_FILTERS = { search: '', country: 'all' };
const THURSDAY = 4;
const byCountryThenGap = (a, b) => a.country.localeCompare(b.country, undefined, { sensitivity: 'base' }) || b.pct_higher - a.pct_higher;
/** Sorted by country A→Z, then by % higher (biggest gap first). */
function filterRateParityItems(items, filters) {
    const search = filters.search.trim().toLowerCase();
    const matchesSearch = (item) => [item.property_name, item.aname].some(text => text.toLowerCase().includes(search));
    const matchesCountry = (item) => !filters.country || filters.country === 'all' || item.country === filters.country;
    return items.filter(item => matchesSearch(item) && matchesCountry(item)).sort(byCountryThenGap);
}
/** Stay dates with the year written once ("Dec 22 – Dec 24, 2026"), unless the stay crosses into a new year. */
function formatStay(checkin, checkout) {
    if (checkin.slice(0, 4) !== checkout.slice(0, 4)) {
        return irDate.formatDateRange(checkin, checkout, 'MMM DD, YYYY');
    }
    return `${irDate.formatDate(checkin, 'MMM DD')} – ${irDate.formatDate(checkout, 'MMM DD, YYYY')}`;
}
/** Unique countries present in the items, A→Z. */
function getRateParityCountries(items) {
    return [...new Set(items.map(item => item.country))].sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }));
}
/** The English part of a name written in both Arabic and English, as many are. Arabic-only names are kept as they are. */
function getEnglishName(name) {
    const english = name
        .replace(/\p{Script=Arabic}+/gu, ' ')
        .replace(/\s+/g, ' ')
        .replace(/^[\s_–-]+|[\s_–-]+$/g, '');
    return /[a-z]{3}/i.test(english) ? english : name;
}
/** Protocol Buffers encoding, limited to what Google's `ts` parameter needs. */
function varint(value) {
    return value < 128 ? [value] : [(value % 128) + 128, ...varint(Math.floor(value / 128))];
}
const numberField = (id, value) => [...varint(id * 8), ...varint(value)];
const messageField = (id, body) => [...varint(id * 8 + 2), ...varint(body.length), ...body];
const dateFields = (date) => date
    .split('-')
    .map(Number)
    .flatMap((part, index) => numberField(index + 1, part));
/** Google Hotels' undocumented `ts` parameter: the stay dates for 2 adults, with prices in the given currency. */
function encodeGoogleStay({ checkin_date, checkout_date, los_nights, currency_iso }) {
    const adult = messageField(1, numberField(1, 3));
    const guests = [...adult, ...adult, ...numberField(2, 0)];
    const dates = [...messageField(1, dateFields(checkin_date)), ...messageField(2, dateFields(checkout_date)), ...numberField(3, los_nights)];
    const stay = messageField(2, [...messageField(2, dates), ...messageField(6, numberField(2, 0))]);
    const currency = messageField(1, messageField(7, Array.from(currency_iso, letter => letter.charCodeAt(0))));
    const bytes = [...numberField(1, 1), ...messageField(2, guests), ...messageField(3, stay), ...messageField(5, currency)];
    return btoa(String.fromCharCode(...bytes))
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '');
}
/**
 * A Google Hotels search for the property with its stay dates, 2 adults and the currency of our prices selected.
 * It searches by name, so Google may list several hotels: the API doesn't return Google's own hotel id.
 */
function getGoogleHotelsUrl(item) {
    // Google Hotels rarely matches a name in both languages.
    const query = `${getEnglishName(item.property_name)}, ${item.country}`;
    return `https://www.google.com/travel/search?q=${encodeURIComponent(query)}&ts=${encodeGoogleStay(item)}`;
}
/** Start (local midnight) of the next Thursday after `from`, when rate parity is re-fetched. On a Thursday, the one a week later. */
function nextRateParityRun(from) {
    const daysAhead = (THURSDAY - from.getDay() + 7) % 7 || 7;
    return new Date(from.getFullYear(), from.getMonth(), from.getDate() + daysAhead);
}
/**
 * "Rates checked on Monday, 14 December. Next check on Thursday, 17 December." for a run's `run_datetime_utc`
 * ("2026-12-14 08:26:29", UTC), in the user's time zone; the next check counts from today.
 */
function formatRateParityCheckDates(checkedAtUtc) {
    const format = 'dddd, D MMMM';
    return t.t('Lcz_RateParityCheckDates', {
        fallback: 'Rates checked on %1. Next check on %2.',
        params: [moment.hooks.utc(checkedAtUtc, 'YYYY-MM-DD HH:mm:ss').local().format(format), moment.hooks(nextRateParityRun(new Date())).format(format)],
    });
}

exports.DEFAULT_RATE_PARITY_FILTERS = DEFAULT_RATE_PARITY_FILTERS;
exports.filterRateParityItems = filterRateParityItems;
exports.formatRateParityCheckDates = formatRateParityCheckDates;
exports.formatStay = formatStay;
exports.getEnglishName = getEnglishName;
exports.getGoogleHotelsUrl = getGoogleHotelsUrl;
exports.getRateParityCountries = getRateParityCountries;
exports.nextRateParityRun = nextRateParityRun;
