import { EventEmitter } from '../../../stencil-public-runtime';
import type { ICountry } from "../../../models/IBooking";
import { NativeWaInput } from '../ir-input/ir-input';
export interface PhonePickerChangeDetail {
    /** The full number in E.164 form, such as `+9613123456`. */
    value: string;
    /** Missing while the typed dial code is unfinished or unknown. */
    country?: ICountry;
    /** The country's dial code as the backend writes it, such as `+961`. */
    dialCode: string;
    /** Digits after the dial code. */
    nationalNumber: string;
    /** The country is known and the length is one a phone number can have. */
    isPossible: boolean;
}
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
export declare class IrPhonePicker {
    el: HTMLIrPhonePickerElement;
    internals: ElementInternals;
    /** The countries to choose from. */
    countries: ICountry[];
    /** The full number in E.164 form. A local number is accepted too, and is read in `countryCode`. */
    value: string;
    /** ISO code of the selected country. Follows the number as it is typed. */
    countryCode?: string;
    /** Visible label. */
    label?: string;
    /** Help text under the field. */
    hint?: string;
    /** Text shown while the field is empty. */
    placeholder?: string;
    /** The field's size. */
    size: NativeWaInput['size'];
    /** The name the number is submitted under. */
    name?: string;
    /** Whether a form needs this number before it can be submitted. */
    required: boolean;
    /** Whether the field is disabled. */
    disabled: boolean;
    /** What the field shows: the local number, or everything typed while it starts with a dial code. */
    private text;
    private phone;
    private open;
    /** Set by a disabled `<fieldset>` around the field. */
    private formDisabled;
    /** Mirrors the host's `aria-invalid`, which `ir-validator` sets. */
    private invalid;
    /** Read out when the country is found in the number, since the change happens outside the focused field. */
    private announcement;
    /** Fires each time the user changes the number or its country. */
    phoneChange: EventEmitter<PhonePickerChangeDetail>;
    /** Fires when the country changes, picked from the list or found in the number. */
    phoneCountryChange: EventEmitter<PhonePickerChangeDetail>;
    /** Fires when the country list opens. */
    phoneListOpen: EventEmitter<void>;
    /** Fires when the country list closes. */
    phoneListClose: EventEmitter<void>;
    private index;
    /** The last known country. A number typed without a dial code belongs to it. */
    private lastCountry?;
    private field?;
    private trigger?;
    /** What a form reset goes back to. */
    private initial;
    componentWillLoad(): void;
    componentDidLoad(): void;
    componentDidRender(): Promise<void>;
    /** Moves focus to the number. */
    focusInput(): Promise<void>;
    formResetCallback(): void;
    formDisabledCallback(disabled: boolean): void;
    formStateRestoreCallback(state: string): void;
    protected handleCountriesChange(): void;
    protected handleValueChange(next: string): void;
    protected handleCountryCodeChange(next?: string): void;
    protected handleAriaInvalidChange(next: string | null): void;
    protected handleOpenChange(open: boolean): void;
    protected syncForm(): void;
    private setState;
    private findCountry;
    /** Reads a number and `countryCode` together, when neither has been read with this list of countries yet. */
    private load;
    /** Shows a number the page set, and brings the props in line with it. */
    private show;
    private handleInput;
    /** Drops what cannot be part of a phone number, keeping the caret where the user left it. */
    private cleanField;
    /** The dial code moves next to the flag once the user is done typing it. */
    private handleBlur;
    /** Enter submits, as in a native field. The input cannot do it itself, because the form is outside its shadow root. */
    private handleKeyDown;
    private handleTriggerKeyDown;
    private handleCountryPick;
    private handleCountryCancel;
    /** Closes the list when focus goes anywhere else. The button closes it by itself. */
    private handleListFocusOut;
    /** Takes a change the user made, and reports it. */
    private commit;
    render(): any;
}
