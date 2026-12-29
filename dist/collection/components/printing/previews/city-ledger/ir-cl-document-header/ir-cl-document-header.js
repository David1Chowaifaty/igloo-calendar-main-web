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
        return (h(Host, { key: '5851eedd19023be3f98c7e67f55eaa40a31b19f4' }, h("header", { key: '880b2da0bc4d4446f5978bb6ecc30157626dc56d', class: "invoice__header" }, h("h3", { key: '3822cc436e89a8afd42654b9e147690b6157edec', class: "invoice__title" }, this.documentTitle), h("section", { key: '1442bdc2f35e43182f16616aa04ec0edbe0bc290', class: "invoice__layout" }, h("div", { key: 'e74a60c0c7ab286f9fc4f97033a95ab861b5d339', class: "invoice__column invoice__column--details" }, h("div", { key: '120461d4a1693f19f291b3423604fd8d05af0c14', class: "invoice__details" }, this.documentNumber && (h("div", { key: '53c40484803fbcb2ab158c78cc6e0132021bcea7', class: "invoice__meta-row" }, h("span", { key: 'e70bbcd0e19cd0b45130b37a68cdd92cb5f02e4e', class: "invoice__meta-label" }, t('Lcz_DocumentNumberLabel', { fallback: 'Document #' })), h("span", { key: '529b2ea86c131cdbd4f2fdb2b369486b1258151e', class: "invoice__meta-value" }, this.documentNumber))), h("div", { key: '12f9740350def32e5ef5d711a4bf3f58ea246a4e', class: "invoice__meta-row" }, h("span", { key: '4830468f39136e7f109c65ebbb83b4d92c0254c2', class: "invoice__meta-label" }, t('Lcz_DateLabel', { fallback: 'Date' })), h("span", { key: '9af05aac8e4607e63504703de3e9ee0347395ec7', class: "invoice__meta-value" }, formatDate(moment(), DATE_DISPLAY)))), this.agentName && (h("section", { key: 'e8d8cfca0f1dbca02d6355138f5dfb3e32e5e14e', class: "bill-to-section", "aria-label": t('Lcz_BillTo', { fallback: 'Bill to' }) }, h("h4", { key: '3a1638563ad69177c9e586d98975b403bafacff2', class: "section-heading" }, t('Lcz_BillTo', { fallback: 'Bill To' })), h("div", { key: '4891fe1fe0bcc3d730a42bd6ea75fd00a3ac1de1', class: "bill-to" }, h("p", { key: '2a43bd0c094e2c209c020bd034fd594b54e2af19', class: "bill-to__name" }, this.agentName))))), h("div", { key: '9fdadcd2d45bbcd7a1ceb4295a4a9c2e1fb4c3bb', class: "invoice__column invoice__column--property" }, h("div", { key: '221f14386dacf0449e1afef41bbc64b34c183911', class: "property-overview", "aria-label": t('Lcz_PropertyOverviewAria', { fallback: 'Property overview' }) }, logo && h("img", { key: '5839096073d7e5f334ececb6957db6033b21476b', src: logo, alt: p?.name, class: "property-logo" }), h("div", { key: '8d4f6430f27d50a0184f27364bc3c27ae92b0031', class: "property-overview__text" }, h("p", { key: 'de25f1a53f043bed56970a136c5ad26a12404c1d', class: "property-overview__name" }, p?.name), propertyLocation && h("p", { key: '2d8baaa63905d7f9a530d54011c2da8a90f9b469', class: "property-overview__location" }, propertyLocation), p?.address && h("p", { key: 'd641234f76024c0ad2fbb77b50f50b5bee6e5db9', class: "property-overview__location" }, p.address), p?.phone && h("p", { key: '40b62d19c067e5e1b60bc34f2abfae0a54901dff', class: "property-overview__location" }, p.phone), this.primaryContact?.email && h("p", { key: 'cb118ec5d0d38a4133c657e94cf2c003c9009434', class: "property-overview__location" }, this.primaryContact.email), p?.tax_nbr && (h("p", { key: '1c94f00539299cad5586cd624f446ea6fb3cafb3', class: "property-overview__location" }, t('Lcz_TaxRegPrefix', { fallback: 'Tax Reg:' }), " ", p.tax_nbr)))))))));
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
