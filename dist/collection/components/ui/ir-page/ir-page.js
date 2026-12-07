import { h, Host } from "@stencil/core";
export class IrPage {
    label;
    description;
    /** Endpoints that show the embedded interceptor's full-page loader. Omit to keep the interceptor's default list. */
    handledEndpoints;
    render() {
        return (h(Host, { key: 'a50e48055302fbfd9928baa8f2d85573f7cc7025' }, h("ir-interceptor", { key: 'c0ecbef8a4a0960653b37e860a24ee832130ba8d', ...(this.handledEndpoints ? { handledEndpoints: this.handledEndpoints } : {}) }), h("ir-toast", { key: 'c68164be69892125c967d99784b2701068500ba7' }), h("main", { key: '2a01ca6b41c033f0228745d14a9adec32854fb7f', part: "main", class: "ir-page__container" }, h("header", { key: '59c44944b7828389d703a62d63eb8ca2baff12d5', part: "header", class: "tax-page__header" }, h("slot", { key: '6f2a3838ba9a7ed0fe2d41f82f8b092234500efd', name: "heading" }, h("div", { key: 'dcfadbfa1132a7b734424cb644ae7261528223d9', class: "tax-page__heading" }, h("h3", { key: 'cb31817413b22bce711a48328652e38873351343', part: "title", class: "page-title" }, this.label), this.description && (h("p", { key: '99d3a97feff283a27e5dfe3bd7f0bbc12bd2be8c', part: "description", class: "page__description" }, this.description, h("slot", { key: 'da8158d1a49466de7a88a1887a706e20dfffd89b', name: "page-description" }))))), h("slot", { key: 'fd92d7ec8540023a6098b8a8e91f665d84d2a5ab', name: "page-header" })), h("div", { key: '00853118f64ccca71a39a50b444964f7f29e8d6d', part: "body", class: 'page-body' }, h("slot", { key: 'c9980fe2b2a9ca6a2ec274e1a5177d5a424aae05' })))));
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
