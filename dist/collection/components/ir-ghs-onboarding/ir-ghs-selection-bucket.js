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
        return (h("wa-card", { key: '33ae2d32f494aecca2543323418b803152b7863a', class: "ir-ghs-selection-bucket__container" }, h("div", { key: '94d9884836b01846dea8c73905fb5ab93aea7822', slot: "header", class: "ir-ghs-selection-bucket__header" }, h("div", { key: '9115bc51bc7703c9993579fe8abca9a02c54306c', class: "ir-ghs-selection-bucket__header-left" }, h("h3", { key: 'cd03be56f145c929dd1c0b7787db340422aaf6c7', class: "ir-ghs-selection-bucket__title" }, t('Lcz_ToBeAdded', { fallback: 'To be added' })), h("wa-badge", { key: '74e3cca9dbb033a6ea4880678d8b68906989df6b', variant: "brand" }, formatCount(this.selectedProperties.length))), h("div", { key: 'a5b2f7e0a0422e16029099a72c5709f6c1f18f14', class: "ir-ghs-selection-bucket__header-right" }, h("ir-custom-button", { key: '244000825a6789d3b3cc19e2fb1659c6659af6d3', type: "button", size: "s", variant: "brand", appearance: "filled", loading: this.isGenerating, onClickHandler: (e) => {
                const ev = e.detail;
                if (ev && typeof ev.preventDefault === 'function') {
                    ev.preventDefault();
                    ev.stopPropagation();
                }
                this.generateRequest.emit();
            }, disabled: this.selectedProperties.length === 0 }, t('Lcz_GenerateRequest', { fallback: 'Generate request' })))), h("div", { key: 'a3f1042bf8a8d289e2cfdec0d9e6cbbad18b45b5', class: "ir-ghs-selection-bucket__body" }, h("div", { key: '8872f98ff5a5332f61cfcebaa4db37efc12a7cc0', class: "ir-ghs-selection-bucket__table-wrapper table--container" }, h("table", { key: 'c8dee9a663ead64c21746ea5f41b3a4b919cbded', class: "ir-ghs-selection-bucket__table table align-middle mb-0" }, h("thead", { key: '6b70026b82deadf2cbd5bd02995edf17119e32f3' }, h("tr", { key: '3543d077f84b5d9e31f10a91ad69bd51764a21f9', class: "ir-ghs-selection-bucket__header-row table-header" }, h("th", { key: 'd4b8a9bec065e1b7cb45c5f7b347c8a2a6e0797a', class: "ir-ghs-selection-bucket__header-cell" }, t('Lcz_PropertyName', { fallback: 'Property name' })), h("th", { key: '8ac9522d92e6d139c5834016867a05c8bac19286', class: "ir-ghs-selection-bucket__header-cell ir-ghs-selection-bucket__header-cell--end", style: { width: '50px' } }, this.selectedProperties.length > 0 && (h("wa-button", { key: 'e358b59fe81ebc07712ec8477cdeb9dc45d2f28e', variant: "danger", appearance: "plain", size: "s", onClick: () => this.removeAll.emit(), title: t('Lcz_RemoveAll', { fallback: 'Remove all' }) }, h("wa-icon", { key: '3b8be7247901266f2841a60e2b1a71cd8753a9f2', name: "trash" })))))), h("tbody", { key: 'c823649dd9340e18615741bff90997c9d1a7f67a' }, this.selectedProperties.map(p => (h("tr", { class: "ir-ghs-selection-bucket__row ir-table-row" }, h("td", { class: "ir-ghs-selection-bucket__cell ir-ghs-selection-bucket__cell--bold", title: p.NAME }, p.NAME, h("div", { class: "ir-ghs-selection-bucket__property-aname", title: p.aname }, p.aname)), h("td", { class: "ir-ghs-selection-bucket__cell ir-ghs-selection-bucket__cell--end" }, h("wa-button", { variant: "danger", appearance: "plain", size: "s", onClick: () => this.removeProperty.emit(p.AC_ID), title: t('Lcz_RemoveFromList', { fallback: 'Remove from list' }) }, h("wa-icon", { name: "trash" })))))), this.selectedProperties.length === 0 && (h("tr", { key: '61bde3ec121a9d7013d07093a3b31f5411676755' }, h("td", { key: '63bb8fc669ca14327d53c72c102b48e71d06c989', colSpan: 2, class: "ir-ghs-selection-bucket__empty-state" }, h("p", { key: 'b6c58fcef1d5c21307ddd2fdcd6e2df34c424b94', class: "ir-ghs-selection-bucket__empty-text" }, t('Lcz_NoPropertiesSelectedYet', { fallback: 'No properties selected yet.' })))))))))));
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
