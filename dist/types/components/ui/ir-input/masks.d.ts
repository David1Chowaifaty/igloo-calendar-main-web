import { FactoryArg, Masked, MaskedRange } from 'imask';
/** Text as `masks.permalink` leaves it: "Beirut City" becomes "beirut-city". For text saved before the mask has tidied it. */
export declare const toPermalink: (text: string) => string;
export declare const masks: {
    readonly price: {
        readonly mask: NumberConstructor;
        readonly scale: 2;
        readonly radix: ".";
        readonly mapToRadix: readonly [","];
        readonly normalizeZeros: true;
        readonly padFractionalZeros: true;
        readonly thousandsSeparator: ",";
    };
    /** Percentage from 0 to 99 with up to 2 decimals; anything outside the range is rejected as it is typed. */
    readonly percentage: {
        readonly mask: NumberConstructor;
        readonly scale: 2;
        readonly radix: ".";
        readonly mapToRadix: readonly [","];
        readonly normalizeZeros: true;
        readonly min: 0;
        readonly max: 99;
    };
    readonly email: {
        readonly mask: RegExp;
        readonly overwrite: false;
        readonly prepare: (value: string) => string;
        readonly validate: (value: string) => boolean;
    };
    /** Part of a web address: lowercase, with a single hyphen between words. */
    readonly permalink: {
        readonly mask: RegExp;
        readonly prepare: (chars: string, masked: Masked, flags?: {
            tail?: boolean;
        }) => string;
        readonly commit: (value: string, masked: Masked) => void;
    };
    readonly url: {
        readonly mask: RegExp;
        readonly overwrite: false;
        readonly prepare: (appended: any) => any;
        readonly commit: (value: any, masked: any) => void;
    };
    readonly time: {
        readonly mask: "HH:mm";
        readonly blocks: {
            readonly HH: {
                readonly mask: typeof MaskedRange;
                readonly from: 0;
                readonly to: 23;
                readonly placeholderChar: "H";
            };
            readonly mm: {
                readonly mask: typeof MaskedRange;
                readonly from: 0;
                readonly to: 59;
                readonly placeholderChar: "m";
            };
        };
        readonly lazy: true;
        readonly placeholderChar: "_";
    };
    readonly date: {
        readonly mask: DateConstructor;
        readonly pattern: "DD/MM/YYYY";
        readonly lazy: false;
        readonly min: Date;
        readonly max: Date;
        readonly format: (date: any) => string;
        readonly parse: (str: any) => Date;
        readonly autofix: true;
        readonly placeholderChar: "_";
        readonly blocks: {
            readonly YYYY: {
                readonly mask: typeof MaskedRange;
                readonly from: 1900;
                readonly to: string;
                readonly placeholderChar: "Y";
            };
            readonly MM: {
                readonly mask: typeof MaskedRange;
                readonly from: 1;
                readonly to: 12;
                readonly placeholderChar: "M";
            };
            readonly DD: {
                readonly mask: typeof MaskedRange;
                readonly from: 1;
                readonly to: 31;
                readonly placeholderChar: "D";
            };
        };
    };
};
/**
 * Wraps mask options so anything typed or pasted in Arabic-Indic / Persian digits is converted to
 * Latin before IMask sees it. Without this, `Number` and pattern masks silently reject those
 * keystrokes, so price, time and phone fields can't be filled from an Arabic keyboard.
 *
 * Hooks the top-level `prepare`, which IMask runs on the whole string before per-character and
 * per-block handling, so it covers `Number`, pattern masks with blocks and plain regex masks
 * alike. A mask's own `prepare` (e.g. `masks.email`) still runs, on the normalized string.
 */
export declare function withLatinDigits<T extends FactoryArg>(maskArg: T): T;
