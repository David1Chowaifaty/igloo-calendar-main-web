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
        return (h("wa-card", { key: '607182622e62e5c55009dbba82b016fb5125f3b5', class: "ir-ghs-selection-bucket__container" }, h("div", { key: '217aeb5acb076a0f6777d6ae2a4243285ea84a61', slot: "header", class: "ir-ghs-selection-bucket__header" }, h("div", { key: '00ef551cb601c86bd5f0ca0b384a9ab29f792ff5', class: "ir-ghs-selection-bucket__header-left" }, h("h3", { key: 'b1d707e765c3f7d83b2328c168e88fcbfe7a0358', class: "ir-ghs-selection-bucket__title" }, t('Lcz_ToBeAdded', { fallback: 'To be added' })), h("wa-badge", { key: '323c51d42fffb0a3eaa371fe90a1b52ac5be9d04', variant: "brand" }, formatCount(this.selectedProperties.length))), h("div", { key: '99e243b0d12424e28013fcfe5c0c42ebbfd2fe2f', class: "ir-ghs-selection-bucket__header-right" }, h("ir-custom-button", { key: 'b6b83e9abbf473bf6c6a5164bc390b069e526767', type: "button", size: "s", variant: "brand", appearance: "filled", loading: this.isGenerating, onClickHandler: (e) => {
                const ev = e.detail;
                if (ev && typeof ev.preventDefault === 'function') {
                    ev.preventDefault();
                    ev.stopPropagation();
                }
                this.generateRequest.emit();
            }, disabled: this.selectedProperties.length === 0 }, t('Lcz_GenerateRequest', { fallback: 'Generate request' })))), h("div", { key: 'db8f2ddce9baf63a7ecaad69b786ee564fd6dab7', class: "ir-ghs-selection-bucket__body" }, h("div", { key: '7ecd68a19de6330c235dbb9c163c633846b5f080', class: "ir-ghs-selection-bucket__table-wrapper table--container" }, h("table", { key: 'd8e8b86e593972c7f7179e98d4b9e3f0add7d374', class: "ir-ghs-selection-bucket__table table align-middle mb-0" }, h("thead", { key: 'b237a31f599da9c0ffefe88d8fc106a58f1febc6' }, h("tr", { key: '5e58a452fb46da4ade7742994415c237d5d8883b', class: "ir-ghs-selection-bucket__header-row table-header" }, h("th", { key: '93fbad29969e2bdd072145993993d60539e1b225', class: "ir-ghs-selection-bucket__header-cell" }, t('Lcz_PropertyName', { fallback: 'Property name' })), h("th", { key: '45b503b901175e93c343af815d667bee084ad382', class: "ir-ghs-selection-bucket__header-cell ir-ghs-selection-bucket__header-cell--end", style: { width: '50px' } }, this.selectedProperties.length > 0 && (h("wa-button", { key: '3b8d0dc4bb7ac8b8ce0b49f16aa0aa9a90e2ae83', variant: "danger", appearance: "plain", size: "s", onClick: () => this.removeAll.emit(), title: t('Lcz_RemoveAll', { fallback: 'Remove all' }) }, h("wa-icon", { key: '793554591e7e77424010162f3a764b1a1bca0051', name: "trash" })))))), h("tbody", { key: '6d693224a9262f40c5c2e821d271afaf1b6ad68d' }, this.selectedProperties.map(p => (h("tr", { class: "ir-ghs-selection-bucket__row ir-table-row" }, h("td", { class: "ir-ghs-selection-bucket__cell ir-ghs-selection-bucket__cell--bold", title: p.NAME }, p.NAME, h("div", { class: "ir-ghs-selection-bucket__property-aname", title: p.aname }, p.aname)), h("td", { class: "ir-ghs-selection-bucket__cell ir-ghs-selection-bucket__cell--end" }, h("wa-button", { variant: "danger", appearance: "plain", size: "s", onClick: () => this.removeProperty.emit(p.AC_ID), title: t('Lcz_RemoveFromList', { fallback: 'Remove from list' }) }, h("wa-icon", { name: "trash" })))))), this.selectedProperties.length === 0 && (h("tr", { key: '3bc7b5f00a7f10d6ab739bf6a4d72a23be02722c' }, h("td", { key: '057ccb437c8ba165b7af4362dfd2f0c84d96a65d', colSpan: 2, class: "ir-ghs-selection-bucket__empty-state" }, h("p", { key: 'a028a6446ba4a0de7190d59c5f05dca9b37f89bb', class: "ir-ghs-selection-bucket__empty-text" }, t('Lcz_NoPropertiesSelectedYet', { fallback: 'No properties selected yet.' })))))))))));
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
