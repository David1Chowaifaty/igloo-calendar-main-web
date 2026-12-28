import { normalizeNumericInput } from "../../../utils/number";
import { SHARED_DIAL_CODES } from "./shared-dial-codes";
/** E.164 allows 15 digits, dial code included. The shortest national numbers in use have 4. */
const MAX_DIGITS = 15;
const MIN_NATIONAL_DIGITS = 4;
const digitsOf = (text) => normalizeNumericInput(text).replace(/\D/g, '');
/** Keeps digits and the marks people write between them. Arabic digits become Latin ones. */
export const cleanPhoneText = (text) => normalizeNumericInput(text).replace(/[^\d+()\-./ ]/g, '');
/** Full numbers start with `+`, or with `00` where the keypad has no plus. */
export const isInternational = (text) => /^[^\d+]*(\+|00)/.test(normalizeNumericInput(text));
/** Built once per country list, so that reading a number costs a few map lookups. */
export function createDialIndex(countries) {
    const byDial = new Map();
    let longest = 0;
    for (const country of countries) {
        const dial = digitsOf(country.phone_prefix);
        if (!dial)
            continue;
        const sharing = byDial.get(dial);
        if (sharing)
            sharing.push(country);
        else
            byDial.set(dial, [country]);
        longest = Math.max(longest, dial.length);
    }
    return { byDial, longest };
}
/** Picks between the countries that share a dial code. */
function pickCountry(candidates, dial, nationalNumber, current) {
    const shared = SHARED_DIAL_CODES[dial];
    if (candidates.length === 1 || !shared)
        return candidates[0];
    const byCode = (code) => candidates.find(country => country.code === code);
    const areas = Object.entries(shared.areas);
    const owner = areas.find(([, prefixes]) => prefixes.some(prefix => nationalNumber.startsWith(prefix)));
    if (owner)
        return byCode(owner[0]) ?? byCode(shared.main) ?? candidates[0];
    const undecided = areas.some(([, prefixes]) => prefixes.some(prefix => prefix.startsWith(nationalNumber))) || shared.shared?.some(prefix => nationalNumber.startsWith(prefix));
    if (undecided && current && candidates.includes(current))
        return current;
    return byCode(shared.main) ?? candidates[0];
}
/** Where a leading zero is part of the number itself and is dialled from abroad too. */
const KEEPS_LEADING_ZERO = new Set(['39', '225', '229', '242', '378']);
function build(dial, digits, country) {
    const nationalNumber = KEEPS_LEADING_ZERO.has(dial) ? digits : digits.replace(/^0(?=\d)/, '');
    const isPossible = nationalNumber.length >= MIN_NATIONAL_DIGITS && dial.length + nationalNumber.length <= MAX_DIGITS;
    return { country, nationalNumber, value: `+${dial}${nationalNumber}`, isPossible };
}
/** Reads what was typed or pasted. Without a dial code, the number belongs to `current`. */
export function parsePhoneNumber(text, index, current) {
    const typed = digitsOf(text);
    if (!isInternational(text)) {
        const dial = digitsOf(current?.phone_prefix);
        return typed && dial ? build(dial, typed, current) : { country: current, nationalNumber: typed, value: typed, isPossible: false };
    }
    const digits = typed.replace(/^00/, '');
    for (let length = Math.min(index.longest, digits.length); length > 0; length--) {
        const dial = digits.slice(0, length);
        const candidates = index.byDial.get(dial);
        if (!candidates)
            continue;
        const rest = digits.slice(length);
        return build(dial, rest, pickCountry(candidates, dial, rest, current));
    }
    return { nationalNumber: digits, value: `+${digits}`, isPossible: false };
}
