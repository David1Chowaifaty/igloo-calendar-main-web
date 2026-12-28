import { EventEmitter } from '../../../stencil-public-runtime';
export interface Removal {
    /** The question, naming what goes. */
    message: string;
    /** Label of the button that goes ahead, e.g. "Delete". */
    confirmLabel: string;
    apply: () => void;
}
/** Asks before anything is removed from a country or city draft. */
export declare class IrRemovalDialog {
    /** The removal waiting for an answer. The dialog is open while this is set. */
    removal: Removal | null;
    /** The last removal, kept so the text does not vanish while the dialog closes. */
    shown: Removal | null;
    removalDialogClose: EventEmitter<void>;
    handleRemovalChange(removal: Removal | null): void;
    private confirm;
    render(): any;
}
