import { h, Host } from "@stencil/core";
export class IrPage {
    label;
    description;
    /** Endpoints that show the embedded interceptor's full-page loader. Omit to keep the interceptor's default list. */
    handledEndpoints;
    render() {
        return (h(Host, { key: 'ced5d297e3521453f8e6fe82d97651364bd4b7dc' }, h("ir-interceptor", { key: 'b5b95c950267bd7f7d38a086c44e85c9a2f8344e', ...(this.handledEndpoints ? { handledEndpoints: this.handledEndpoints } : {}) }), h("ir-toast", { key: '1933f5de7acd1c3ca5e49d28c9483f9f38f68045' }), h("main", { key: '66bcbc507e63f4e040adcc143b0d01c8324fc59b', part: "main", class: "ir-page__container" }, h("header", { key: 'ac471afbdc8a825247817fa6e63dc1f60cb5d923', part: "header", class: "tax-page__header" }, h("slot", { key: '9be6ed6b054d7ca4897c6f713eea44b24e3c1b75', name: "heading" }, h("div", { key: '54bc8416b73013b811596f740cc09574a6f4fbed', class: "tax-page__heading" }, h("h3", { key: '3397657c3f3b3d48b55943297783f78d7521c9c2', part: "title", class: "page-title" }, this.label), this.description && (h("p", { key: '38eb5b39d37a42ccfe400f5343334ef0c8276b3c', part: "description", class: "page__description" }, this.description, h("slot", { key: '6e062dbc5e9731c393dedb4011faf93cc6ff530d', name: "page-description" }))))), h("slot", { key: '4402c7fbf248b69924e027be7c5782fa36b30c32', name: "page-header" })), h("div", { key: '782e7ac9ab3f150f91a12c789b73e9d9967a0d7e', part: "body", class: 'page-body' }, h("slot", { key: '99a8430aa5f97843e048cf1daf01d642744364cc' })))));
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
