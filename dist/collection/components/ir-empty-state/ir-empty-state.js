import { Host, h } from "@stencil/core";
import { t } from "../../services/locale/t";
export class IrEmptyState {
    message;
    showIcon = true;
    render() {
        return (h(Host, { key: '0295611aacd1f0093a4f0814cd7e2b7dc03a9979' }, h("slot", { key: '931c58c3c8feeab0488efec0c83358b1726f693e', name: "icon" }, this.showIcon && (h("div", { key: 'fb26611796fd2017590313762e32a49ea65aad52', class: 'icon_container' }, h("wa-icon", { key: 'a08199d6c0e0d15e32f408f9e7af30e9567ef452', name: "ban", style: { transform: 'rotate(90deg)' } })))), h("p", { key: 'c7f6a2c32be4e11b54f6f2bf05542acecb15bec5', part: "message", class: `message ${this.showIcon ? '' : '--secondary'}` }, this.message || t('Lcz_NoRecordsFound', { fallback: 'No records found' })), h("slot", { key: '33abfe8c2f7aa97a75b01fcab0c4b6bd4fb8d1ee' })));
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
