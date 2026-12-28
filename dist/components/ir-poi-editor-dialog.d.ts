import type { Components, JSX } from "../types/components";

interface IrPoiEditorDialog extends Components.IrPoiEditorDialog, HTMLElement {}
export const IrPoiEditorDialog: {
    prototype: IrPoiEditorDialog;
    new (): IrPoiEditorDialog;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
