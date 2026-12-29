'use strict';

var index = require('./index-CHsnZg7P.js');
var t = require('./t-BjwWTtFs.js');
var number = require('./number-BMeGhS9u.js');
require('./locales.store-B2fFyTsA.js');
require('./ir-date-C4wcNX1u.js');
require('./language-observer-DKp37LIu.js');
require('./moment-CdViwxPQ.js');
require('./_commonjsHelpers-BJu3ubxk.js');

/**
 * Dial codes several countries use, and the area codes that tell them apart. Every other dial code
 * names its country by itself.
 */
const SHARED_DIAL_CODES = {
    '1': {
        main: 'US',
        areas: {
            AG: ['268'],
            AI: ['264'],
            AS: ['684'],
            BB: ['246'],
            BM: ['441'],
            BS: ['242'],
            CA: ('204 226 236 249 250 257 263 289 306 343 354 365 367 368 382 403 416 418 428 431 437 438 450 468 474 506 514 519 548 579 581 584 587 604 613 639 647 672 683 705 709 742 ' +
                '753 778 780 782 807 819 825 867 873 879 902 905 942').split(' '),
            DM: ['767'],
            DO: ['809', '829', '849'],
            GD: ['473'],
            GU: ['671'],
            JM: ['658', '876'],
            KN: ['869'],
            KY: ['345'],
            LC: ['758'],
            MP: ['670'],
            MS: ['664'],
            PR: ['787', '939'],
            SX: ['721'],
            TC: ['649'],
            TT: ['868'],
            VC: ['784'],
            VG: ['284'],
            VI: ['340'],
        },
        shared: ['800', '833', '844', '855', '866', '877', '888', '900'],
    },
    '7': { main: 'RU', areas: { KZ: ['6', '7'] } },
    '39': { main: 'IT', areas: { VA: ['06698'] } },
    '44': {
        main: 'GB',
        areas: {
            GG: ['1481', '7781', '7839', '79111', '79117'],
            IM: ['1624', '74576', '7524', '7624', '7924'],
            JE: ['1534', '7509', '77003', '77007', '77008', '7797', '7829', '7937'],
        },
    },
    '47': { main: 'NO', areas: { SJ: ['79'] } },
    '61': { main: 'AU', areas: { CC: ['89162'], CX: ['89164'] } },
    '212': { main: 'MA', areas: { EH: ['5288', '5289'] } },
    '262': { main: 'RE', areas: { YT: ['269', '639'] } },
    '358': { main: 'FI', areas: { AX: ['18'] } },
    '590': { main: 'GP', areas: {} },
    '599': { main: 'CW', areas: { BQ: ['3', '4', '7'] } },
};

