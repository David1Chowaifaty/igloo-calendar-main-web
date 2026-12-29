import { h, Host } from "@stencil/core";
export class IrPage {
    label;
    description;
    /** Endpoints that show the embedded interceptor's full-page loader. Omit to keep the interceptor's default list. */
    handledEndpoints;
    render() {
        return (h(Host, { key: '14c4bc9c0681f02a75e089d6844a6024a921424d' }, h("ir-interceptor", { key: '0187acc0e130fa8b7f4c7bda69bffda2b477d894', ...(this.handledEndpoints ? { handledEndpoints: this.handledEndpoints } : {}) }), h("ir-toast", { key: '41e9be1f4d67cd59e7053d494f947559f5f6ad71' }), h("main", { key: 'a40c8e332c847c805034a5deaaa74f3e3eb9d0c9', part: "main", class: "ir-page__container" }, h("header", { key: '022becda3472cac3816f018603e78dbf6eed0b27', part: "header", class: "tax-page__header" }, h("slot", { key: '0a724c95a8827974148aa3bed292421f9e33c666', name: "heading" }, h("div", { key: '87effb37fd3971cae1377c86dada363193d90ff4', class: "tax-page__heading" }, h("h3", { key: 'abaa39fe5c86047a627b0b3cfe54857e37539996', part: "title", class: "page-title" }, this.label), this.description && (h("p", { key: 'a4ea0ef92cb5090ce075e258cee6e41a6f059435', part: "description", class: "page__description" }, this.description, h("slot", { key: 'e443f5c170af468d9ea61c75cb8985e6fd8a9b06', name: "page-description" }))))), h("slot", { key: '76a794c708644f77fe3061c430f060beeb4592f9', name: "page-header" })), h("div", { key: '78ae943f1cec1216c6aa5e4fb67af05c5cee3796', part: "body", class: 'page-body' }, h("slot", { key: '7e7171f4c343832ac5f31f9ba1c410c9ac991a61' })))));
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
