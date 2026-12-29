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
import { OverflowAdd, OverflowRelease } from "../../../decorators/OverflowLock";
import { focusAutofocusField } from "../../../utils/autofocus";
import { SlotManager } from "../../../utils/slot";
import { h } from "@stencil/core";
const SLOT_NAMES = ['label', 'header-actions', 'footer'];
export class IrDialog {
    el;
    /**
     * The dialog's label as displayed in the header.
     * You should always include a relevant label, as it is required for proper accessibility.
     * If you need to display HTML, use the label slot instead.
     */
    label;
    /**
     * Indicates whether or not the dialog is open.
     * Toggle this attribute to show and hide the dialog.
     * It goes back to `false` by itself when the user dismisses the dialog.
     */
    open;
    /**
     * Disables the header.
     * This will also remove the default close button.
     */
    withoutHeader;
    /**
     * When enabled, the dialog will be closed when the user clicks outside of it.
     */
    lightDismiss = true;
    /**
     * Emitted when the dialog opens.
     */
    irDialogShow;
    /**
     * Emitted once each time the dialog is requested to close.
     * Calling event.preventDefault() will prevent the dialog from closing.
     * You can inspect event.detail.source to see which element caused the dialog to close.
     * If the source is the dialog element itself, the user has pressed Escape or the dialog has been closed programmatically.
     * Avoid using this unless closing the dialog will result in destructive behavior such as data loss.
     */
    irDialogHide;
    /**
     * Emitted after the dialog opens and all animations are complete.
     */
    irDialogAfterShow;
    /**
     * Emitted after the dialog closes and all animations are complete.
     */
    irDialogAfterHide;
    slotStateVersion = 0; // Trigger re-renders when slots change
    slotManager;
    dialogRef;
    /** True from the moment `wa-dialog` requests to close until the close animation is over. */
    isClosing = false;
    // Slots are tracked per connection, so a dialog that is moved in the DOM keeps working.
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
    async openModal() {
        this.open = true;
    }
    async closeModal() {
        this.open = false;
    }
    /**
     * Pushes `open` to the native dialog by hand instead of through JSX. `wa-dialog` changes its own `open`, which a
     * virtual DOM diff cannot see, and setting it to `false` while it is closing makes it request the close again.
     */
    syncOpen() {
        if (this.dialogRef && !this.isClosing) {
            this.dialogRef.open = !!this.open;
        }
    }
    setDialogRef = (el) => {
        this.dialogRef = el;
        this.syncOpen();
    };
    /**
     * Nested Web Awesome components (dropdowns, selects, tooltips) emit their own
     * composed `wa-show`/`wa-hide`, which bubble through the slot into these
     * handlers. Acting on them would close the dialog when a menu closes, so only
     * the dialog's own events count.
     */
    isOwnEvent(e) {
        return e.target === e.currentTarget;
    }
    handleWaShow = (e) => {
        if (this.isOwnEvent(e)) {
            this.emitDialogShow(e);
        }
    };
    handleWaHide = (e) => {
        if (this.isOwnEvent(e)) {
            this.emitDialogHide(e);
        }
    };
    handleWaAfterShow = (e) => {
        if (this.isOwnEvent(e)) {
            e.stopImmediatePropagation();
            this.irDialogAfterShow.emit();
            focusAutofocusField(this.el, this.dialogRef);
        }
    };
    handleWaAfterHide = async (e) => {
        if (!this.isOwnEvent(e)) {
            return;
        }
        e.stopImmediatePropagation();
        this.irDialogAfterHide.emit();
        // Lets wa-dialog settle on closed first, otherwise it would not notice being reopened.
        await this.dialogRef?.updateComplete;
        this.isClosing = false;
        this.syncOpen();
    };
    emitDialogShow(e) {
        e.stopImmediatePropagation();
        this.irDialogShow.emit();
    }
    emitDialogHide(e) {
        e.stopImmediatePropagation();
        // A second click on a close button during the animation requests the close again.
        if (this.isClosing) {
            return;
        }
        // Set before emitting, so a listener that turns `open` off does not request the close again either.
        this.isClosing = true;
        if (this.irDialogHide.emit(e.detail).defaultPrevented) {
            e.preventDefault();
            this.isClosing = false;
            this.open = true;
            return;
        }
        this.open = false;
    }
    render() {
        return (h("wa-dialog", { key: 'ea71969eea90506a1f9cd7065e90fbc2a635f5ce', ref: this.setDialogRef, "onwa-hide": this.handleWaHide, "onwa-show": this.handleWaShow, "onwa-after-hide": this.handleWaAfterHide, "onwa-after-show": this.handleWaAfterShow, label: this.label ?? '', id: "dialog-overview", style: { '--width': 'var(--ir-dialog-width,31rem)' }, "without-header": this.withoutHeader, lightDismiss: this.lightDismiss, exportparts: "dialog, header, header-actions, title, close-button, close-button__base, body, footer" }, this.slotManager.hasSlot('header-actions') && h("slot", { key: 'f6916306d6d8198b3fd1584a12c0f9b3ea472c3c', name: "header-actions", slot: "header-actions" }), this.slotManager.hasSlot('label') && h("slot", { key: '84766315895495da3bfd0a398d55b2f8afc8c34c', name: "label", slot: "label" }), h("slot", { key: '941f6a20f459b66ae922574fcbc142913f07d317' }), this.slotManager.hasSlot('footer') && h("slot", { key: '0c97559af4dc9116369aaf9f012c2e762a40fa40', name: "footer", slot: "footer" })));
    }
    static get is() { return "ir-dialog"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-dialog.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-dialog.css"]
        };
    }
    static get properties() {
        return {
            "label": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The dialog's label as displayed in the header.\nYou should always include a relevant label, as it is required for proper accessibility.\nIf you need to display HTML, use the label slot instead."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "label"
            },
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
                    "text": "Indicates whether or not the dialog is open.\nToggle this attribute to show and hide the dialog.\nIt goes back to `false` by itself when the user dismisses the dialog."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "open"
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
                    "text": "Disables the header.\nThis will also remove the default close button."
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
                    "text": "When enabled, the dialog will be closed when the user clicks outside of it."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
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
                "method": "irDialogShow",
                "name": "irDialogShow",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the dialog opens."
                },
                "complexType": {
                    "original": "void",
                    "resolved": "void",
                    "references": {}
                }
            }, {
                "method": "irDialogHide",
                "name": "irDialogHide",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted once each time the dialog is requested to close.\nCalling event.preventDefault() will prevent the dialog from closing.\nYou can inspect event.detail.source to see which element caused the dialog to close.\nIf the source is the dialog element itself, the user has pressed Escape or the dialog has been closed programmatically.\nAvoid using this unless closing the dialog will result in destructive behavior such as data loss."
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
            }, {
                "method": "irDialogAfterShow",
                "name": "irDialogAfterShow",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted after the dialog opens and all animations are complete."
                },
                "complexType": {
                    "original": "void",
                    "resolved": "void",
                    "references": {}
                }
            }, {
                "method": "irDialogAfterHide",
                "name": "irDialogAfterHide",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted after the dialog closes and all animations are complete."
                },
                "complexType": {
                    "original": "void",
                    "resolved": "void",
                    "references": {}
                }
            }];
    }
    static get methods() {
        return {
            "openModal": {
                "complexType": {
                    "signature": "() => Promise<void>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "",
                    "tags": []
                }
            },
            "closeModal": {
                "complexType": {
                    "signature": "() => Promise<void>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "",
                    "tags": []
                }
            }
        };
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
], IrDialog.prototype, "emitDialogShow", null);
__decorate([
    OverflowRelease()
], IrDialog.prototype, "emitDialogHide", null);
