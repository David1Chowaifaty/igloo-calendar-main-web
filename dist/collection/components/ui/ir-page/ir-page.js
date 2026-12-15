import { h, Host } from "@stencil/core";
export class IrPage {
    label;
    description;
    /** Endpoints that show the embedded interceptor's full-page loader. Omit to keep the interceptor's default list. */
    handledEndpoints;
    render() {
        return (h(Host, { key: '888d7214d015c6995c73fe2da642b0e6f65ac5e4' }, h("ir-interceptor", { key: '4a529a3c05442a324159f7bdaf6f1e68c0c43ea0', ...(this.handledEndpoints ? { handledEndpoints: this.handledEndpoints } : {}) }), h("ir-toast", { key: '939b24218c2eabe05f91f396e24cb91ccd0c93d0' }), h("main", { key: '51e65b8005e9cee3f31861254c81a29caeacc2e8', part: "main", class: "ir-page__container" }, h("header", { key: 'f37e39b12ebf20c0209221145946681b02034e9e', part: "header", class: "tax-page__header" }, h("slot", { key: '320847ac87f7fee774a92e878a85165392246f3f', name: "heading" }, h("div", { key: 'c8b74b45341c4269055a78b757197e2dee04c42d', class: "tax-page__heading" }, h("h3", { key: '192f532487b8b440daa0a9967e24939f62bfb28c', part: "title", class: "page-title" }, this.label), this.description && (h("p", { key: '0653662cf6c1bf0b188a97c900c3c4f142647782', part: "description", class: "page__description" }, this.description, h("slot", { key: '18e8b622f64ce44b7ab7483fdf6b798fac774903', name: "page-description" }))))), h("slot", { key: '089010383a10eec0d47f5a07a910d5b1352a74c5', name: "page-header" })), h("div", { key: 'a86a758392402dd17c05d4780540bd60fad28c50', part: "body", class: 'page-body' }, h("slot", { key: '2482616f4f2b4b70b5d1cf471ff99cda0778216f' })))));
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
