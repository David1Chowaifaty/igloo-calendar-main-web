import { EventEmitter } from '../../../stencil-public-runtime';
export declare class IrDialog {
    el: HTMLIrDialogElement;
    /**
     * The dialog's label as displayed in the header.
     * You should always include a relevant label, as it is required for proper accessibility.
     * If you need to display HTML, use the label slot instead.
     */
    label: string;
    /**
     * Indicates whether or not the dialog is open.
     * Toggle this attribute to show and hide the dialog.
     * It goes back to `false` by itself when the user dismisses the dialog.
     */
    open: boolean;
    /**
     * Disables the header.
     * This will also remove the default close button.
     */
    withoutHeader: boolean;
    /**
     * When enabled, the dialog will be closed when the user clicks outside of it.
     */
    lightDismiss: boolean;
    /**
     * Emitted when the dialog opens.
     */
    irDialogShow: EventEmitter<void>;
    /**
     * Emitted once each time the dialog is requested to close.
     * Calling event.preventDefault() will prevent the dialog from closing.
     * You can inspect event.detail.source to see which element caused the dialog to close.
     * If the source is the dialog element itself, the user has pressed Escape or the dialog has been closed programmatically.
     * Avoid using this unless closing the dialog will result in destructive behavior such as data loss.
     */
    irDialogHide: EventEmitter<{
        source: Element;
    }>;
    /**
     * Emitted after the dialog opens and all animations are complete.
     */
    irDialogAfterShow: EventEmitter<void>;
    /**
     * Emitted after the dialog closes and all animations are complete.
     */
    irDialogAfterHide: EventEmitter<void>;
    private slotStateVersion;
    private slotManager;
    private dialogRef?;
    /** True from the moment `wa-dialog` requests to close until the close animation is over. */
    private isClosing;
    connectedCallback(): void;
    disconnectedCallback(): void;
    openModal(): Promise<void>;
    closeModal(): Promise<void>;
    /**
     * Pushes `open` to the native dialog by hand instead of through JSX. `wa-dialog` changes its own `open`, which a
     * virtual DOM diff cannot see, and setting it to `false` while it is closing makes it request the close again.
     */
    syncOpen(): void;
    private readonly setDialogRef;
    /**
     * Nested Web Awesome components (dropdowns, selects, tooltips) emit their own
     * composed `wa-show`/`wa-hide`, which bubble through the slot into these
     * handlers. Acting on them would close the dialog when a menu closes, so only
     * the dialog's own events count.
     */
    private isOwnEvent;
    private readonly handleWaShow;
    private readonly handleWaHide;
    private readonly handleWaAfterShow;
    private readonly handleWaAfterHide;
    private emitDialogShow;
    private emitDialogHide;
    render(): any;
}
