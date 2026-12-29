import { Host, h } from "@stencil/core";
import { v4 } from "uuid";
import { MarketplaceSchema } from "../../../../services/countries/index";
import { t } from "../../../../services/locale/t";
/** Select value for "create one instead of picking". */
const NEW_MARKETPLACE = 'new';
/** Links the country to a marketplace: an existing one, or a new one created from its name. */
export class IrMarketplaceLinkDialog {
    open = false;
    /** Marketplaces the country is not linked to yet. */
    available = [];
    selection = '';
    name = '';
    /** The name of the marketplace to link. Whoever listens decides whether it already exists. */
    marketplaceChosen;
    marketplaceDialogClose;
    formId = `marketplace-form__id-${v4()}`;
    handleOpenChange() {
        this.selection = '';
        this.name = '';
    }
    submit() {
        const chosen = this.selection === NEW_MARKETPLACE ? this.name : this.available.find(marketplace => marketplace.id.toString() === this.selection)?.name;
        const result = MarketplaceSchema.shape.name.safeParse(chosen);
        if (result.success)
            this.marketplaceChosen.emit(result.data);
    }
    render() {
        return (h(Host, { key: 'f50e6e60253273025cbf399097989c7c3d3fce86', "data-testid": "marketplace-link-dialog" }, h("ir-dialog", { key: 'eb88a73a5943ae00ce636c0220ff52b9f5d4e237', label: t('Lcz_LinkMarketplace', { fallback: 'Link marketplace' }), open: this.open, lightDismiss: false, onIrDialogHide: e => {
                e.stopPropagation();
                this.marketplaceDialogClose.emit();
            } }, this.open && (h("form", { key: '9e8f17b24d73a5f8b3c05110d829b8e6048d93b4', id: this.formId, class: "marketplace-link__form", onSubmit: e => {
                e.preventDefault();
                this.submit();
            } }, h("ir-validator", { key: '3597d62bd04fbadae7453779307cd8e2a75d1a31', schema: MarketplaceSchema.shape.name, value: this.selection, valueEvent: "" }, h("wa-select", { key: '6eccf201ac9010969e32b9cbe0072031cd476c45', size: "s", label: t('Lcz_Marketplace', { fallback: 'Marketplace' }), value: this.selection, defaultValue: this.selection, onchange: e => (this.selection = e.target.value) }, this.available.map(marketplace => (h("wa-option", { key: marketplace.id, value: marketplace.id.toString() }, marketplace.name))), h("wa-option", { key: 'bf4e65e3017d4c601a07d56704e4cf3a1c07fce1', value: NEW_MARKETPLACE }, t('Lcz_NewMarketplace', { fallback: 'New marketplace' })))), this.selection === NEW_MARKETPLACE && (h("ir-validator", { key: '24ad5a692e3d8bc7badad75b5bd200bb49bc490d', schema: MarketplaceSchema.shape.name, value: this.name, valueEvent: "text-change input input-change" }, h("ir-input", { key: '78305f46d7cf013e472963d8d934502f4e54b662', label: t('Lcz_Name', { fallback: 'Name' }), value: this.name, "onText-change": (e) => (this.name = e.detail) }))))), h("div", { key: '9ffdc72ef8a66278d576c1117eed206599f3e24a', slot: "footer", class: "ir-dialog__footer" }, h("ir-custom-button", { key: 'b7884d1b3dfebc0994c21927e267648c6bb7df46', size: "m", "data-dialog": "close", appearance: "filled", variant: "neutral" }, t('Lcz_Cancel', { fallback: 'Cancel' })), h("ir-custom-button", { key: '813361abd4e4bce5a7703da15c224bd20d2a6688', size: "m", type: "submit", form: this.formId, appearance: "accent", variant: "brand" }, t('Lcz_Link', { fallback: 'Link' }))))));
    }
    static get is() { return "ir-marketplace-link-dialog"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-marketplace-link-dialog.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-marketplace-link-dialog.css"]
        };
    }
    static get properties() {
        return {
            "open": {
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
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "open",
                "defaultValue": "false"
            },
            "available": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "Marketplace[]",
                    "resolved": "{ name?: string; id?: number; }[]",
                    "references": {
                        "Marketplace": {
                            "location": "import",
                            "path": "@/services/countries",
                            "id": "src/services/countries/index.ts::Marketplace",
                            "referenceLocation": "Marketplace"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Marketplaces the country is not linked to yet."
                },
                "getter": false,
                "setter": false,
                "defaultValue": "[]"
            }
        };
    }
    static get states() {
        return {
            "selection": {},
            "name": {}
        };
    }
    static get events() {
        return [{
                "method": "marketplaceChosen",
                "name": "marketplaceChosen",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "The name of the marketplace to link. Whoever listens decides whether it already exists."
                },
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                }
            }, {
                "method": "marketplaceDialogClose",
                "name": "marketplaceDialogClose",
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
                "propName": "open",
                "methodName": "handleOpenChange"
            }];
    }
}
