import { Host, h } from "@stencil/core";
import moment from "moment";
import { t } from "../../../../../services/locale/t";
import { formatDate } from "../../../../../utils/date/index";
const DATE_DISPLAY = 'MMM DD, YYYY';
export class IrClDocumentHeader {
    documentType = 'invoice';
    /** Property whose branding and details appear on the right side. */
    property;
    /** Optional document reference number shown in the meta block. */
    documentNumber;
    /** Name of the agent/company to bill to. */
    agentName;
    get primaryContact() {
        return this.property?.contacts?.find(c => c.type === 'marketing') ?? this.property?.contacts?.[0];
    }
    get documentTitle() {
        switch (this.documentType) {
            case 'invoice':
                return t('Lcz_DocumentTypeInvoice', { fallback: 'Invoice' });
            case 'receipt':
                return t('Lcz_DocumentTypeReceipt', { fallback: 'Receipt' });
            case 'creditnote':
                return t('Lcz_DocumentTypeCreditNote', { fallback: 'Credit Note' });
            case 'debitnote':
                return t('Lcz_DocumentTypeDebitNote', { fallback: 'Debit Note' });
            case 'statement':
                return t('Lcz_DocumentTypeStatement', { fallback: 'account statement' });
            default:
                return '';
        }
    }
    render() {
        const p = this.property;
        const logo = p?.space_theme?.logo;
        const propertyLocation = [p?.city?.['name'] ?? null, p?.country?.name ?? null].filter(f => f !== null).join(', ');
        return (h(Host, { key: '9c6b3b52cd85d0f0258abfdd946ff85a7ff85eaf' }, h("header", { key: 'ac635e3f0d527a3f1a57b6a4325777f3010780e8', class: "invoice__header" }, h("h3", { key: '50616d5bb8308e6ec9698b2228e679c1719c95bb', class: "invoice__title" }, this.documentTitle), h("section", { key: 'e11fc9dfb118c6215806ea38e0338f2bd6687351', class: "invoice__layout" }, h("div", { key: '4c4c9bc274491443a9bf199e031768c9833cf576', class: "invoice__column invoice__column--details" }, h("div", { key: '81c56125adec05d50aeac35c1d71249b1804ed53', class: "invoice__details" }, this.documentNumber && (h("div", { key: '1834b583896ff177903463daf387b330a376ad6a', class: "invoice__meta-row" }, h("span", { key: 'f0c20cac490b378b1b1120bb2bd6ba29d3640466', class: "invoice__meta-label" }, t('Lcz_DocumentNumberLabel', { fallback: 'Document #' })), h("span", { key: 'a37586de9fe89c6ec6950b9923b6bf491ea157a2', class: "invoice__meta-value" }, this.documentNumber))), h("div", { key: '5cfe6123b20902a5979c0d6d0b96e1bcf32a8ce6', class: "invoice__meta-row" }, h("span", { key: '054f77a48cb5bba746b0c32060f4826b0e7051f4', class: "invoice__meta-label" }, t('Lcz_DateLabel', { fallback: 'Date' })), h("span", { key: 'fc7508478e3d7c752fec75fbed1e79523b6c24b8', class: "invoice__meta-value" }, formatDate(moment(), DATE_DISPLAY)))), this.agentName && (h("section", { key: '03d4738179717bf5d366e369218f8f09c9ff773a', class: "bill-to-section", "aria-label": t('Lcz_BillTo', { fallback: 'Bill to' }) }, h("h4", { key: '123da91d2bb67c4609b510cf033659f3a3c5b1ca', class: "section-heading" }, t('Lcz_BillTo', { fallback: 'Bill To' })), h("div", { key: '8df31d5b6a45e1b844c08355fbc955569203746b', class: "bill-to" }, h("p", { key: 'baed5a3c1c64d41bc948d7e2ac61656cf61eb681', class: "bill-to__name" }, this.agentName))))), h("div", { key: '21a2bc437e3bd047f4cf6dc7d744de12bd22aa53', class: "invoice__column invoice__column--property" }, h("div", { key: '48eda5690f59f6c1f19e3122b9179f7850695762', class: "property-overview", "aria-label": t('Lcz_PropertyOverviewAria', { fallback: 'Property overview' }) }, logo && h("img", { key: 'accc04b3aeec7cc46da752fa2ca1f2d1252d8a03', src: logo, alt: p?.name, class: "property-logo" }), h("div", { key: 'c07904cbad80acaad38561d2f9d6bbddad1285a4', class: "property-overview__text" }, h("p", { key: '031d071c1640f9312353842f22801ea7d47d926b', class: "property-overview__name" }, p?.name), propertyLocation && h("p", { key: '0ca94771b2e9c92ba353c6f5bdfb8d937941423a', class: "property-overview__location" }, propertyLocation), p?.address && h("p", { key: '48deae9fecd5886162a7f32da3e65650f1a1846c', class: "property-overview__location" }, p.address), p?.phone && h("p", { key: 'c05e7868d532027f65e1c10a0a7551daaf26fef7', class: "property-overview__location" }, p.phone), this.primaryContact?.email && h("p", { key: '5abcefe9558dd44a679ae9c8dde0eafe555bf27f', class: "property-overview__location" }, this.primaryContact.email), p?.tax_nbr && (h("p", { key: '7c290d0afe663516a5d60ffdc4c729f73039b655', class: "property-overview__location" }, t('Lcz_TaxRegPrefix', { fallback: 'Tax Reg:' }), " ", p.tax_nbr)))))))));
    }
    static get is() { return "ir-cl-document-header"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-cl-document-header.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-cl-document-header.css"]
        };
    }
    static get properties() {
        return {
            "documentType": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "'invoice' | 'receipt' | 'creditnote' | 'debitnote' | 'statement'",
                    "resolved": "\"creditnote\" | \"debitnote\" | \"invoice\" | \"receipt\" | \"statement\"",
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
                "attribute": "document-type",
                "defaultValue": "'invoice'"
            },
            "property": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "IProperty",
                    "resolved": "IProperty",
                    "references": {
                        "IProperty": {
                            "location": "import",
                            "path": "@/models/property",
                            "id": "src/models/property.ts::IProperty",
                            "referenceLocation": "IProperty"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Property whose branding and details appear on the right side."
                },
                "getter": false,
                "setter": false
            },
            "documentNumber": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Optional document reference number shown in the meta block."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "document-number"
            },
            "agentName": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Name of the agent/company to bill to."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "agent-name"
            }
        };
    }
}
