import { h } from "@stencil/core";
import { t } from "../../../../services/locale/t";
import { formatCount, formatNumber } from "../../../../utils/number";
export class IrOtaService {
    service;
    render() {
        return (h("div", { key: 'd06b8032d3365c2bd7d01b20e18f612fe5c750ca', class: "p-1" }, h("div", { key: 'ef5071d552f590059338bffa29553bb269a05030', class: "m-0 p-0 d-flex align-items-center justify-content-between" }, h("p", { key: '9c64d0e7092020d9ac1683b5e290cf10861b97cd', class: "m-0 d-flex align-items-center", style: { gap: '0.5rem' } }, h("b", { key: '4251809c7bb0e3f954c59e51eb645211acce5b33' }, this.service.name), h("span", { key: 'd985576e1bb1f426538dc9e0c6fff60f336598b7', class: "p-0 m-0" }, formatCount(this.service?.persons), " ", this.service.persons > 1 ? t('Lcz_PersonPlural', { fallback: 'persons' }) : t('Lcz_PersonSingular', { fallback: 'person' })), h("span", { key: 'f5d86c91a2e070592ab169eca6a90e7366753315', class: "p-0 m-0" }, formatCount(this.service?.nights), " ", this.service.nights > 1 ? t('Lcz_Nights', { fallback: 'nights' }) : t('Lcz_Night', { fallback: 'night' }))), h("b", { key: 'aeeee6a6e478f6aac56d7b80ec0ffec6e90abb0d' }, formatNumber(this.service.total_price, { minimumFractionDigits: 2, maximumFractionDigits: 2 }))), h("div", { key: '363211acabe7110f559dcc0c5f8285591a2bdf0d' }, h("ir-label", { key: 'c0789c43deb48bb03efd9bb50055d37756d95a25', containerStyle: { margin: '0', padding: '0' }, content: this.service?.price_mode, labelText: t('Lcz_PriceMode', { fallback: 'Price mode:' }) }), h("ir-label", { key: '1e539b4c94a4933b2bd37f7f5cdd69510a22917c', containerStyle: { margin: '0', padding: '0' }, class: "m-0 p-0", content: this.service?.price_per_unit?.toString(), labelText: t('Lcz_PricePerUnit', { fallback: 'Price per unit:' }) }))));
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
