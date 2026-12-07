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
        return (h(Host, { key: '20a66ed1d58e50bd421f0a53763d7b53431764be' }, h("header", { key: '6878d1d720e0970343d20b2c0a493d759e5843e1', class: "invoice__header" }, h("h3", { key: 'f8f487c9ffb6930455735250bb62fdf5907893cb', class: "invoice__title" }, this.documentTitle), h("section", { key: '6d6cadda87fca22688b76327adb1fdc93763f200', class: "invoice__layout" }, h("div", { key: '0cde16767a2ced527f88c49a4124f1ba5ccb77bb', class: "invoice__column invoice__column--details" }, h("div", { key: '0c602994d17c95910ed8f3497a518d863eb68cc6', class: "invoice__details" }, this.documentNumber && (h("div", { key: 'c167d71c41e1c666878909045ec2e2a28924830a', class: "invoice__meta-row" }, h("span", { key: '7752a8100d615ba587b7e52d3512bdb6077e49d3', class: "invoice__meta-label" }, t('Lcz_DocumentNumberLabel', { fallback: 'Document #' })), h("span", { key: 'd783795917a700dc1dec913fb26ba3bbda1d8d05', class: "invoice__meta-value" }, this.documentNumber))), h("div", { key: 'c49ea3c63591c8025920c3a17b29a0fde5d33266', class: "invoice__meta-row" }, h("span", { key: '1aee8a7f41a4e64161ce7e1f64d472ed7d773ae1', class: "invoice__meta-label" }, t('Lcz_DateLabel', { fallback: 'Date' })), h("span", { key: '6d53520abc8e2ba6eb8e36b462e4cb21686d9dca', class: "invoice__meta-value" }, formatDate(moment(), DATE_DISPLAY)))), this.agentName && (h("section", { key: '489c289fbac920f22a6ad76642e895ec2a481cd9', class: "bill-to-section", "aria-label": t('Lcz_BillTo', { fallback: 'Bill to' }) }, h("h4", { key: 'a40b85e3c16d5e58440e581bd1eb2a2eb7fc37fc', class: "section-heading" }, t('Lcz_BillTo', { fallback: 'Bill To' })), h("div", { key: 'cf80e1449a46635bbc61018228d3f3b680a4eb7e', class: "bill-to" }, h("p", { key: 'f95a0aee7c0f8ebbf753f1c162559b16f5b1cdd6', class: "bill-to__name" }, this.agentName))))), h("div", { key: '62aeb8492972a8d9bcb9bfe04615649916599c27', class: "invoice__column invoice__column--property" }, h("div", { key: 'bab16b85c5a288f07e7befe4cfe68a0c2a3d1d9a', class: "property-overview", "aria-label": t('Lcz_PropertyOverviewAria', { fallback: 'Property overview' }) }, logo && h("img", { key: 'f9dd96fbaf2713584ad4853c6a00001ec8b62324', src: logo, alt: p?.name, class: "property-logo" }), h("div", { key: '5c7557de7904c8c7e9b16049112d8777417b9720', class: "property-overview__text" }, h("p", { key: '7bfd9d225bd55be98af6687f6b43040edb94c35b', class: "property-overview__name" }, p?.name), propertyLocation && h("p", { key: '3b532f7e5f3fd1d9f0617cbc0486446835587ae1', class: "property-overview__location" }, propertyLocation), p?.address && h("p", { key: '28f5abdf6bf3a71ca8b8461b5cd02111391fa1d5', class: "property-overview__location" }, p.address), p?.phone && h("p", { key: '005a2779855f9aabd1092415b41fa36c1c416f27', class: "property-overview__location" }, p.phone), this.primaryContact?.email && h("p", { key: 'fb1e859fccb0102d731288eb14001894e56de096', class: "property-overview__location" }, this.primaryContact.email), p?.tax_nbr && (h("p", { key: '994fa675fa9507825fa3757ead2ebe7ba94073ae', class: "property-overview__location" }, t('Lcz_TaxRegPrefix', { fallback: 'Tax Reg:' }), " ", p.tax_nbr)))))))));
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
