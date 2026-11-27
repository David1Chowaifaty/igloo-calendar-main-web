import { h } from "@stencil/core";
export class IrSocialButton {
    render() {
        return (h("button", { key: 'f6adeb3fcfc261e898f23287ab37bfb9b3298147', class: "social-button", type: "button", onClick: e => this.socialButtonClick.emit(e) }, h("div", { key: '91a1c9846027e776c9623df0058971959eb6cf22', class: "icon" }, h("slot", { key: 'c1107e87e88faf777e23f45af348833bdc1443ff', name: "icon" })), h("span", { key: '18e62088e49e1e26f8c3aa41ccfbeb13c9d1cbc6' }, this.label)));
    }
    static get is() { return "ir-social-button"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-social-button.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-social-button.css"]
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
                "attribute": "label",
                "reflect": false
            }
        };
    }
    static get events() {
        return [{
                "method": "socialButtonClick",
                "name": "socialButtonClick",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "complexType": {
                    "original": "MouseEvent",
                    "resolved": "MouseEvent",
                    "references": {
                        "MouseEvent": {
                            "location": "global",
                            "id": "global::MouseEvent"
                        }
                    }
                }
            }];
    }
}
//# sourceMappingURL=ir-social-button.js.map
