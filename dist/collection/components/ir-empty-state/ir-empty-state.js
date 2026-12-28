import { Host, h } from "@stencil/core";
import { t } from "../../services/locale/t";
export class IrEmptyState {
    message;
    showIcon = true;
    render() {
        return (h(Host, { key: '924a35f2ed068300667b7864333c326a2734b803' }, h("slot", { key: '21c8e6dc0415a7a6dd2b8c7c96847e9500020c9a', name: "icon" }, this.showIcon && (h("div", { key: 'd6ed44db6d32e364ad82fdc2e4a7916e403c3146', class: 'icon_container' }, h("wa-icon", { key: 'eb16d68a7adff14e2e7d2e49f4e7451c824c9cfa', name: "ban", style: { transform: 'rotate(90deg)' } })))), h("p", { key: '18ad45e8fb2b3a431cebaf992f1b4c28f14f5cb5', part: "message", class: `message ${this.showIcon ? '' : '--secondary'}` }, this.message || t('Lcz_NoRecordsFound', { fallback: 'No records found' })), h("slot", { key: 'f5d20727e37ed0e166459d6bd4eb3cd553ae16fe' })));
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
