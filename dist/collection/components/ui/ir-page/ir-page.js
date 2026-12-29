import { h, Host } from "@stencil/core";
export class IrPage {
    label;
    description;
    /** Endpoints that show the embedded interceptor's full-page loader. Omit to keep the interceptor's default list. */
    handledEndpoints;
    render() {
        return (h(Host, { key: '04a2ed08c433e9b05792a8968a89db70110a20b6' }, h("ir-interceptor", { key: '93ce31339e81a7fad9ee76ddc9a8dbf173815d5b', ...(this.handledEndpoints ? { handledEndpoints: this.handledEndpoints } : {}) }), h("ir-toast", { key: '3d330af549c6a194468f03010d22327012e40893' }), h("main", { key: 'a28713d52926f1b9df7ede6e73b2e051fbc254cc', part: "main", class: "ir-page__container" }, h("header", { key: '32a2b764095269594c59857726eeb0fe6572ac3b', part: "header", class: "tax-page__header" }, h("slot", { key: '58e23c3294b3b8a3baf8163886087292810c20c4', name: "heading" }, h("div", { key: 'ce04c031b92e566150223c1366700291ab63a28f', class: "tax-page__heading" }, h("h3", { key: '51ce57beab9dfe8f67c7470268a99ec280b2b8b7', part: "title", class: "page-title" }, this.label), this.description && (h("p", { key: '7906dc4d3f0a02ab1f92bd144af4002fd416b350', part: "description", class: "page__description" }, this.description, h("slot", { key: 'b446496583577de5b5c78983b322cc4acdade6f0', name: "page-description" }))))), h("slot", { key: '860f5eba7fccc09782bb3e3a3617d72e5356a6aa', name: "page-header" })), h("div", { key: '1a1bf958fee50aaadb58bcb9a405345cb943e0fc', part: "body", class: 'page-body' }, h("slot", { key: '4fd09d13b8907293549a5ab61d21d8b709d06acd' })))));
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
