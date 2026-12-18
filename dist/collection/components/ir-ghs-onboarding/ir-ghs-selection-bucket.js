import { h } from "@stencil/core";
import { t } from "../../services/locale/t";
import { formatCount } from "../../utils/number";
export class IrGhsSelectionBucket {
    selectedProperties = [];
    isGenerating = false;
    generateRequest;
    removeAll;
    removeProperty;
    render() {
        return (h("wa-card", { key: 'ea97a03ff42d357ec9f0af06227e07775b797b03', class: "ir-ghs-selection-bucket__container" }, h("div", { key: '7b36d58b61c7f35a273ef6eed478b6b07d2c2f70', slot: "header", class: "ir-ghs-selection-bucket__header" }, h("div", { key: '884be40d35604218b2944ff6d2946b46fd95f1e8', class: "ir-ghs-selection-bucket__header-left" }, h("h3", { key: '6f432889af450f0096d0f7d285cdecaad9ff2009', class: "ir-ghs-selection-bucket__title" }, t('Lcz_ToBeAdded', { fallback: 'To be added' })), h("wa-badge", { key: '2bc88c220b7d2eae2fae909470263d8c7fe6f39e', variant: "brand" }, formatCount(this.selectedProperties.length))), h("div", { key: '03978d32ab3a3aab0b2a948ffed447f4c618b394', class: "ir-ghs-selection-bucket__header-right" }, h("ir-custom-button", { key: 'e5cc008c2b57336473ef8b8aa4f802b7b5613dc6', type: "button", size: "s", variant: "brand", appearance: "filled", loading: this.isGenerating, onClickHandler: (e) => {
                const ev = e.detail;
                if (ev && typeof ev.preventDefault === 'function') {
                    ev.preventDefault();
                    ev.stopPropagation();
                }
                this.generateRequest.emit();
            }, disabled: this.selectedProperties.length === 0 }, t('Lcz_GenerateRequest', { fallback: 'Generate request' })))), h("div", { key: 'bbc9a4681d73eb48c7f8711ff23c6a336c22dbf7', class: "ir-ghs-selection-bucket__body" }, h("div", { key: 'ac23ff47e0b84506b73de2c25980c0f047db11b7', class: "ir-ghs-selection-bucket__table-wrapper table--container" }, h("table", { key: '24151ecb5cec47edfb4bfe10f3657abf4b0ec921', class: "ir-ghs-selection-bucket__table table align-middle mb-0" }, h("thead", { key: 'ff15b9aa15a33d8cff1ebf0656c939a5fb890d1f' }, h("tr", { key: '538c4d0ab3d8077a342bd37c44f44ea91f6f5b6b', class: "ir-ghs-selection-bucket__header-row table-header" }, h("th", { key: 'de873f0a0204a136bf7f915cf7c3c0cc396f01c5', class: "ir-ghs-selection-bucket__header-cell" }, t('Lcz_PropertyName', { fallback: 'Property name' })), h("th", { key: '3b8155512203762420f7d2881466370db28c56e0', class: "ir-ghs-selection-bucket__header-cell ir-ghs-selection-bucket__header-cell--end", style: { width: '50px' } }, this.selectedProperties.length > 0 && (h("wa-button", { key: '26b5f1c3f1b587ccc7e222dabcb2bbb6600a4b99', variant: "danger", appearance: "plain", size: "s", onClick: () => this.removeAll.emit(), title: t('Lcz_RemoveAll', { fallback: 'Remove all' }) }, h("wa-icon", { key: '1f44bce4345a364ff0695a7aa4246b464abf4383', name: "trash" })))))), h("tbody", { key: '1bc0c8a3cd626d7755ed140ae5ebf3d04422a669' }, this.selectedProperties.map(p => (h("tr", { class: "ir-ghs-selection-bucket__row ir-table-row" }, h("td", { class: "ir-ghs-selection-bucket__cell ir-ghs-selection-bucket__cell--bold", title: p.NAME }, p.NAME, h("div", { class: "ir-ghs-selection-bucket__property-aname", title: p.aname }, p.aname)), h("td", { class: "ir-ghs-selection-bucket__cell ir-ghs-selection-bucket__cell--end" }, h("wa-button", { variant: "danger", appearance: "plain", size: "s", onClick: () => this.removeProperty.emit(p.AC_ID), title: t('Lcz_RemoveFromList', { fallback: 'Remove from list' }) }, h("wa-icon", { name: "trash" })))))), this.selectedProperties.length === 0 && (h("tr", { key: '799dc8e8d1698f017a96479756b9747b2d87ccc8' }, h("td", { key: '4617116f8daf0931193e2ef9c1329466cc6c979b', colSpan: 2, class: "ir-ghs-selection-bucket__empty-state" }, h("p", { key: '7cbbc026e683b1b0cf3ade04b8e5309d8d323528', class: "ir-ghs-selection-bucket__empty-text" }, t('Lcz_NoPropertiesSelectedYet', { fallback: 'No properties selected yet.' })))))))))));
    }
    static get is() { return "ir-ghs-selection-bucket"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-ghs-selection-bucket.css", "../../common/table.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-ghs-selection-bucket.css", "../../common/table.css"]
        };
    }
    static get properties() {
        return {
            "selectedProperties": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "GHS_Candidate_Property[]",
                    "resolved": "{ AC_ID?: number; aname?: string; NAME?: string; level2?: string; COUNTRY_ID?: number; }[]",
                    "references": {
                        "GHS_Candidate_Property": {
                            "location": "import",
                            "path": "../../services/ghs/types",
                            "id": "src/services/ghs/types.ts::GHS_Candidate_Property",
                            "referenceLocation": "GHS_Candidate_Property"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "defaultValue": "[]"
            },
            "isGenerating": {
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
                "attribute": "is-generating",
                "defaultValue": "false"
            }
        };
    }
    static get events() {
        return [{
                "method": "generateRequest",
                "name": "generateRequest",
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
            }, {
                "method": "removeAll",
                "name": "removeAll",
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
            }, {
                "method": "removeProperty",
                "name": "removeProperty",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "complexType": {
                    "original": "number",
                    "resolved": "number",
                    "references": {}
                }
            }];
    }
}
