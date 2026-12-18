import { h, Host } from "@stencil/core";
export class IrPage {
    label;
    description;
    /** Endpoints that show the embedded interceptor's full-page loader. Omit to keep the interceptor's default list. */
    handledEndpoints;
    render() {
        return (h(Host, { key: 'ff7dd8b55c3f2d4db91fc64f9d4a22ebbb0b5ecd' }, h("ir-interceptor", { key: 'c5060cd7a24abec1179218b3b9dc40ec9290a5c9', ...(this.handledEndpoints ? { handledEndpoints: this.handledEndpoints } : {}) }), h("ir-toast", { key: 'c9426abe5f1c60c1622f174a7d9c19e1dd7f7963' }), h("main", { key: '4a3a0d26c39d3251da6e8a5f4b489ae5bd4b634a', part: "main", class: "ir-page__container" }, h("header", { key: 'd35a1ac676433b52aa15285a3a3f1a85e27ade74', part: "header", class: "tax-page__header" }, h("slot", { key: '2201540cfa0805b01304bad1df598daa20321ccc', name: "heading" }, h("div", { key: '24c16040a33ea55e2480b1c3c34fb4971ac94beb', class: "tax-page__heading" }, h("h3", { key: 'f3cd588e7cf65a2272f1157365db442a10175c33', part: "title", class: "page-title" }, this.label), this.description && (h("p", { key: '9e81fc9183a1ed5bd9dc831146253be2bd864402', part: "description", class: "page__description" }, this.description, h("slot", { key: 'a8798e504077c89321e25f4444ed078fbe9896ad', name: "page-description" }))))), h("slot", { key: '5a789b9fa0824f79c5b80ddade1d131499260216', name: "page-header" })), h("div", { key: 'e2eda3dddbffc11f00d97fcde4715721134fc370', part: "body", class: 'page-body' }, h("slot", { key: '51122d09b8f08fbf494dec4948614ebf26911071' })))));
    }
    static get is() { return "ir-page"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-page.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-page.css"]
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
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "label"
            },
            "description": {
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
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "description"
            },
            "handledEndpoints": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "string[]",
                    "resolved": "string[]",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Endpoints that show the embedded interceptor's full-page loader. Omit to keep the interceptor's default list."
                },
                "getter": false,
                "setter": false
            }
        };
    }
}