/** E.164 allows 15 digits, dial code included. The shortest national numbers in use have 4. */
const MAX_DIGITS = 15;
const MIN_NATIONAL_DIGITS = 4;
const digitsOf = (text) => number.normalizeNumericInput(text).replace(/\D/g, '');
/** Keeps digits and the marks people write between them. Arabic digits become Latin ones. */
const cleanPhoneText = (text) => number.normalizeNumericInput(text).replace(/[^\d+()\-./ ]/g, '');
/** Full numbers start with `+`, or with `00` where the keypad has no plus. */
const isInternational = (text) => /^[^\d+]*(\+|00)/.test(number.normalizeNumericInput(text));
/** Built once per country list, so that reading a number costs a few map lookups. */
function createDialIndex(countries) {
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
function parsePhoneNumber(text, index, current) {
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

const irPhonePickerCss = () => `:host{display:block}.trigger{display:inline-flex;align-items:center;gap:0.5rem;height:100%;padding:0;font:inherit;color:inherit;background:none;border:0;border-radius:var(--wa-border-radius-s);cursor:pointer}.trigger:focus-visible{outline:var(--wa-focus-ring);outline-offset:var(--wa-focus-ring-offset)}.trigger:disabled{cursor:not-allowed}.field--invalid::part(base){border-color:var(--wa-color-danger-border-loud);outline-color:var(--wa-color-danger-border-loud);border-width:2px}.flag{height:var(--wa-font-size-s);aspect-ratio:4/3;border-radius:3px}.caret{font-size:var(--wa-font-size-xs);color:var(--wa-color-neutral-on-quiet);transition:rotate var(--wa-transition-normal) var(--wa-transition-easing)}.trigger[aria-expanded='true'] .caret{rotate:-180deg}wa-input::part(input){direction:ltr}:host(:dir(rtl)) wa-input::part(input){text-align:right}.visually-hidden{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}@media (prefers-reduced-motion: reduce){.caret{transition:none}}`;

const IrPhonePicker = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.phoneChange = index.createEvent(this, "phone-change", 7);
        this.phoneCountryChange = index.createEvent(this, "phone-country-change", 7);
        this.phoneListOpen = index.createEvent(this, "phone-list-open", 7);
        this.phoneListClose = index.createEvent(this, "phone-list-close", 7);
        if (hostRef.$hostElement$["s-ei"]) {
            this.internals = hostRef.$hostElement$["s-ei"];
        }
        else {
            this.internals = hostRef.$hostElement$.attachInternals();
            hostRef.$hostElement$["s-ei"] = this.internals;
        }
    }
    get el() { return index.getElement(this); }
    internals;
    /** The countries to choose from. */
    countries = [];
    /** The full number in E.164 form. A local number is accepted too, and is read in `countryCode`. */
    value = '';
    /** ISO code of the selected country. Follows the number as it is typed. */
    countryCode;
    /** Visible label. */
    label;
    /** Help text under the field. */
    hint;
    /** Text shown while the field is empty. */
    placeholder;
    /** The field's size. */
    size = 's';
    /** The name the number is submitted under. */
    name;
    /** Whether a form needs this number before it can be submitted. */
    required = false;
    /** Whether the field is disabled. */
    disabled = false;
    /** What the field shows: the local number, or everything typed while it starts with a dial code. */
    text = '';
    phone = { nationalNumber: '', value: '', isPossible: false };
    open = false;
    /** Set by a disabled `<fieldset>` around the field. */
    formDisabled = false;
    /** Mirrors the host's `aria-invalid`, which `ir-validator` sets. */
    invalid = false;
    /** Read out when the country is found in the number, since the change happens outside the focused field. */
    announcement = '';
    /** Fires each time the user changes the number or its country. */
    phoneChange;
    /** Fires when the country changes, picked from the list or found in the number. */
    phoneCountryChange;
    /** Fires when the country list opens. */
    phoneListOpen;
    /** Fires when the country list closes. */
    phoneListClose;
    index;
    /** The last known country. A number typed without a dial code belongs to it. */
    lastCountry;
    field;
    trigger;
    /** What a form reset goes back to. */
    initial;
    componentWillLoad() {
        this.initial = { value: this.value, countryCode: this.countryCode };
        this.handleAriaInvalidChange(this.el.getAttribute('aria-invalid'));
        this.index = createDialIndex(this.countries);
        this.load();
    }
    componentDidLoad() {
        // Again, now that there is a field for the browser to point its message at.
        this.syncForm();
    }
    async componentDidRender() {
        // wa-input does not pass this on, and a screen reader only sees the input inside it.
        const { field } = this;
        await field?.updateComplete;
        field?.input?.setAttribute('aria-invalid', String(this.invalid));
    }
    /** Moves focus to the number. */
    async focusInput() {
        this.field?.focus();
    }
    formResetCallback() {
        this.announcement = '';
        this.countryCode = this.initial.countryCode;
        this.lastCountry = this.findCountry(this.initial.countryCode);
        this.load(this.initial.value);
    }
    formDisabledCallback(disabled) {
        this.formDisabled = disabled;
    }
    formStateRestoreCallback(state) {
        this.value = state;
    }
    handleCountriesChange() {
        this.index = createDialIndex(this.countries);
        this.load();
    }
    handleValueChange(next) {
        if (next === this.phone.value)
            return;
        const phone = parsePhoneNumber(next ?? '', this.index, this.lastCountry);
        // A page that keeps only the local number hands that back. It is the same number, so typing goes on undisturbed.
        this.show(phone, phone.value === this.phone.value ? this.text : undefined);
    }
    handleCountryCodeChange(next) {
        if (next === this.phone.country?.code)
            return;
        const country = this.findCountry(next);
        if (country)
            this.show(parsePhoneNumber(this.phone.nationalNumber, this.index, country));
    }
    handleAriaInvalidChange(next) {
        this.invalid = next === 'true';
        this.setState('invalid', this.invalid);
    }
    handleOpenChange(open) {
        this.setState('open', open);
        (open ? this.phoneListOpen : this.phoneListClose).emit();
    }
    syncForm() {
        const { value, country, isPossible } = this.phone;
        this.setState('filled', Boolean(value));
        this.internals.setFormValue(value);
        const missing = this.required && !value;
        // Without countries there is nothing to check the number against yet.
        const wrong = Boolean(value) && !isPossible && this.countries.length > 0;
        if (!missing && !wrong) {
            this.internals.setValidity({});
            return;
        }
        const message = wrong && !country ? t.t('Lcz_InvalidCountry', { fallback: 'Invalid Country' }) : t.t('Lcz_EnterPhoneNumber', { fallback: 'Enter phone number' });
        this.internals.setValidity({ valueMissing: missing, badInput: wrong }, message, this.field);
    }
    setState(name, on) {
        // Typed as read-only by TypeScript's DOM types, and missing in browsers from before 2024.
        const states = this.internals.states;
        if (on)
            states?.add(name);
        else
            states?.delete(name);
    }
    findCountry(code) {
        return code ? this.countries.find(country => country.code?.toUpperCase() === code.toUpperCase()) : undefined;
    }
    /** Reads a number and `countryCode` together, when neither has been read with this list of countries yet. */
    load(value = this.value ?? '') {
        const country = this.findCountry(this.countryCode);
        // Where countries share a dial code, the code that came with the number says which one it is.
        const own = country && parsePhoneNumber(value, createDialIndex([country]), country);
        this.show(own?.country ? own : parsePhoneNumber(value, this.index, this.lastCountry));
    }
    /** Shows a number the page set, and brings the props in line with it. */
    show(phone, text = phone.country ? phone.nationalNumber : phone.value) {
        this.phone = phone;
        this.text = text;
        this.value = phone.value;
        if (phone.country) {
            this.lastCountry = phone.country;
            this.countryCode = phone.country.code;
        }
        this.syncForm();
    }
    handleInput = (event) => {
        const field = event.target;
        this.text = this.cleanField(field);
        const before = this.phone.country;
        this.commit(parsePhoneNumber(this.text, this.index, this.lastCountry));
        const { country } = this.phone;
        if (country && country !== before) {
            const params = [country.name, country.phone_prefix];
            this.announcement = t.t('Lcz_SelectedCountryAnnouncement', { fallback: 'Selected country %1 %2', params });
        }
    };
    /** Drops what cannot be part of a phone number, keeping the caret where the user left it. */
    cleanField(field) {
        const clean = cleanPhoneText(field.value ?? '');
        if (clean !== field.value) {
            const { input } = field;
            const caret = cleanPhoneText(input.value.slice(0, input.selectionStart ?? undefined)).length;
            input.value = clean;
            input.setSelectionRange(caret, caret);
            field.value = clean;
        }
        return clean;
    }
    /** The dial code moves next to the flag once the user is done typing it. */
    handleBlur = () => {
        if (this.phone.country && isInternational(this.text))
            this.text = this.phone.nationalNumber;
    };
    /** Enter submits, as in a native field. The input cannot do it itself, because the form is outside its shadow root. */
    handleKeyDown = (event) => {
        if (event.key === 'Enter' && this.el.shadowRoot.activeElement === this.field && !event.isComposing)
            this.internals.form?.requestSubmit();
    };
    handleTriggerKeyDown = (event) => {
        const opens = event.key === 'ArrowDown' || event.key === 'ArrowUp';
        // Focus is still here for a moment after the list opens.
        const closes = event.key === 'Escape' && this.open;
        if (!opens && !closes)
            return;
        event.preventDefault();
        event.stopPropagation();
        this.open = opens;
    };
    handleCountryPick = (event) => {
        const country = event.detail;
        this.open = false;
        this.text = this.phone.nationalNumber;
        this.commit(parsePhoneNumber(this.text, this.index, country));
        this.field.focus();
    };
    handleCountryCancel = () => {
        this.open = false;
        this.trigger.focus();
    };
    /** Closes the list when focus goes anywhere else. The button closes it by itself. */
    handleListFocusOut = (event) => {
        if (event.relatedTarget !== this.trigger)
            this.open = false;
    };
    /** Takes a change the user made, and reports it. */
    commit(phone) {
        const countryChanged = phone.country !== this.phone.country;
        this.phone = phone;
        this.lastCountry = phone.country ?? this.lastCountry;
        this.value = phone.value;
        this.countryCode = phone.country?.code;
        this.syncForm();
        const { value, country, nationalNumber, isPossible } = phone;
        const detail = { value, country, dialCode: country?.phone_prefix ?? '', nationalNumber, isPossible };
        if (countryChanged)
            this.phoneCountryChange.emit(detail);
        this.phoneChange.emit(detail);
    }
    render() {
        const { country } = this.phone;
        const disabled = this.disabled || this.formDisabled;
        const open = this.open && !disabled;
        const hasHint = Boolean(this.hint) || this.el.querySelector(':scope > [slot="hint"]') !== null;
        const triggerLabel = [t.t('Lcz_ChangeCountryCallingCode', { fallback: 'Change country calling code' }), country && `${country.name} ${country.phone_prefix}`]
            .filter(Boolean)
            .join(': ');
        return (index.h(index.Host, { key: '51093597f7c1bf8750632c7b3a1d4878aa5ddd5a', onKeyDown: this.handleKeyDown }, index.h("wa-input", { key: '2f5ef29c5d7a864dabb3e10269e3cb99767648c9', ref: el => (this.field = el), type: "tel", autocomplete: "tel", size: this.size, class: this.invalid ? 'field field--invalid' : 'field', exportparts: "base, label, hint, input", required: this.required, disabled: disabled, placeholder: this.placeholder, value: this.text, oninput: this.handleInput, onblur: this.handleBlur }, index.h("slot", { key: '0e977991de6ac45dd013bd050fb75d1495957f9c', name: "label", slot: "label" }, this.label || t.t('Lcz_PhoneNumber', { fallback: 'Phone number' })), hasHint && (index.h("slot", { key: '44cf0587941122a0ecd91377e913478cbf8bdf71', name: "hint", slot: "hint" }, this.hint)), index.h("slot", { key: '77286d3c011444e6b78e92bffcb0d0abec74198b', name: "end", slot: "end" }), index.h("button", { key: 'c1594e89994d110347f9f8f0573c940ba2596567', slot: "start", type: "button", class: "trigger", part: "trigger", disabled: disabled, ref: el => (this.trigger = el), "aria-label": triggerLabel, "aria-haspopup": "dialog", "aria-expanded": String(open), "aria-controls": open ? 'country-list' : undefined,
            // Keeps focus in the open list, so that the click below closes it instead of opening it again.
            onMouseDown: event => open && event.preventDefault(), onClick: () => (this.open = !this.open), onKeyDown: this.handleTriggerKeyDown }, country ? index.h("img", { class: "flag", part: "flag", src: country.flag, alt: "" }) : index.h("wa-icon", { name: "globe", "aria-hidden": "true" }), country && !isInternational(this.text) && (index.h("bdi", { key: '0dca6ffbdcde1b022595ccb2b3922ad1ba5d9af4', class: "dial-code", part: "dial-code", dir: "ltr" }, country.phone_prefix)), index.h("wa-icon", { key: '2ab2d349a3960950f05361dcdbeb9a6e05b7ac0d', class: "caret", name: "chevron-down", "aria-hidden": "true" }))), index.h("wa-popup", { key: '2d551f0e6e3fa8e9428477ef3a383e886a176013', anchor: this.trigger, active: open, placement: "bottom-start", distance: 8, flip: true, shift: true, "auto-size": "vertical", "auto-size-padding": 10 }, open && (index.h("div", { key: '28960e953dc8acc5f3480a731a96111aea017695', id: "country-list", role: "dialog", "aria-label": t.t('Lcz_SelectACountry', { fallback: 'Select a country' }), onFocusout: this.handleListFocusOut }, index.h("ir-phone-country-list", { key: '3831eff8ce7d047eeff14c6d9355e45b4de056e2', exportparts: "search, listbox, option, empty", countries: this.countries, selected: country, "onCountry-pick": this.handleCountryPick, "onCountry-cancel": this.handleCountryCancel })))), index.h("span", { key: 'a0e59b022a7981adf32d4c98d72429dd7bbd593a', class: "visually-hidden", role: "status" }, this.announcement)));
    }
    static get delegatesFocus() { return true; }
    static get formAssociated() { return true; }
    static get watchers() { return {
        "countries": [{
                "handleCountriesChange": 0
            }],
        "value": [{
                "handleValueChange": 0
            }],
        "countryCode": [{
                "handleCountryCodeChange": 0
            }],
        "aria-invalid": [{
                "handleAriaInvalidChange": 0
            }],
        "open": [{
                "handleOpenChange": 0
            }],
        "required": [{
                "syncForm": 0
            }]
    }; }
};
IrPhonePicker.style = irPhonePickerCss();

exports.ir_phone_picker = IrPhonePicker;
