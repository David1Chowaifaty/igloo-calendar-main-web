import type { Components, JSX } from "../types/components";

interface IrCountriesTable extends Components.IrCountriesTable, HTMLElement {}
export const IrCountriesTable: {
    prototype: IrCountriesTable;
    new (): IrCountriesTable;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
