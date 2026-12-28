import type { Components, JSX } from "../types/components";

interface IrPhonePicker extends Components.IrPhonePicker, HTMLElement {}
export const IrPhonePicker: {
    prototype: IrPhonePicker;
    new (): IrPhonePicker;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
