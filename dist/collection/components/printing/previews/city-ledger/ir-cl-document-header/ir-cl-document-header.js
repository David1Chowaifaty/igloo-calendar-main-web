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
        return (h(Host, { key: '0fb8a152ffdadd6c0a1bb5451c0357773de2ef53' }, h("header", { key: '97eda241665d3d8a4a6b2d8f59da76af746633c5', class: "invoice__header" }, h("h3", { key: '70a9fc973e44866faa48a68ac1c5f9d8bfe7b2bb', class: "invoice__title" }, this.documentTitle), h("section", { key: '18169f1bb0c49217055180abf5725dba4dc6b13f', class: "invoice__layout" }, h("div", { key: 'cd7dd897f72acffaa18e8c3161a5e6f2672384a9', class: "invoice__column invoice__column--details" }, h("div", { key: '2cfc07b1adb4d9ca2016c9cfddae8967a7c8db85', class: "invoice__details" }, this.documentNumber && (h("div", { key: '7c2f3c0dafeaa70f85d4d8134b94399c3007aa95', class: "invoice__meta-row" }, h("span", { key: 'b58017107c6a2d9a18e3baa7f248fb8293f21789', class: "invoice__meta-label" }, t('Lcz_DocumentNumberLabel', { fallback: 'Document #' })), h("span", { key: '0484f4df8a54d5151914fe725bf5ee8d7a7fd058', class: "invoice__meta-value" }, this.documentNumber))), h("div", { key: '070beb1f8a62ac278d056158626dff61149803f0', class: "invoice__meta-row" }, h("span", { key: 'f5390d08280734239b53add177a272a6b839015e', class: "invoice__meta-label" }, t('Lcz_DateLabel', { fallback: 'Date' })), h("span", { key: '5df7099991ec182f896315da1b907b462d9d686b', class: "invoice__meta-value" }, formatDate(moment(), DATE_DISPLAY)))), this.agentName && (h("section", { key: '544873de50d4e0bbcdfe759c0c89b92b592310ab', class: "bill-to-section", "aria-label": t('Lcz_BillTo', { fallback: 'Bill to' }) }, h("h4", { key: '6f48b5c538b0b20cb8c704e4e20ebe5b961c406c', class: "section-heading" }, t('Lcz_BillTo', { fallback: 'Bill To' })), h("div", { key: 'a985398d54629b427fa091fd5203577da82f3fda', class: "bill-to" }, h("p", { key: '9a2d7cadc0d07e39335132643e2f625dbaf0461f', class: "bill-to__name" }, this.agentName))))), h("div", { key: '921ff12e7cea9471a9eced2720279c265dbc8388', class: "invoice__column invoice__column--property" }, h("div", { key: 'c6be73cce538592c694c20f67dce03287d6b52aa', class: "property-overview", "aria-label": t('Lcz_PropertyOverviewAria', { fallback: 'Property overview' }) }, logo && h("img", { key: 'e45e5b768ac3eeeb66af665b9a451506509e646d', src: logo, alt: p?.name, class: "property-logo" }), h("div", { key: '6b7809a24211e15a461b8da9bb83da5606e17d78', class: "property-overview__text" }, h("p", { key: '07b7f7c4067af28fca25500dac7cf64f1ca2745d', class: "property-overview__name" }, p?.name), propertyLocation && h("p", { key: 'be54e607c17155320998d80b18e5f96a0c6b452b', class: "property-overview__location" }, propertyLocation), p?.address && h("p", { key: 'a16a1eaabc287ed92b7f8d04f4948579b077c122', class: "property-overview__location" }, p.address), p?.phone && h("p", { key: '3cd1d000a250ffc8d1ae1f9bdfa94a0f805df96b', class: "property-overview__location" }, p.phone), this.primaryContact?.email && h("p", { key: '9fd6d560d41070a16dfe674e0217ae389fb68280', class: "property-overview__location" }, this.primaryContact.email), p?.tax_nbr && (h("p", { key: 'b918969e1399e91fd327e6a7d6aa7fe2e194ec50', class: "property-overview__location" }, t('Lcz_TaxRegPrefix', { fallback: 'Tax Reg:' }), " ", p.tax_nbr)))))))));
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
