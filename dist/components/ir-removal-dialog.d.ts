import type { Components, JSX } from "../types/components";

interface IrRemovalDialog extends Components.IrRemovalDialog, HTMLElement {}
export const IrRemovalDialog: {
    prototype: IrRemovalDialog;
    new (): IrRemovalDialog;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
