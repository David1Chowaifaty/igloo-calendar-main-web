import type { Components, JSX } from "../types/components";

interface IrCoordinateFields extends Components.IrCoordinateFields, HTMLElement {}
export const IrCoordinateFields: {
    prototype: IrCoordinateFields;
    new (): IrCoordinateFields;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
