var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function")
        r = Reflect.decorate(decorators, target, key, desc);
    else
        for (var i = decorators.length - 1; i >= 0; i--)
            if (d = decorators[i])
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { OverflowAdd, OverflowRelease } from "../../decorators/OverflowLock";
import { focusAutofocusField } from "../../utils/autofocus";
import { SlotManager } from "../../utils/slot";
import { h } from "@stencil/core";
const SLOT_NAMES = ['label', 'header-actions', 'footer'];
export class IrDrawer {
    el;
    /**
     * Indicates whether or not the drawer is open. Toggle this attribute to show and hide the drawer.
     * It goes back to `false` by itself when the user dismisses the drawer.
     */
    open;
    /**
     * The drawer's label as displayed in the header. You should always include a relevant label, as it is required for
     * proper accessibility. If you need to display HTML, use the `label` slot instead.
     */
    label;
    /** The direction from which the drawer will open. */
    placement = 'end';
    /** Disables the header. This will also remove the default close button. */
    withoutHeader;
    /** When enabled, the drawer will be closed when the user clicks outside of it. */
    lightDismiss = true;
    slotStateVersion = 0; // Trigger re-renders when slots change
    /** Emitted when the drawer opens. */
    drawerShow;
    /** Emitted once each time the drawer is requesting to close. Calling event.preventDefault() will prevent the drawer from closing. You can inspect event.detail.source to see which element caused the drawer to close. If the source is the drawer element itself, the user has pressed Escape or the drawer has been closed programmatically. Avoid using this unless closing the drawer will result in destructive behavior such as data loss. */
    drawerHide;
    slotManager;
    drawerRef;
    /** True from the moment `wa-drawer` requests to close until the close animation is over. */
    isClosing = false;
    // Slots are tracked per connection, so a drawer that is moved in the DOM keeps working.
    connectedCallback() {
        this.slotManager = new SlotManager(this.el, SLOT_NAMES, () => this.slotStateVersion++, { shallow: true });
        this.slotManager.initialize();
        this.slotManager.setupListeners();
        this.slotStateVersion++;
    }
    disconnectedCallback() {
        this.slotManager.destroy();
        this.isClosing = false;
    }
    /**
     * Pushes `open` to the native drawer by hand instead of through JSX. `wa-drawer` changes its own `open`, which a
     * virtual DOM diff cannot see, and setting it to `false` while it is closing makes it request the close again.
     */
    syncOpen() {
        if (this.drawerRef && !this.isClosing) {
            this.drawerRef.open = !!this.open;
        }
    }
    setDrawerRef = (el) => {
        this.drawerRef = el;
        this.syncOpen();
    };
    /** Components inside the drawer (selects, tooltips, dialogs) emit the same bubbling `wa-*` events. */
    isOwnEvent(e) {
        return e.target === e.currentTarget;
    }
    handleWaShow = (e) => {
        if (this.isOwnEvent(e)) {
            this.emitDrawerShow(e);
        }
    };
    handleWaHide = (e) => {
        if (this.isOwnEvent(e)) {
            this.emitDrawerHide(e);
        }
    };
    handleWaAfterShow = (e) => {
        if (this.isOwnEvent(e)) {
            focusAutofocusField(this.el, this.drawerRef);
        }
    };
    // Left to bubble: ir-toast-provider listens to `wa-after-hide` to move toasts out of the closed drawer.
    handleWaAfterHide = async (e) => {
        if (!this.isOwnEvent(e)) {
            return;
        }
        // Lets wa-drawer settle on closed first, otherwise it would not notice being reopened.
        await this.drawerRef?.updateComplete;
        this.isClosing = false;
        this.syncOpen();
    };
    emitDrawerShow(e) {
        e.stopImmediatePropagation();
        this.drawerShow.emit();
    }
    emitDrawerHide(e) {
        e.stopImmediatePropagation();
        // A second click on a close button during the animation requests the close again.
        if (this.isClosing) {
            return;
        }
        // Set before emitting, so a listener that turns `open` off does not request the close again either.
        this.isClosing = true;
        if (this.drawerHide.emit(e.detail).defaultPrevented) {
            e.preventDefault();
            this.isClosing = false;
            this.open = true;
            return;
        }
        this.open = false;
    }
    render() {
        return (h("wa-drawer", { key: '2f702f52994a0026f900ccdb717655fc28149528', ref: this.setDrawerRef, "onwa-show": this.handleWaShow, "onwa-hide": this.handleWaHide, "onwa-after-show": this.handleWaAfterShow, "onwa-after-hide": this.handleWaAfterHide, class: "ir__drawer", label: this.label ?? '', placement: this.placement, withoutHeader: this.withoutHeader, lightDismiss: this.lightDismiss, exportparts: "dialog, header, header-actions, title, close-button, close-button__base, body, footer" }, this.slotManager.hasSlot('header-actions') && h("slot", { key: '50fbba45049b86be964480401cdbb0e7d7887130', name: "header-actions", slot: "header-actions" }), this.slotManager.hasSlot('label') && h("slot", { key: '6cbfd50cc5a2f48d0950a9be7a94599c0a05f920', name: "label", slot: "label" }), h("slot", { key: '81b1b4d96fdc289b2038865b40a36b2bb66e08c5' }), this.slotManager.hasSlot('footer') && h("slot", { key: '7b04084ebe98ec53956c6bf4547a0b2469bc7416', name: "footer", slot: "footer" })));
    }
    static get is() { return "ir-drawer"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-drawer.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-drawer.css"]
        };
    }
    static get properties() {
        return {
            "open": {
                "type": "boolean",
                "mutable": true,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Indicates whether or not the drawer is open. Toggle this attribute to show and hide the drawer.\nIt goes back to `false` by itself when the user dismisses the drawer."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "open"
            },
            "label": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "NativeDrawer['label']",
                    "resolved": "string",
                    "references": {
                        "NativeDrawer": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ir-drawer/ir-drawer.tsx",
                            "id": "src/components/ir-drawer/ir-drawer.tsx::NativeDrawer"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The drawer's label as displayed in the header. You should always include a relevant label, as it is required for\nproper accessibility. If you need to display HTML, use the `label` slot instead."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "label"
            },
            "placement": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "NativeDrawer['placement']",
                    "resolved": "\"bottom\" | \"end\" | \"start\" | \"top\"",
                    "references": {
                        "NativeDrawer": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ir-drawer/ir-drawer.tsx",
                            "id": "src/components/ir-drawer/ir-drawer.tsx::NativeDrawer"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The direction from which the drawer will open."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "placement",
                "defaultValue": "'end'"
            },
            "withoutHeader": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Disables the header. This will also remove the default close button."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "without-header"
            },
            "lightDismiss": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "When enabled, the drawer will be closed when the user clicks outside of it."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "light-dismiss",
                "defaultValue": "true"
            }
        };
    }
    static get states() {
        return {
            "slotStateVersion": {}
        };
    }
    static get events() {
        return [{
                "method": "drawerShow",
                "name": "drawerShow",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the drawer opens."
                },
                "complexType": {
                    "original": "void",
                    "resolved": "void",
                    "references": {}
                }
            }, {
                "method": "drawerHide",
                "name": "drawerHide",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted once each time the drawer is requesting to close. Calling event.preventDefault() will prevent the drawer from closing. You can inspect event.detail.source to see which element caused the drawer to close. If the source is the drawer element itself, the user has pressed Escape or the drawer has been closed programmatically. Avoid using this unless closing the drawer will result in destructive behavior such as data loss."
                },
                "complexType": {
                    "original": "{ source: Element }",
                    "resolved": "{ source: Element; }",
                    "references": {
                        "Element": {
                            "location": "import",
                            "path": "@stencil/core",
                            "id": "node_modules::Element",
                            "referenceLocation": "Element"
                        }
                    }
                }
            }];
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "open",
                "methodName": "syncOpen"
            }];
    }
}
__decorate([
    OverflowAdd()
], IrDrawer.prototype, "emitDrawerShow", null);
__decorate([
    OverflowRelease()
], IrDrawer.prototype, "emitDrawerHide", null);
