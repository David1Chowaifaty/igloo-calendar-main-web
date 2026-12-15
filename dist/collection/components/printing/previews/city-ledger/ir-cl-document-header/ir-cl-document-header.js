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
        return (h(Host, { key: 'c1b28b8e6b9e7d999ad1d02160e8413104170aed' }, h("header", { key: '38cfefb588e14056f11e4d1d7c175457f3a426aa', class: "invoice__header" }, h("h3", { key: '06092b095012772f51232b27c08289f417dbcce5', class: "invoice__title" }, this.documentTitle), h("section", { key: 'e01e7d9aab2754841bd013e4b273141c2b3023aa', class: "invoice__layout" }, h("div", { key: '538cf0ef32b37433352b6da18a0a9e4969050c22', class: "invoice__column invoice__column--details" }, h("div", { key: '399663362447b4a915f336702d5e7b78986f682c', class: "invoice__details" }, this.documentNumber && (h("div", { key: 'd43439ae89f7100d9f137a81a83675bc32400e0b', class: "invoice__meta-row" }, h("span", { key: '011da6d49153b3f4f56c5b0b16e32208418e1672', class: "invoice__meta-label" }, t('Lcz_DocumentNumberLabel', { fallback: 'Document #' })), h("span", { key: 'f5fff31c81e5993210e096e70a2a6308245ea218', class: "invoice__meta-value" }, this.documentNumber))), h("div", { key: '66174e742d964a2344ac0626d05f111e9c6e4c93', class: "invoice__meta-row" }, h("span", { key: '2d1284554aa8ecfed37233a0b9e6ee98c44979b3', class: "invoice__meta-label" }, t('Lcz_DateLabel', { fallback: 'Date' })), h("span", { key: '7d3c6e30c3b71a49ee441431921c652f454d70b8', class: "invoice__meta-value" }, formatDate(moment(), DATE_DISPLAY)))), this.agentName && (h("section", { key: '22d05cd39233a622b8467f7e724806fbc3ca8af2', class: "bill-to-section", "aria-label": t('Lcz_BillTo', { fallback: 'Bill to' }) }, h("h4", { key: '8325cba1e93da2187a015d9afc0bf0b476207c9c', class: "section-heading" }, t('Lcz_BillTo', { fallback: 'Bill To' })), h("div", { key: '7139cb50329aa30047e12bbe24a530a35822e435', class: "bill-to" }, h("p", { key: '07c7bc1b00be6eb46b81391b2605bdeb49b690ad', class: "bill-to__name" }, this.agentName))))), h("div", { key: '4434e16cc15f4ff681f981ba24380de4b25c636e', class: "invoice__column invoice__column--property" }, h("div", { key: '94b115b6d5f4fbe623678b7322cefdec8a0b0271', class: "property-overview", "aria-label": t('Lcz_PropertyOverviewAria', { fallback: 'Property overview' }) }, logo && h("img", { key: '2325f883ef4a4aa128cf8cc9c55f4b24559f87fa', src: logo, alt: p?.name, class: "property-logo" }), h("div", { key: '863990e768c26d5e382f024b0e44e356d36d4783', class: "property-overview__text" }, h("p", { key: 'b368a8c1b10386351edb251288e0f9d8be7b7bda', class: "property-overview__name" }, p?.name), propertyLocation && h("p", { key: '26d5ebad3d2f62d79d6d899553c21f8ec196aff6', class: "property-overview__location" }, propertyLocation), p?.address && h("p", { key: 'c6d991980b64900eb42ea1f6fc16a3341962c461', class: "property-overview__location" }, p.address), p?.phone && h("p", { key: 'd40c296aade122f4d257dd0c2e567ea72e82f0f9', class: "property-overview__location" }, p.phone), this.primaryContact?.email && h("p", { key: '269899061b9fe33fa49fd502885744f5b0079495', class: "property-overview__location" }, this.primaryContact.email), p?.tax_nbr && (h("p", { key: '2921263fd3941b320b0488a8115a7ead62735004', class: "property-overview__location" }, t('Lcz_TaxRegPrefix', { fallback: 'Tax Reg:' }), " ", p.tax_nbr)))))))));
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
