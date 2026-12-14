import { h, Host } from "@stencil/core";
export class IrPage {
    label;
    description;
    /** Endpoints that show the embedded interceptor's full-page loader. Omit to keep the interceptor's default list. */
    handledEndpoints;
    render() {
        return (h(Host, { key: '59557b8c0a026ace31d61fd85f6421e92723fcf5' }, h("ir-interceptor", { key: '6c5ce5dd8fda481fe2e545e7db49648c84404c61', ...(this.handledEndpoints ? { handledEndpoints: this.handledEndpoints } : {}) }), h("ir-toast", { key: 'ffee8327d8cc24f244321d4c6c0336f803455459' }), h("main", { key: 'ec7a728764fa3cae4ab91450ff8a76cda4578411', part: "main", class: "ir-page__container" }, h("header", { key: '8ccf4b321f1a3de6444f60c17283cc1a134fdf54', part: "header", class: "tax-page__header" }, h("slot", { key: '3953c69266aa555c6b9740345b9394f76b223619', name: "heading" }, h("div", { key: '6069e5f9aa909874a95dcb64ad8a55fc159a468d', class: "tax-page__heading" }, h("h3", { key: '9924e7cd95ec232152125e528c0711d10330d212', part: "title", class: "page-title" }, this.label), this.description && (h("p", { key: '74e271d80dae55a013f35739f299395515156804', part: "description", class: "page__description" }, this.description, h("slot", { key: '1e63b7fcc9dc08ea8eb4a5e05a18fccf64c3ecf3', name: "page-description" }))))), h("slot", { key: '1d6c73ee7c347532a14edc0b1597f7b4428117dc', name: "page-header" })), h("div", { key: 'abe4f14fcde913bc4664c9764b8d2ff87d7ec2d8', part: "body", class: 'page-body' }, h("slot", { key: '10094b8a78959e4df692d37a38f82892984c971b' })))));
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
