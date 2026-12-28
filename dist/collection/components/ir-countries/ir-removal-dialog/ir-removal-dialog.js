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
        return (h(Host, { key: '1c68cddce6b34b8818d45a05177023e3bce39c87', "data-testid": "removal-dialog" }, h("ir-dialog", { key: '3f6afe18174f41acd30b4fd1ba2934bcc424e5bb', label: t('Lcz_Alert', { fallback: 'Alert' }), open: !!this.removal, lightDismiss: false, onIrDialogHide: e => {
                e.stopPropagation();
                this.removalDialogClose.emit();
            } }, h("span", { key: '72c72c00dec7d740ff684d361aca7feba69a61bf' }, this.shown?.message), h("div", { key: 'b1a86759843228e8fa2982564a03c9e2aab3e7da', slot: "footer", class: "ir-dialog__footer" }, h("ir-custom-button", { key: 'cabc58266148e13ed69989326bd4fe45cb356c89', size: "m", "data-dialog": "close", appearance: "filled", variant: "neutral" }, t('Lcz_Cancel', { fallback: 'Cancel' })), h("ir-custom-button", { key: '6314e8a5279e622c8b2b1d80f5f638c594e1cc97', size: "m", appearance: "accent", variant: "danger", onClickHandler: () => this.confirm() }, this.shown?.confirmLabel)))));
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
