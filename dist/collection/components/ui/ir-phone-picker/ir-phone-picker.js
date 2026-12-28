import { Host, h } from "@stencil/core";
import { t } from "../../../services/locale/t";
import { cleanPhoneText, createDialIndex, isInternational, parsePhoneNumber } from "./phone-number";
/**
 * A phone number field that finds the country by itself: type or paste a full number and the flag follows.
 *
 * Works in a native `<form>` (value, validation, reset, disabled fieldsets) and inside `ir-validator` with
 * `value-event="phone-change"`. Style it by part, or by state: `:state(open)`, `:state(filled)`, `:state(invalid)`.
 *
 * @slot label - Replaces the `label` text.
 * @slot hint - Replaces the `hint` text.
 * @slot end - Content after the number, such as a call button.
 *
 * @part base - The bordered field.
 * @part label - The label.
 * @part hint - The help text.
 * @part input - The number input.
 * @part trigger - The button that opens the country list.
 * @part flag - The flag in the button.
 * @part dial-code - The dial code in the button.
 * @part search - The search field of the country list.
 * @part listbox - The scrolling list of countries.
 * @part option - One country.
 * @part empty - The message shown when no country matches.
 */
export class IrPhonePicker {
    el;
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
        const message = wrong && !country ? t('Lcz_InvalidCountry', { fallback: 'Invalid Country' }) : t('Lcz_EnterPhoneNumber', { fallback: 'Enter phone number' });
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
            this.announcement = t('Lcz_SelectedCountryAnnouncement', { fallback: 'Selected country %1 %2', params });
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
        const triggerLabel = [t('Lcz_ChangeCountryCallingCode', { fallback: 'Change country calling code' }), country && `${country.name} ${country.phone_prefix}`]
            .filter(Boolean)
            .join(': ');
        return (h(Host, { key: '51093597f7c1bf8750632c7b3a1d4878aa5ddd5a', onKeyDown: this.handleKeyDown }, h("wa-input", { key: '2f5ef29c5d7a864dabb3e10269e3cb99767648c9', ref: el => (this.field = el), type: "tel", autocomplete: "tel", size: this.size, class: this.invalid ? 'field field--invalid' : 'field', exportparts: "base, label, hint, input", required: this.required, disabled: disabled, placeholder: this.placeholder, value: this.text, oninput: this.handleInput, onblur: this.handleBlur }, h("slot", { key: '0e977991de6ac45dd013bd050fb75d1495957f9c', name: "label", slot: "label" }, this.label || t('Lcz_PhoneNumber', { fallback: 'Phone number' })), hasHint && (h("slot", { key: '44cf0587941122a0ecd91377e913478cbf8bdf71', name: "hint", slot: "hint" }, this.hint)), h("slot", { key: '77286d3c011444e6b78e92bffcb0d0abec74198b', name: "end", slot: "end" }), h("button", { key: 'c1594e89994d110347f9f8f0573c940ba2596567', slot: "start", type: "button", class: "trigger", part: "trigger", disabled: disabled, ref: el => (this.trigger = el), "aria-label": triggerLabel, "aria-haspopup": "dialog", "aria-expanded": String(open), "aria-controls": open ? 'country-list' : undefined,
            // Keeps focus in the open list, so that the click below closes it instead of opening it again.
            onMouseDown: event => open && event.preventDefault(), onClick: () => (this.open = !this.open), onKeyDown: this.handleTriggerKeyDown }, country ? h("img", { class: "flag", part: "flag", src: country.flag, alt: "" }) : h("wa-icon", { name: "globe", "aria-hidden": "true" }), country && !isInternational(this.text) && (h("bdi", { key: '0dca6ffbdcde1b022595ccb2b3922ad1ba5d9af4', class: "dial-code", part: "dial-code", dir: "ltr" }, country.phone_prefix)), h("wa-icon", { key: '2ab2d349a3960950f05361dcdbeb9a6e05b7ac0d', class: "caret", name: "chevron-down", "aria-hidden": "true" }))), h("wa-popup", { key: '2d551f0e6e3fa8e9428477ef3a383e886a176013', anchor: this.trigger, active: open, placement: "bottom-start", distance: 8, flip: true, shift: true, "auto-size": "vertical", "auto-size-padding": 10 }, open && (h("div", { key: '28960e953dc8acc5f3480a731a96111aea017695', id: "country-list", role: "dialog", "aria-label": t('Lcz_SelectACountry', { fallback: 'Select a country' }), onFocusout: this.handleListFocusOut }, h("ir-phone-country-list", { key: '3831eff8ce7d047eeff14c6d9355e45b4de056e2', exportparts: "search, listbox, option, empty", countries: this.countries, selected: country, "onCountry-pick": this.handleCountryPick, "onCountry-cancel": this.handleCountryCancel })))), h("span", { key: 'a0e59b022a7981adf32d4c98d72429dd7bbd593a', class: "visually-hidden", role: "status" }, this.announcement)));
    }
    static get is() { return "ir-phone-picker"; }
    static get encapsulation() { return "shadow"; }
    static get delegatesFocus() { return true; }
    static get formAssociated() { return true; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-phone-picker.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-phone-picker.css"]
        };
    }
    static get properties() {
        return {
            "countries": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "ICountry[]",
                    "resolved": "ICountry[]",
                    "references": {
                        "ICountry": {
                            "location": "import",
                            "path": "@/models/IBooking",
                            "id": "src/models/IBooking.ts::ICountry",
                            "referenceLocation": "ICountry"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The countries to choose from."
                },
                "getter": false,
                "setter": false,
                "defaultValue": "[]"
            },
            "value": {
                "type": "string",
                "mutable": true,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The full number in E.164 form. A local number is accepted too, and is read in `countryCode`."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "value",
                "defaultValue": "''"
            },
            "countryCode": {
                "type": "string",
                "mutable": true,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "ISO code of the selected country. Follows the number as it is typed."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "country-code"
            },
            "label": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Visible label."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "label"
            },
            "hint": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Help text under the field."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "hint"
            },
            "placeholder": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Text shown while the field is empty."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "placeholder"
            },
            "size": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "NativeWaInput['size']",
                    "resolved": "\"l\" | \"large\" | \"m\" | \"medium\" | \"s\" | \"small\" | \"xl\" | \"xs\"",
                    "references": {
                        "NativeWaInput": {
                            "location": "import",
                            "path": "../ir-input/ir-input",
                            "id": "src/components/ui/ir-input/ir-input.tsx::NativeWaInput",
                            "referenceLocation": "NativeWaInput"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The field's size."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "size",
                "defaultValue": "'s'"
            },
            "name": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "The name the number is submitted under."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "name"
            },
            "required": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Whether a form needs this number before it can be submitted."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "required",
                "defaultValue": "false"
            },
            "disabled": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Whether the field is disabled."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "disabled",
                "defaultValue": "false"
            }
        };
    }
    static get states() {
        return {
            "text": {},
            "phone": {},
            "open": {},
            "formDisabled": {},
            "invalid": {},
            "announcement": {}
        };
    }
    static get events() {
        return [{
                "method": "phoneChange",
                "name": "phone-change",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Fires each time the user changes the number or its country."
                },
                "complexType": {
                    "original": "PhonePickerChangeDetail",
                    "resolved": "PhonePickerChangeDetail",
                    "references": {
                        "PhonePickerChangeDetail": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-phone-picker/ir-phone-picker.tsx",
                            "id": "src/components/ui/ir-phone-picker/ir-phone-picker.tsx::PhonePickerChangeDetail"
                        }
                    }
                }
            }, {
                "method": "phoneCountryChange",
                "name": "phone-country-change",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Fires when the country changes, picked from the list or found in the number."
                },
                "complexType": {
                    "original": "PhonePickerChangeDetail",
                    "resolved": "PhonePickerChangeDetail",
                    "references": {
                        "PhonePickerChangeDetail": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-phone-picker/ir-phone-picker.tsx",
                            "id": "src/components/ui/ir-phone-picker/ir-phone-picker.tsx::PhonePickerChangeDetail"
                        }
                    }
                }
            }, {
                "method": "phoneListOpen",
                "name": "phone-list-open",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Fires when the country list opens."
                },
                "complexType": {
                    "original": "void",
                    "resolved": "void",
                    "references": {}
                }
            }, {
                "method": "phoneListClose",
                "name": "phone-list-close",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Fires when the country list closes."
                },
                "complexType": {
                    "original": "void",
                    "resolved": "void",
                    "references": {}
                }
            }];
    }
    static get methods() {
        return {
            "focusInput": {
                "complexType": {
                    "signature": "() => Promise<void>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Moves focus to the number.",
                    "tags": []
                }
            }
        };
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "countries",
                "methodName": "handleCountriesChange"
            }, {
                "propName": "value",
                "methodName": "handleValueChange"
            }, {
                "propName": "countryCode",
                "methodName": "handleCountryCodeChange"
            }, {
                "propName": "aria-invalid",
                "methodName": "handleAriaInvalidChange"
            }, {
                "propName": "open",
                "methodName": "handleOpenChange"
            }, {
                "propName": "required",
                "methodName": "syncForm"
            }];
    }
    static get attachInternalsMemberName() { return "internals"; }
}
