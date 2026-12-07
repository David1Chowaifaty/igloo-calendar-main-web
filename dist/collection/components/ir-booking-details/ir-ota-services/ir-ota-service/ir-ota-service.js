import { h } from "@stencil/core";
import { t } from "../../../../services/locale/t";
import { formatCount, formatNumber } from "../../../../utils/number";
export class IrOtaService {
    service;
    render() {
        return (h("div", { key: '3271095484dcb553077758b86c769ffbb5d9440f', class: "p-1" }, h("div", { key: '3f6e09e54d184c97529a87a25a4af9b4cd1803cf', class: "m-0 p-0 d-flex align-items-center justify-content-between" }, h("p", { key: '9cb7a8e90fd6d7e98051e70e06dce9a623dfcff3', class: "m-0 d-flex align-items-center", style: { gap: '0.5rem' } }, h("b", { key: '863de4f6e5655e050597db8dd57f2f3ce4262bcf' }, this.service.name), h("span", { key: 'a7f8df138bd481f3685568c838b354f646c16c12', class: "p-0 m-0" }, formatCount(this.service?.persons), " ", this.service.persons > 1 ? t('Lcz_PersonPlural', { fallback: 'persons' }) : t('Lcz_PersonSingular', { fallback: 'person' })), h("span", { key: 'c812f1b465255ec2014e91faf67c5944414459d3', class: "p-0 m-0" }, formatCount(this.service?.nights), " ", this.service.nights > 1 ? t('Lcz_Nights', { fallback: 'nights' }) : t('Lcz_Night', { fallback: 'night' }))), h("b", { key: 'd9ddea0283dceca379e9b6be823e0f4e0555f528' }, formatNumber(this.service.total_price, { minimumFractionDigits: 2, maximumFractionDigits: 2 }))), h("div", { key: 'ff5ec89b07264dda44ffde20caedd824a739527e' }, h("ir-label", { key: 'a08a7e406b66e6fc9de2dc35c61d4ffe185301fe', containerStyle: { margin: '0', padding: '0' }, content: this.service?.price_mode, labelText: t('Lcz_PriceMode', { fallback: 'Price mode:' }) }), h("ir-label", { key: '41142ccce73fb3e24de6871ad796204f50f6ea55', containerStyle: { margin: '0', padding: '0' }, class: "m-0 p-0", content: this.service?.price_per_unit?.toString(), labelText: t('Lcz_PricePerUnit', { fallback: 'Price per unit:' }) }))));
    }
    static get is() { return "ir-ota-service"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-ota-service.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-ota-service.css"]
        };
    }
    static get properties() {
        return {
            "service": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "OtaService",
                    "resolved": "OtaService",
                    "references": {
                        "OtaService": {
                            "location": "import",
                            "path": "@/models/booking.dto",
                            "id": "src/models/booking.dto.ts::OtaService",
                            "referenceLocation": "OtaService"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false
            }
        };
    }
}
