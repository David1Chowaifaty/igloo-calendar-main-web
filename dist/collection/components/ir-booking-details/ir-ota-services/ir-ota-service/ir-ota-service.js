import { h } from "@stencil/core";
import { t } from "../../../../services/locale/t";
import { formatCount, formatNumber } from "../../../../utils/number";
export class IrOtaService {
    service;
    render() {
        return (h("div", { key: 'e7df4a2ef97348d00e2fc335ee5216c5143db35f', class: "p-1" }, h("div", { key: '448bf8d0df27845b5dcbf7bf3cbe2da127febc16', class: "m-0 p-0 d-flex align-items-center justify-content-between" }, h("p", { key: '8af2e40741ca23e2028ee8535023b34c24c6aa48', class: "m-0 d-flex align-items-center", style: { gap: '0.5rem' } }, h("b", { key: '7424d8f29ba4398a7756412f90b7cada434405a8' }, this.service.name), h("span", { key: '42670fe4fbb44110b9878d833f45dffeb9dfd697', class: "p-0 m-0" }, formatCount(this.service?.persons), " ", this.service.persons > 1 ? t('Lcz_PersonPlural', { fallback: 'persons' }) : t('Lcz_PersonSingular', { fallback: 'person' })), h("span", { key: '25d89c6502c6241816abdc34f20360a6729f1081', class: "p-0 m-0" }, formatCount(this.service?.nights), " ", this.service.nights > 1 ? t('Lcz_Nights', { fallback: 'nights' }) : t('Lcz_Night', { fallback: 'night' }))), h("b", { key: '92adef311601d4b36f9748add9523360261f10cd' }, formatNumber(this.service.total_price, { minimumFractionDigits: 2, maximumFractionDigits: 2 }))), h("div", { key: 'b3305f00f19414f5f27f7e732bbf6a28820891f8' }, h("ir-label", { key: '85e9bce26d7d9368b751fff068a9a835bf408eb2', containerStyle: { margin: '0', padding: '0' }, content: this.service?.price_mode, labelText: t('Lcz_PriceMode', { fallback: 'Price mode:' }) }), h("ir-label", { key: 'fa6b2117658345d5949d4d9b45dcc44067fcaf0f', containerStyle: { margin: '0', padding: '0' }, class: "m-0 p-0", content: this.service?.price_per_unit?.toString(), labelText: t('Lcz_PricePerUnit', { fallback: 'Price per unit:' }) }))));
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
