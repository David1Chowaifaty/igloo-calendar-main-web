import { t } from "../../services/locale/t";
/** Formats an offset in hours for display: `2` is "GMT+2", `5.5` is "GMT+5:30", `0` is "GMT". */
export function formatGmtOffset(offset) {
    if (offset === 0)
        return 'GMT';
    const totalMinutes = Math.round(Math.abs(offset) * 60);
    const minutes = totalMinutes % 60;
    return `GMT${offset < 0 ? '-' : '+'}${Math.floor(totalMinutes / 60)}${minutes ? `:${String(minutes).padStart(2, '0')}` : ''}`;
}
/** Every offset in use around the world, in hours. */
export const GMT_OFFSETS = [
    -12, -11, -10, -9.5, -9, -8, -7, -6, -5, -4, -3.5, -3, -2, -1, 0, 1, 2, 3, 3.5, 4, 4.5, 5, 5.5, 5.75, 6, 6.5, 7, 8, 8.75, 9, 9.5, 10, 10.5, 11, 12, 12.75, 13, 14,
];
/** Select value for a city that follows its country, stored as a null offset. */
export const COUNTRY_DEFAULT_OFFSET = 'default';
/** Offsets a city can pick, its country's first. */
export function getCityOffsetOptions(countryOffset) {
    const countryDefault = typeof countryOffset === 'number'
        ? t('Lcz_CountryDefaultOffset', { fallback: '%1 (country default)', params: [formatGmtOffset(countryOffset)] })
        : t('Lcz_CountryDefault', { fallback: 'Country default' });
    return [{ value: COUNTRY_DEFAULT_OFFSET, label: countryDefault }, ...GMT_OFFSETS.map(offset => ({ value: offset.toString(), label: formatGmtOffset(offset) }))];
}
