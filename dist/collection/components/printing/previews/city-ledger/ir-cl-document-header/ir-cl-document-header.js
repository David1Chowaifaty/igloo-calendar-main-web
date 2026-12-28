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
        return (h(Host, { key: 'cb7ed321ff9eb63e64e5e9d8a1c50158ca024ba2' }, h("header", { key: '786d75ce55c10741e6c1daba442c2b552a28c6d5', class: "invoice__header" }, h("h3", { key: '946fe50b607623eea530bb2d715efa3730887147', class: "invoice__title" }, this.documentTitle), h("section", { key: '94e597645ec85291b7e793c45712f337673198b1', class: "invoice__layout" }, h("div", { key: '1f8085a56421caab625e8834559332b23a7a3463', class: "invoice__column invoice__column--details" }, h("div", { key: '00326a6f1346967c921283cbb0f9226cd92d81a9', class: "invoice__details" }, this.documentNumber && (h("div", { key: '948fc4a100dfadde0b175950ded69f93a0e1fc66', class: "invoice__meta-row" }, h("span", { key: '1b574123dba97735cf8d097b69627d8235fdcdae', class: "invoice__meta-label" }, t('Lcz_DocumentNumberLabel', { fallback: 'Document #' })), h("span", { key: '42127b9dfacd37b88d86152f6674c52645134acb', class: "invoice__meta-value" }, this.documentNumber))), h("div", { key: 'dc740a1b6b3e6548ce7abef292ebd24603e70e54', class: "invoice__meta-row" }, h("span", { key: 'a810001a94822ba4e3900df92463f23566725958', class: "invoice__meta-label" }, t('Lcz_DateLabel', { fallback: 'Date' })), h("span", { key: '8305f4255f204a9617da2cee7ff2d56e471932f8', class: "invoice__meta-value" }, formatDate(moment(), DATE_DISPLAY)))), this.agentName && (h("section", { key: '0e7a1d58b2b845d3bcac251233f53c0d502daaea', class: "bill-to-section", "aria-label": t('Lcz_BillTo', { fallback: 'Bill to' }) }, h("h4", { key: 'cee28aebe959a151138a27e66cc119bab927da02', class: "section-heading" }, t('Lcz_BillTo', { fallback: 'Bill To' })), h("div", { key: '4dcd98b737e5897baeb791ca474aa94a596725e3', class: "bill-to" }, h("p", { key: '548697c1cf8d9d09fd419253a9f9e41677f68896', class: "bill-to__name" }, this.agentName))))), h("div", { key: '37e90d732d4fe8b39f17dad6eae599afdade580b', class: "invoice__column invoice__column--property" }, h("div", { key: '01bdd01c23398c141bc5a1fedbec70e8bd27a444', class: "property-overview", "aria-label": t('Lcz_PropertyOverviewAria', { fallback: 'Property overview' }) }, logo && h("img", { key: 'c78ef34ced2021177b4e205e6d6c635c4027371a', src: logo, alt: p?.name, class: "property-logo" }), h("div", { key: 'acb750620d5b9e7498c13a112d506cf22b9247c3', class: "property-overview__text" }, h("p", { key: 'f30488b8ecbf977e75d002475bbb27c6b48721d9', class: "property-overview__name" }, p?.name), propertyLocation && h("p", { key: '44d94c46491fa0a635622832558fe716dca6bb5d', class: "property-overview__location" }, propertyLocation), p?.address && h("p", { key: '907cd8ba5fe188c4e874fc287f1476d176166166', class: "property-overview__location" }, p.address), p?.phone && h("p", { key: '7c3e2edec14270ec04e7e1571abd101e2d851d5a', class: "property-overview__location" }, p.phone), this.primaryContact?.email && h("p", { key: 'aff760d322f5537ea8283dcffb3fe5c2a33a1978', class: "property-overview__location" }, this.primaryContact.email), p?.tax_nbr && (h("p", { key: '2101cc731ae4d1b4385b800af553bce52bfe6abf', class: "property-overview__location" }, t('Lcz_TaxRegPrefix', { fallback: 'Tax Reg:' }), " ", p.tax_nbr)))))))));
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
