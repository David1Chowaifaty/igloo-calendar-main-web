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
        return (h(Host, { key: '6437e4aebda1b8fc8572ff05d6b64dd448adfda2' }, h("header", { key: 'def31dc21b4d53a3361433327d60fbf4c0df53a0', class: "invoice__header" }, h("h3", { key: '9d80c5fd59be97ddca23aef1b24c2edd5f23f4eb', class: "invoice__title" }, this.documentTitle), h("section", { key: 'e5c3daaa0905f689d4d0db187bb4e4623dc4e009', class: "invoice__layout" }, h("div", { key: '5cc3ebe4c37d88cd89a1f69986eb1ce9edad7f27', class: "invoice__column invoice__column--details" }, h("div", { key: '2e4ca2102bc9a652fbb34af6245577181b0087f8', class: "invoice__details" }, this.documentNumber && (h("div", { key: '97cf127c51e673f186f2fb7df0b48aa031fdc191', class: "invoice__meta-row" }, h("span", { key: 'd6a1add1577aa9c84d6e89479a0a4d13cb39ecb3', class: "invoice__meta-label" }, t('Lcz_DocumentNumberLabel', { fallback: 'Document #' })), h("span", { key: '990038142dc5a5cb97215c72109dfe3239b084fe', class: "invoice__meta-value" }, this.documentNumber))), h("div", { key: '7a98a2b68be5e3ebaac69bbda214cd2fa7f09d92', class: "invoice__meta-row" }, h("span", { key: '17615fb0d311135e7ca4dbf138796bc73a598434', class: "invoice__meta-label" }, t('Lcz_DateLabel', { fallback: 'Date' })), h("span", { key: '098265299bf5352982b506160323d0498336973f', class: "invoice__meta-value" }, formatDate(moment(), DATE_DISPLAY)))), this.agentName && (h("section", { key: '22333f15d11999c648f91bde61edc336454c2d19', class: "bill-to-section", "aria-label": t('Lcz_BillTo', { fallback: 'Bill to' }) }, h("h4", { key: '66d40c469ccb8c79a65e4b62e2321db10d6b14d0', class: "section-heading" }, t('Lcz_BillTo', { fallback: 'Bill To' })), h("div", { key: '638941f8578c1d0ff647f629c913b86b8f49a8a3', class: "bill-to" }, h("p", { key: '56b936648a92d63ba7d4825d86b91b5bd960d25c', class: "bill-to__name" }, this.agentName))))), h("div", { key: '9352d2cae94b2cd84a065dcffa33fd2a996d7eb9', class: "invoice__column invoice__column--property" }, h("div", { key: 'da8e5e37e50c94945d07bb5a05f535ee00247c2c', class: "property-overview", "aria-label": t('Lcz_PropertyOverviewAria', { fallback: 'Property overview' }) }, logo && h("img", { key: 'e13485093e5831b85e4f4ba3e9dd97f02d1227ea', src: logo, alt: p?.name, class: "property-logo" }), h("div", { key: '763c7cbef0c76c959e40cbac0bd355d8da8db576', class: "property-overview__text" }, h("p", { key: '38140f6e438c52700371e01d4594cab977769e6e', class: "property-overview__name" }, p?.name), propertyLocation && h("p", { key: '58479fe974f554e2dfa0a1e00eca0fabe7e2ef09', class: "property-overview__location" }, propertyLocation), p?.address && h("p", { key: 'cd192df39bc7e77c6584e5f6f9c733cc7f6765ba', class: "property-overview__location" }, p.address), p?.phone && h("p", { key: 'c3f269b2d7326a1a0e414f633e02a036a0281f4b', class: "property-overview__location" }, p.phone), this.primaryContact?.email && h("p", { key: '2bfaa15d01835b7d027bb5aaf4058f7127dc4fe5', class: "property-overview__location" }, this.primaryContact.email), p?.tax_nbr && (h("p", { key: '0f76df63053bbed2aa9d01b8c8af51467308a7b7', class: "property-overview__location" }, t('Lcz_TaxRegPrefix', { fallback: 'Tax Reg:' }), " ", p.tax_nbr)))))))));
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
