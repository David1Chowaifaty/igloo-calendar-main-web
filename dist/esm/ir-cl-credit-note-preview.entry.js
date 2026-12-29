import { r as registerInstance, c as createEvent, h, H as Host } from './index-CvsvRSZX.js';
import { C as ClFiscalDocumentService } from './cl-fiscal-document.service-DAKb7Za0.js';
import { t } from './t-ubyOkpZ0.js';
import './ApiClient-BYbsgUTm.js';
import './axios-B50ozOIF.js';
import './_commonjsHelpers-BFTU3MAI.js';
import './language-injector-CNdaG-6c.js';
import './index-BmP1VSC3.js';
import './enums-BPejnXUt.js';
import './moment-Mki5YqAR.js';
import './index-DeW5X45W.js';
import './locale.controller-CsZuZJ31.js';
import './locales.store-DmT3qA3j.js';
import './language-observer-CHgzsZkY.js';
import './utils-BiLUlVzO.js';
import './calendar-data-C3JhmtqZ.js';
import './booking.dto-Ck0tMxK6.js';
import './type-B558UoTO.js';
import './ir-date-BOThxy6T.js';
import './calendar-dates-D3hVfsrC.js';
import './index-BmD92uIv.js';
import './commonSchemas-dzGb6I0x.js';

const irClCreditNotePreviewCss = () => `:host{display:block;font-family:system-ui,     -apple-system,     sans-serif;color:#1a1a1a}.document-state{display:flex;align-items:center;justify-content:center;min-height:200px;font-size:0.875rem;color:#6b7280}.document-state--error{color:#dc2626}.document{max-width:900px;margin:0 auto;padding:2.5rem;background:#fff;box-shadow:0 1px 4px rgba(0, 0, 0, 0.08);border-radius:8px}@media print{:host{display:block;width:100%}.document{box-shadow:none;width:100%;max-width:100%;padding:0;border-radius:0}}`;

const IrClCreditNotePreview = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
        this.clPreviewReady = createEvent(this, "clPreviewReady", 7);
    }
    propertyId;
    ticket;
    baseurl;
    agentId;
    agentName;
    documentNumber;
    externalRef;
    isLoading = false;
    error = null;
    property = null;
    transactions = [];
    clPreviewReady;
    dataService = new ClFiscalDocumentService();
    hasEmitted = false;
    componentWillLoad() {
        if (!this.ticket) {
            this.error = t('Lcz_AuthTicketRequired', { fallback: 'Authentication ticket is required.' });
            return;
        }
        this.dataService.init(this.baseurl, this.ticket);
        return this.fetchData();
    }
    componentDidRender() {
        if (!this.isLoading && !this.error && !this.hasEmitted) {
            this.hasEmitted = true;
            requestAnimationFrame(() => {
                this.clPreviewReady.emit();
            });
        }
    }
    async fetchData() {
        this.isLoading = true;
        this.error = null;
        try {
            const { property, transactions } = await this.dataService.fetchData(this.propertyId, this.agentId, this.externalRef);
            this.property = property;
            this.transactions = transactions;
        }
        catch (e) {
            this.error = e?.message ?? t('Lcz_FailedToLoadCreditNoteData', { fallback: 'Failed to load credit note data.' });
        }
        finally {
            this.isLoading = false;
        }
    }
    render() {
        if (!this.ticket) {
            return (h(Host, null, h("div", { class: "document-state document-state--error" }, t('Lcz_AuthTicketRequired', { fallback: 'Authentication ticket is required.' }))));
        }
        if (this.isLoading) {
            return (h(Host, null, h("div", { class: "document-state" }, h("ir-spinner", null))));
        }
        if (this.error) {
            return (h(Host, null, h("div", { class: "document-state document-state--error" }, this.error)));
        }
        return (h(Host, null, h("div", { class: "document" }, h("ir-cl-document-header", { style: { marginBottom: '2.5rem' }, property: this.property, documentNumber: this.documentNumber, agentName: this.agentName, documentType: "creditnote" }), h("ir-cl-fiscal-document-table", { transactions: this.transactions, currencySymbol: this.property?.currency?.symbol ?? '$', invertAmounts: true }))));
    }
};
IrClCreditNotePreview.style = irClCreditNotePreviewCss();

export { IrClCreditNotePreview as ir_cl_credit_note_preview };
