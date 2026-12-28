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
        return (h(Host, { key: '87da70259fa1c099536820b9d2b56cd3a58d8181', "data-testid": "marketplace-link-dialog" }, h("ir-dialog", { key: '70daf7915d5e520ef51dd65b01c6f315678fc9bb', label: t('Lcz_LinkMarketplace', { fallback: 'Link marketplace' }), open: this.open, lightDismiss: false, onIrDialogHide: e => {
                e.stopPropagation();
                this.marketplaceDialogClose.emit();
            } }, this.open && (h("form", { key: '75bf28cd53e93d217d6696150c299bda3a44cd77', id: this.formId, class: "marketplace-link__form", onSubmit: e => {
                e.preventDefault();
                this.submit();
            } }, h("ir-validator", { key: '09b3799f8d9bb1df1bbf290ec97219ee6821414a', schema: MarketplaceSchema.shape.name, value: this.selection, valueEvent: "" }, h("wa-select", { key: 'b4c4decc55e47d081f067fbab4020163903a5f61', size: "s", label: t('Lcz_Marketplace', { fallback: 'Marketplace' }), value: this.selection, defaultValue: this.selection, onchange: e => (this.selection = e.target.value) }, this.available.map(marketplace => (h("wa-option", { key: marketplace.id, value: marketplace.id.toString() }, marketplace.name))), h("wa-option", { key: '9c0dec0c18ef149e990e8aa3d025710c405cd82b', value: NEW_MARKETPLACE }, t('Lcz_NewMarketplace', { fallback: 'New marketplace' })))), this.selection === NEW_MARKETPLACE && (h("ir-validator", { key: '16ad64ee5f94b87bd8403cce3de95473ee1b17ac', schema: MarketplaceSchema.shape.name, value: this.name, valueEvent: "text-change input input-change" }, h("ir-input", { key: '3c979d2dc80f5b2295636b3f2e23ee02e98fcfc7', label: t('Lcz_Name', { fallback: 'Name' }), value: this.name, "onText-change": (e) => (this.name = e.detail) }))))), h("div", { key: 'e28c98fb16e2bc17ca3f5dbb5f36796a9d0bff1f', slot: "footer", class: "ir-dialog__footer" }, h("ir-custom-button", { key: 'e9d4fac855f14f739c63e60176f4cb776b00e571', size: "m", "data-dialog": "close", appearance: "filled", variant: "neutral" }, t('Lcz_Cancel', { fallback: 'Cancel' })), h("ir-custom-button", { key: '76b542a7ea66355244d1198e382704180ab7c73a', size: "m", type: "submit", form: this.formId, appearance: "accent", variant: "brand" }, t('Lcz_Link', { fallback: 'Link' }))))));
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
