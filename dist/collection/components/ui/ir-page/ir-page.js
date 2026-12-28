import { h, Host } from "@stencil/core";
export class IrPage {
    label;
    description;
    /** Endpoints that show the embedded interceptor's full-page loader. Omit to keep the interceptor's default list. */
    handledEndpoints;
    render() {
        return (h(Host, { key: '2d7bbd55ac6a98b39413891c13be4f3d6f6f7bf9' }, h("ir-interceptor", { key: 'aa754d4d2107a1cfd698914c3e394b3632eda30d', ...(this.handledEndpoints ? { handledEndpoints: this.handledEndpoints } : {}) }), h("ir-toast", { key: '1e0c8ef26993f13eef74c08647ceccaa5307900a' }), h("main", { key: '5eb933a29d84665cd38d64179a7f1d40bfa87efb', part: "main", class: "ir-page__container" }, h("header", { key: '6165073032ae634cfdec210faab55f0b8fcbaa13', part: "header", class: "tax-page__header" }, h("slot", { key: '3ef14ad607c9fd4d8dd38c75960997e2eed3f28e', name: "heading" }, h("div", { key: 'bb6cc0bcf6ac2682b47ce4c69527d34388350e1f', class: "tax-page__heading" }, h("h3", { key: '5584919992f2113d8f802664925ebd8e9f90c493', part: "title", class: "page-title" }, this.label), this.description && (h("p", { key: '6846a3d38cb8f3653fac9e217132e353e8ce73fa', part: "description", class: "page__description" }, this.description, h("slot", { key: '51c08af0bfb0f711d1982cd38f3012cf8f76bc46', name: "page-description" }))))), h("slot", { key: '9e5002063a6067ccf01bf86f9ca66f451c4aac82', name: "page-header" })), h("div", { key: 'e3e61f5b7d9a02cbd2bc3e5caeb947ae64d0a008', part: "body", class: 'page-body' }, h("slot", { key: 'd4c774649434f893bd6ab69f32bf938388fdc340' })))));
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
