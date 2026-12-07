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
        return (h("wa-card", { key: '0360d9854784d65e1949881957fabb55f3e3c154', class: "ir-ghs-selection-bucket__container" }, h("div", { key: '8527ef94104c5738c3ae2a6dd43d42b264e0b568', slot: "header", class: "ir-ghs-selection-bucket__header" }, h("div", { key: '7e05ce3cab54d05908fa827154635e38e86981fe', class: "ir-ghs-selection-bucket__header-left" }, h("h3", { key: 'e4d28b40f76e21290c2734c23b1a71aeaa8f13a2', class: "ir-ghs-selection-bucket__title" }, t('Lcz_ToBeAdded', { fallback: 'To be added' })), h("wa-badge", { key: '72fe0e0c90db1b6effd1054b6dd7461e557dbcca', variant: "brand" }, formatCount(this.selectedProperties.length))), h("div", { key: '68d2f688deadbc48fdfffe5dd206fef42b11dd96', class: "ir-ghs-selection-bucket__header-right" }, h("ir-custom-button", { key: 'bfde572b24b33a290df2b399565b21a447db2001', type: "button", size: "s", variant: "brand", appearance: "filled", loading: this.isGenerating, onClickHandler: (e) => {
                const ev = e.detail;
                if (ev && typeof ev.preventDefault === 'function') {
                    ev.preventDefault();
                    ev.stopPropagation();
                }
                this.generateRequest.emit();
            }, disabled: this.selectedProperties.length === 0 }, t('Lcz_GenerateRequest', { fallback: 'Generate request' })))), h("div", { key: '3ed26ede416b0ea8812fe898bcca5c48fe6bc75f', class: "ir-ghs-selection-bucket__body" }, h("div", { key: 'f8a5782e7bb390615d3f6eae0069be531a00f2cf', class: "ir-ghs-selection-bucket__table-wrapper table--container" }, h("table", { key: 'f2863f08d6e5617dcf378b547f5353cae5d67026', class: "ir-ghs-selection-bucket__table table align-middle mb-0" }, h("thead", { key: '62b60a225cdf6be057aa673ed93c7dcae492eea7' }, h("tr", { key: '14f1bd16f3329e28e9fd26f4b463b96646e675b0', class: "ir-ghs-selection-bucket__header-row table-header" }, h("th", { key: 'b4d6b49e2cb9ae72f0c5bc37784f156cd8a074e3', class: "ir-ghs-selection-bucket__header-cell" }, t('Lcz_PropertyName', { fallback: 'Property name' })), h("th", { key: 'f64e29bd98ad895d7a7ed7253302d2c324ff746f', class: "ir-ghs-selection-bucket__header-cell ir-ghs-selection-bucket__header-cell--end", style: { width: '50px' } }, this.selectedProperties.length > 0 && (h("wa-button", { key: '94cd6525c7394f8897c46d7f5dcf7fb01435c6d7', variant: "danger", appearance: "plain", size: "s", onClick: () => this.removeAll.emit(), title: t('Lcz_RemoveAll', { fallback: 'Remove all' }) }, h("wa-icon", { key: 'ca68bcd011a124dfdda015ba47acda5e1605e452', name: "trash" })))))), h("tbody", { key: 'ba04c101249b40cb4d14bd6b8114fb6e3297a67c' }, this.selectedProperties.map(p => (h("tr", { class: "ir-ghs-selection-bucket__row ir-table-row" }, h("td", { class: "ir-ghs-selection-bucket__cell ir-ghs-selection-bucket__cell--bold", title: p.NAME }, p.NAME, h("div", { class: "ir-ghs-selection-bucket__property-aname", title: p.aname }, p.aname)), h("td", { class: "ir-ghs-selection-bucket__cell ir-ghs-selection-bucket__cell--end" }, h("wa-button", { variant: "danger", appearance: "plain", size: "s", onClick: () => this.removeProperty.emit(p.AC_ID), title: t('Lcz_RemoveFromList', { fallback: 'Remove from list' }) }, h("wa-icon", { name: "trash" })))))), this.selectedProperties.length === 0 && (h("tr", { key: '90caae4b56c7fc136031fda2b3f43f3e10aeccf0' }, h("td", { key: '9d4cd5f92d5c8faf535f1549da0a5aac084c9ce4', colSpan: 2, class: "ir-ghs-selection-bucket__empty-state" }, h("p", { key: '3be721eb4aa3aab263dbb5c53fb14e01263e7367', class: "ir-ghs-selection-bucket__empty-text" }, t('Lcz_NoPropertiesSelectedYet', { fallback: 'No properties selected yet.' })))))))))));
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
