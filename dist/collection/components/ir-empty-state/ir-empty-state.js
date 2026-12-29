import { Host, h } from "@stencil/core";
import { t } from "../../services/locale/t";
export class IrEmptyState {
    message;
    showIcon = true;
    render() {
        return (h(Host, { key: '10359002a4e145c6b3dd483500a9cfc78e5ac177' }, h("slot", { key: '7dfd65d412cbdcf9c97865643044782bb6e6ba34', name: "icon" }, this.showIcon && (h("div", { key: '79fc64c29888807d0fb1a316e3bab0b4a2c1169a', class: 'icon_container' }, h("wa-icon", { key: '6927bca67efaf9340fcd47e266eef77ceb727018', name: "ban", style: { transform: 'rotate(90deg)' } })))), h("p", { key: 'e3fe27a3947c8f5feaf3611c01f3e64ce6fd7cd0', part: "message", class: `message ${this.showIcon ? '' : '--secondary'}` }, this.message || t('Lcz_NoRecordsFound', { fallback: 'No records found' })), h("slot", { key: '2cfa740ee08cec89f879b33085bfb0e6373c8d94' })));
    }
    static get is() { return "ir-empty-state"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-empty-state.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-empty-state.css"]
        };
    }
    static get properties() {
        return {
            "message": {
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
                "attribute": "message"
            },
            "showIcon": {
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
                "attribute": "show-icon",
                "defaultValue": "true"
            }
        };
    }
}
