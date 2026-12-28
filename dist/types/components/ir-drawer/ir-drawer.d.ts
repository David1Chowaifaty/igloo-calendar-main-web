import type WaDrawer from '@awesome.me/webawesome/dist/components/drawer/drawer';
import { EventEmitter } from '../../stencil-public-runtime';
export type NativeDrawer = WaDrawer;
export declare class IrDrawer {
    el: HTMLIrDrawerElement;
    /**
     * Indicates whether or not the drawer is open. Toggle this attribute to show and hide the drawer.
     * It goes back to `false` by itself when the user dismisses the drawer.
     */
    open: boolean;
    /**
     * The drawer's label as displayed in the header. You should always include a relevant label, as it is required for
     * proper accessibility. If you need to display HTML, use the `label` slot instead.
     */
    label: NativeDrawer['label'];
    /** The direction from which the drawer will open. */
    placement: NativeDrawer['placement'];
    /** Disables the header. This will also remove the default close button. */
    withoutHeader: boolean;
    /** When enabled, the drawer will be closed when the user clicks outside of it. */
    lightDismiss: boolean;
    private slotStateVersion;
    /** Emitted when the drawer opens. */
    drawerShow: EventEmitter<void>;
    /** Emitted once each time the drawer is requesting to close. Calling event.preventDefault() will prevent the drawer from closing. You can inspect event.detail.source to see which element caused the drawer to close. If the source is the drawer element itself, the user has pressed Escape or the drawer has been closed programmatically. Avoid using this unless closing the drawer will result in destructive behavior such as data loss. */
    drawerHide: EventEmitter<{
        source: Element;
    }>;
    private slotManager;
    private drawerRef?;
    /** True from the moment `wa-drawer` requests to close until the close animation is over. */
    private isClosing;
    connectedCallback(): void;
    disconnectedCallback(): void;
    /**
     * Pushes `open` to the native drawer by hand instead of through JSX. `wa-drawer` changes its own `open`, which a
     * virtual DOM diff cannot see, and setting it to `false` while it is closing makes it request the close again.
     */
    syncOpen(): void;
    private readonly setDrawerRef;
    /** Components inside the drawer (selects, tooltips, dialogs) emit the same bubbling `wa-*` events. */
    private isOwnEvent;
    private readonly handleWaShow;
    private readonly handleWaHide;
    private readonly handleWaAfterShow;
    private readonly handleWaAfterHide;
    private emitDrawerShow;
    private emitDrawerHide;
    render(): any;
}
