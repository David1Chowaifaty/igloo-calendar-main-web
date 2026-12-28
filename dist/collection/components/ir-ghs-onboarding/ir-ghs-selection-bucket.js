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
        return (h("wa-card", { key: 'aa2980ad9a4456a199e9ae1a8eda4853110b7ca5', class: "ir-ghs-selection-bucket__container" }, h("div", { key: 'a6192cebf43863bebc0f8a94a8b76012859adab8', slot: "header", class: "ir-ghs-selection-bucket__header" }, h("div", { key: 'bf995971fd15d2f787f862fd4bac7148c8eafb44', class: "ir-ghs-selection-bucket__header-left" }, h("h3", { key: '10bf1d841f4aac26f7e90e76b8b17453da79663c', class: "ir-ghs-selection-bucket__title" }, t('Lcz_ToBeAdded', { fallback: 'To be added' })), h("wa-badge", { key: '9f775154ec5e2a324bdae9e3622ab9dbc9410c9a', variant: "brand" }, formatCount(this.selectedProperties.length))), h("div", { key: '34021f13df0bfbd783cfb503116ee78cf512f6b2', class: "ir-ghs-selection-bucket__header-right" }, h("ir-custom-button", { key: 'cd78badbc0521f248a0b5dc2506e7e7b492a1fc2', type: "button", size: "s", variant: "brand", appearance: "filled", loading: this.isGenerating, onClickHandler: (e) => {
                const ev = e.detail;
                if (ev && typeof ev.preventDefault === 'function') {
                    ev.preventDefault();
                    ev.stopPropagation();
                }
                this.generateRequest.emit();
            }, disabled: this.selectedProperties.length === 0 }, t('Lcz_GenerateRequest', { fallback: 'Generate request' })))), h("div", { key: '332c8e962f370bd64110a728990ddc9f55e7d0c3', class: "ir-ghs-selection-bucket__body" }, h("div", { key: '09b1fe067c7c4a42fa17c0839bc87f1b9dc9651b', class: "ir-ghs-selection-bucket__table-wrapper table--container" }, h("table", { key: 'b46b4f5851686bf57e8c7f766d4b33006522c7bf', class: "ir-ghs-selection-bucket__table table align-middle mb-0" }, h("thead", { key: '5fb3c897c9bbe547d408ec2b9d2405c52431a7cd' }, h("tr", { key: 'c3ed09c755375b600967262e824ce4168f5f4c70', class: "ir-ghs-selection-bucket__header-row table-header" }, h("th", { key: '4b9628bbfd33bee32041dc089cc5c0d312395be0', class: "ir-ghs-selection-bucket__header-cell" }, t('Lcz_PropertyName', { fallback: 'Property name' })), h("th", { key: 'f3ff7dc5208f6783e86fd597ea62260571a38dc8', class: "ir-ghs-selection-bucket__header-cell ir-ghs-selection-bucket__header-cell--end", style: { width: '50px' } }, this.selectedProperties.length > 0 && (h("wa-button", { key: '30e056da6b5e432823f4f35718ae5d304537f1d6', variant: "danger", appearance: "plain", size: "s", onClick: () => this.removeAll.emit(), title: t('Lcz_RemoveAll', { fallback: 'Remove all' }) }, h("wa-icon", { key: '15b9832737b0cd9b198360d9042a2dff4d395800', name: "trash" })))))), h("tbody", { key: '51d4c8d9bb8fa62eb03c70f3bedf2d53072b8280' }, this.selectedProperties.map(p => (h("tr", { class: "ir-ghs-selection-bucket__row ir-table-row" }, h("td", { class: "ir-ghs-selection-bucket__cell ir-ghs-selection-bucket__cell--bold", title: p.NAME }, p.NAME, h("div", { class: "ir-ghs-selection-bucket__property-aname", title: p.aname }, p.aname)), h("td", { class: "ir-ghs-selection-bucket__cell ir-ghs-selection-bucket__cell--end" }, h("wa-button", { variant: "danger", appearance: "plain", size: "s", onClick: () => this.removeProperty.emit(p.AC_ID), title: t('Lcz_RemoveFromList', { fallback: 'Remove from list' }) }, h("wa-icon", { name: "trash" })))))), this.selectedProperties.length === 0 && (h("tr", { key: '73bbd1a42953692b1ece5d8d620c2932f90a7eef' }, h("td", { key: 'efaec2e8e4ed8990fd1c6c685286a7c3bb6a73f6', colSpan: 2, class: "ir-ghs-selection-bucket__empty-state" }, h("p", { key: 'cf1e4fd328e49bae7f1b6df5cc5e0a2daaaeb109', class: "ir-ghs-selection-bucket__empty-text" }, t('Lcz_NoPropertiesSelectedYet', { fallback: 'No properties selected yet.' })))))))))));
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
