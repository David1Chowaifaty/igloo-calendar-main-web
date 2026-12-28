import type { Components, JSX } from "../types/components";

interface IrCountries extends Components.IrCountries, HTMLElement {}
export const IrCountries: {
    prototype: IrCountries;
    new (): IrCountries;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
