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
        return (h(Host, { key: '083fd2089c06daf611d2c850c580afc809f3d2fb' }, h("header", { key: '21fc15614280fcbeccbfe17d0d8839d72ccddf25', class: "invoice__header" }, h("h3", { key: '853f1288c63d1616d1895bb5d7d67d590a2eeffd', class: "invoice__title" }, this.documentTitle), h("section", { key: '52c4bbe7737fe4ee51f28eecc13effccead8ca0e', class: "invoice__layout" }, h("div", { key: '1c1a06d5e7c40d23239bc9d301484cbc737a55b7', class: "invoice__column invoice__column--details" }, h("div", { key: 'bed4d257481b5e4fbc5156df5f31133c33ef5923', class: "invoice__details" }, this.documentNumber && (h("div", { key: 'dd40f58d3790e1e0472b4f29b0b7d6a19a6239e6', class: "invoice__meta-row" }, h("span", { key: '4bc80ca2bdae2fee669b0c49d603019a6b0e918f', class: "invoice__meta-label" }, t('Lcz_DocumentNumberLabel', { fallback: 'Document #' })), h("span", { key: '768d9e99c0ec14c54bfba4e3bb43ee9c8e089309', class: "invoice__meta-value" }, this.documentNumber))), h("div", { key: '06799c4bcc168cf90efdc9abe788e9e80c27a717', class: "invoice__meta-row" }, h("span", { key: '1a05a68497f7ace12045f31379b2679d8cf4ec64', class: "invoice__meta-label" }, t('Lcz_DateLabel', { fallback: 'Date' })), h("span", { key: 'e7685e576df0ce91a1a97e95da23f78ce85efd1f', class: "invoice__meta-value" }, formatDate(moment(), DATE_DISPLAY)))), this.agentName && (h("section", { key: 'd2d17c88d61997980f498b4929636c9d4d2cb5a0', class: "bill-to-section", "aria-label": t('Lcz_BillTo', { fallback: 'Bill to' }) }, h("h4", { key: 'b16bbec14b920126c3d590b572dd47b8c94cdf04', class: "section-heading" }, t('Lcz_BillTo', { fallback: 'Bill To' })), h("div", { key: '495a20591e15aee47c8df3d4aa021922079da34d', class: "bill-to" }, h("p", { key: '75e6eb0d8f09f3342baa6fd4b8c7293ae869999c', class: "bill-to__name" }, this.agentName))))), h("div", { key: 'a6cad759ff51131be6c4cc7a60fd3f3fb36682c5', class: "invoice__column invoice__column--property" }, h("div", { key: '35168045924cbea932bde24a85d63fdc02aa1a3e', class: "property-overview", "aria-label": t('Lcz_PropertyOverviewAria', { fallback: 'Property overview' }) }, logo && h("img", { key: 'd2e06887233f3df1f063df658f1aa47f16890bcf', src: logo, alt: p?.name, class: "property-logo" }), h("div", { key: '6f23e61671b7c9fbcbacb8139dc27c52279250e8', class: "property-overview__text" }, h("p", { key: '28683bc8434885943beef53dfca911d1b3c3ac6a', class: "property-overview__name" }, p?.name), propertyLocation && h("p", { key: 'a8367c18953f4532bc3e95d23d4903d348f8d526', class: "property-overview__location" }, propertyLocation), p?.address && h("p", { key: '2c7ea634221409eb38f1d3f77a10c78f37e70744', class: "property-overview__location" }, p.address), p?.phone && h("p", { key: 'db901c9e3537085eb3b69020499b5175746ab85d', class: "property-overview__location" }, p.phone), this.primaryContact?.email && h("p", { key: 'c6fc17e764dd66d77a4f7fc9df2490b2e998eae4', class: "property-overview__location" }, this.primaryContact.email), p?.tax_nbr && (h("p", { key: '46e3e0144ee9ce6120d5d075ed4603fa0ec91dcc', class: "property-overview__location" }, t('Lcz_TaxRegPrefix', { fallback: 'Tax Reg:' }), " ", p.tax_nbr)))))))));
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
