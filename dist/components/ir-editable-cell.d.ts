import type { Components, JSX } from "../types/components";

interface IrEditableCell extends Components.IrEditableCell, HTMLElement {}
export const IrEditableCell: {
    prototype: IrEditableCell;
    new (): IrEditableCell;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
