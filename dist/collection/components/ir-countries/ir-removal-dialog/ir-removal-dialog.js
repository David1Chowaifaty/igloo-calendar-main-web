import { Host, h } from "@stencil/core";
import { t } from "../../../services/locale/t";
/** Asks before anything is removed from a country or city draft. */
export class IrRemovalDialog {
    /** The removal waiting for an answer. The dialog is open while this is set. */
    removal = null;
    /** The last removal, kept so the text does not vanish while the dialog closes. */
    shown = null;
    removalDialogClose;
    handleRemovalChange(removal) {
        if (removal)
            this.shown = removal;
    }
    confirm() {
        // Null once answered, so a double click cannot apply it twice.
        this.removal?.apply();
        this.removalDialogClose.emit();
    }
    render() {
        return (h(Host, { key: '4e3b2e7e04d0e1b4c1064d4c467c185b8ebfef1d', "data-testid": "removal-dialog" }, h("ir-dialog", { key: '8265216027703e0775948f5b04148c9a752d94d0', label: t('Lcz_Alert', { fallback: 'Alert' }), open: !!this.removal, lightDismiss: false, onIrDialogHide: e => {
                e.stopPropagation();
                this.removalDialogClose.emit();
            } }, h("span", { key: '9667557f8638d10ec2a50e3e5b8de80a621519e6' }, this.shown?.message), h("div", { key: '624533df87d59ae35aa298f454b6a75ccfa6d4b2', slot: "footer", class: "ir-dialog__footer" }, h("ir-custom-button", { key: '3f5158dccf2608b34f6c5e6bce98466e60b23d40', size: "m", "data-dialog": "close", appearance: "filled", variant: "neutral" }, t('Lcz_Cancel', { fallback: 'Cancel' })), h("ir-custom-button", { key: 'b73c64a86b861466600fd97f11c293b6d6e3b063', size: "m", appearance: "accent", variant: "danger", onClickHandler: () => this.confirm() }, this.shown?.confirmLabel)))));
    }
    static get is() { return "ir-removal-dialog"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-removal-dialog.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-removal-dialog.css"]
        };
    }
    static get properties() {
        return {
            "removal": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "Removal | null",
                    "resolved": "Removal",
                    "references": {
                        "Removal": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ir-countries/ir-removal-dialog/ir-removal-dialog.tsx",
                            "id": "src/components/ir-countries/ir-removal-dialog/ir-removal-dialog.tsx::Removal"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The removal waiting for an answer. The dialog is open while this is set."
                },
                "getter": false,
                "setter": false,
                "defaultValue": "null"
            }
        };
    }
    static get states() {
        return {
            "shown": {}
        };
    }
    static get events() {
        return [{
                "method": "removalDialogClose",
                "name": "removalDialogClose",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "complexType": {
                    "original": "void",
                    "resolved": "void",
                    "references": {}
                }
            }];
    }
    static get watchers() {
        return [{
                "propName": "removal",
                "methodName": "handleRemovalChange"
            }];
    }
}
