import { r as registerInstance, h, H as Host, c as createEvent } from './index-DKZeCK8T.js';
import { g as getVisibleInventory } from './booking.service-BCr699nz.js';
import { h as hooks } from './moment-Mki5YqAR.js';
import { c as calendar_data } from './calendar-data-D4DbXAhg.js';
import './booking.dto-Ck0tMxK6.js';
import { f as formatDate } from './ir-date-BqdFh9QL.js';
import { t } from './t-kZ3CEDjP.js';
import { f as formatAmount, a as formatBookingNumber } from './number-CexvpHUP.js';
import { i as invoiceIdRequiredFieldSchema } from './ir-city-ledger-transaction-form.schema-BRH_0Ovx.js';
import { A as ApiClient } from './ApiClient-BYbsgUTm.js';
import { L as LocaleController, S as SCREEN_TABLES } from './locale.controller-oLlE9o6Q.js';
import { v as v4 } from './v4-CK3_k8jD.js';
import './axios-B50ozOIF.js';
import './_commonjsHelpers-BFTU3MAI.js';
import './IBooking-CTtD1rpE.js';
import './index-DeW5X45W.js';
import './utils-DcaWk9Kx.js';
import './calendar-dates-D3hVfsrC.js';
import './booking-xSksqAEz.js';
import './locale-scope-Jre4lb6k.js';
import './functions-wIYeaGIq.js';
import './commonSchemas-CPImcE2L.js';
import './type-B558UoTO.js';
import './language-observer-CHgzsZkY.js';
import './enums-BPejnXUt.js';
import './language-injector-CNdaG-6c.js';

const iglRoomTypeCss = () => `.sc-igl-room-type-h{display:block;animation:igl-room-type-in var(--wa-transition-normal, 180ms) ease-out both}@keyframes igl-room-type-in{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}@media (prefers-reduced-motion: reduce){.sc-igl-room-type-h{animation:none}}.margin-bottom-8.sc-igl-room-type{margin-bottom:8px !important}.roomtype__name.sc-igl-room-type{margin:0;padding:0;font-family:var(--wa-font-family-heading);font-weight:var(--wa-font-weight-heading);line-height:var(--wa-line-height-condensed);text-wrap:balance;margin-bottom:0.5rem;color:var(--wa-color-text-normal)}`;

const IglRoomType = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    roomType;
    bookingType = 'PLUS_BOOKING';
    ratePricingMode = [];
    roomTypeId = null;
    currency;
    isBookDisabled;
    unavailableRatePlanIds = new Set();
    validBookingTypes = ['PLUS_BOOKING', 'ADD_ROOM', 'EDIT_BOOKING', 'SPLIT_BOOKING'];
    render() {
        const isValidBookingType = this.validBookingTypes.includes(this.bookingType);
        return (h(Host, { key: '245e06c451729a2aed8c0ebbd0e60343afcd2d32' }, isValidBookingType && this.roomType.rateplans?.length > 0 && h("h5", { key: '3f43d28ad01cfa54b52b93dbe9adfb6cc22bc183', class: "roomtype__name" }, this.roomType.name), this.roomType.rateplans?.map(ratePlan => {
            if (!!ratePlan.variations) {
                let shouldBeDisabled = this.roomTypeId === this.roomType.id;
                const visibleInventory = getVisibleInventory(this.roomType.id, ratePlan.id);
                return (h("igl-rate-plan", { unavailableRatePlanIds: this.unavailableRatePlanIds, isBookDisabled: this.isBookDisabled, visibleInventory: visibleInventory, key: `rate-plan-${ratePlan.id}`, ratePricingMode: this.ratePricingMode, class: isValidBookingType ? '' : '', currency: this.currency, ratePlan: ratePlan, roomTypeId: this.roomType.id, bookingType: this.bookingType, shouldBeDisabled: shouldBeDisabled }));
            }
            return null;
        })));
    }
};
IglRoomType.style = iglRoomTypeCss();

const irClInvoiceSelectCss = () => `.sc-ir-cl-invoice-select-h{display:flex;flex-direction:column;gap:0.75rem;border-radius:0.625rem}.field.sc-ir-cl-invoice-select{display:grid;gap:0.35rem}.field--full-width.sc-ir-cl-invoice-select,.field--full-width.sc-ir-cl-invoice-select wa-radio-group.sc-ir-cl-invoice-select{width:100%}.field--full-width.sc-ir-cl-invoice-select wa-radio-group.sc-ir-cl-invoice-select wa-radio.sc-ir-cl-invoice-select{flex:1}.entry-type.--credit.sc-ir-cl-invoice-select:state(checked){background-color:var(--wa-color-success-fill-quiet);color:var(--wa-color-success-on-quiet);border-color:var(--wa-color-success-border-loud)}.entry-type.--debit.sc-ir-cl-invoice-select:state(checked){background-color:var(--wa-color-danger-fill-quiet);color:var(--wa-color-danger-on-quiet);border-color:var(--wa-color-danger-border-loud)}@keyframes slide-in{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:translateY(0)}}.invoice-option.sc-ir-cl-invoice-select{display:flex;align-items:baseline;justify-content:space-between;gap:0.5rem;width:100%}.invoice-option__left.sc-ir-cl-invoice-select{display:flex;align-items:baseline;gap:1rem}.invoice-option__number.sc-ir-cl-invoice-select{font-weight:500}.invoice-option__date.sc-ir-cl-invoice-select{color:var(--wa-color-neutral-text-quiet)}.invoice-option__amount.sc-ir-cl-invoice-select{font-weight:500}.invoice-option__ref.sc-ir-cl-invoice-select{color:var(--wa-color-neutral-text-quiet);font-style:italic}`;

const IrClInvoiceSelect = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
        this.invoiceChange = createEvent(this, "invoiceChange");
    }
    value = '';
    fiscalDocuments = [];
    label;
    hint = '';
    invoiceChange;
    render() {
        return (h("ir-validator", { key: '45e0928664765b0b2c7dd9b6096b2bf86711937c', schema: invoiceIdRequiredFieldSchema, value: this.value, valueEvent: "change" }, h("wa-select", { key: '3eaa564ad629f430e7c70d6e9cbcb73db06260d7', label: this.label || t('Lcz_DocumentTypeInvoice', { fallback: 'Invoice' }), size: "s", required: true, hint: this.hint || undefined, placeholder: t('Lcz_SelectInvoicePlaceholder', { fallback: 'Select invoice' }), value: this.value, onchange: event => {
                this.invoiceChange.emit(event.target.value || '');
            } }, this.fiscalDocuments.map(doc => {
            const date = doc.ISSUE_DATE_DISPLAY ?? (doc.ISSUE_DATE ? formatDate(doc.ISSUE_DATE, 'MMM D, YYYY') : '');
            const amount = doc.TOTAL_AMOUNT != null ? formatAmount(calendar_data.property?.currency?.symbol, doc.TOTAL_AMOUNT) : '';
            const docNumber = doc.DOC_NUMBER ?? '';
            return (h("wa-option", { key: doc.FD_ID, value: String(doc.FD_ID), label: docNumber }, h("div", { class: "invoice-option" }, h("div", { class: "invoice-option__left" }, h("span", { class: "invoice-option__number" }, formatBookingNumber(docNumber)), date && h("span", { class: "invoice-option__date" }, date), doc.EXTERNAL_REF && (h("span", { class: "invoice-option__ref" }, t('Lcz_Ref', { fallback: 'Ref:' }), " ", doc.EXTERNAL_REF))), amount && h("span", { class: "invoice-option__amount" }, amount))));
        }))));
    }
};
IrClInvoiceSelect.style = irClInvoiceSelectCss();

const irInvoiceCss = () => ``;

const IrInvoice = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
        this.invoiceOpen = createEvent(this, "invoiceOpen");
        this.invoiceClose = createEvent(this, "invoiceClose");
    }
    /**
     * Whether the invoice drawer is open.
     *
     * This prop is mutable and reflected to the host element,
     * allowing parent components to control visibility via markup
     * or via the public `openDrawer()` / `closeDrawer()` methods.
     */
    open;
    /**
     * The booking object for which the invoice is being generated.
     * Should contain room, guest, and pricing information.
     */
    booking;
    /**
     * Specifies what the invoice is for.
     * - `"room"`: invoice for a specific room
     * - `"booking"`: invoice for the entire booking
     */
    for = 'booking';
    /**
     * The identifier of the room for which the invoice is being generated.
     * Used when invoicing at room level instead of booking level.
     */
    roomIdentifier;
    /**
     * When `true`, automatically triggers `window.print()` after an invoice is created.
     * Useful for setups where the invoice should immediately be sent to a printer.
     */
    autoPrint = false;
    /**
     * Additional invoice-related metadata used when creating
     * or rendering the invoice.
     *
     * This object can include payment details, discounts,
     * tax information, or any context needed by the invoice form.
     *
     * @type {BookingInvoiceInfo}
     */
    invoiceInfo;
    /**
     * Emitted when the invoice drawer is opened.
     *
     * Fired when `openDrawer()` is called and the component
     * transitions into the open state.
     */
    invoiceOpen;
    /**
     * Emitted when the invoice drawer is closed.
     *
     * Fired when `closeDrawer()` is called, including when the
     * underlying drawer emits `onDrawerHide`.
     */
    invoiceClose;
    invoice = null;
    /**
     * Opens the invoice drawer.
     *
     * This method sets the `open` property to `true`, making the drawer visible.
     * It can be called programmatically by parent components.
     *
     * Also emits the `invoiceOpen` event.
     *
     * @returns {Promise<void>} Resolves once the drawer state is updated.
     */
    async openDrawer() {
        this.open = true;
        this.invoiceOpen.emit();
    }
    /**
     * Closes the invoice drawer.
     *
     * This method sets the `open` property to `false`, hiding the drawer.
     * Parent components can call this to close the drawer programmatically,
     * and it is also used internally when the drawer emits `onDrawerHide`.
     *
     * Also emits the `invoiceClose` event.
     *
     * @returns {Promise<void>} Resolves once the drawer state is updated.
     */
    async closeDrawer() {
        this.open = false;
        this.invoiceClose.emit();
    }
    viewMode = 'invoice';
    isLoading;
    _id = `invoice-form__${v4()}`;
    apiClientService = new ApiClient();
    componentWillLoad() {
        if (this.open) {
            this.loadLocaleTables();
        }
        if (this.booking) {
            if (hooks().isBefore(hooks(this.booking.from_date, 'YYYY-MM-DD'), 'dates') && this.viewMode === 'invoice') {
                this.viewMode = 'proforma';
            }
        }
    }
    handleOpenChange(open) {
        if (open) {
            this.loadLocaleTables();
        }
    }
    /**
     * Self-loading leaf: the fiscal-document previews and confirm dialogs under this
     * drawer speak `_FINANCIALS`, which hosts like the calendar and departures never load.
     * Deferred until the drawer opens — hosts mount it closed at first render, before
     * they have a ticket, so an eager load in `componentWillLoad` would go out unauthenticated.
     */
    loadLocaleTables() {
        void LocaleController.load({ tables: SCREEN_TABLES.invoice });
    }
    handleBookingChange() {
        if (!this.booking) {
            return;
        }
        if (hooks().isBefore(hooks(this.booking.from_date, 'YYYY-MM-DD'), 'dates') && this.viewMode === 'invoice') {
            this.viewMode = 'proforma';
        }
    }
    render() {
        return (h(Host, { key: 'b3b612e69bbffa9d9d0f41757dd25e55287563a7' }, h("ir-drawer", { key: 'e4103996975295504617739787e61a9577a23c69', style: {
                '--ir-drawer-width': '40rem',
                '--ir-drawer-background-color': 'var(--wa-color-surface-default)',
                '--ir-drawer-padding-left': 'var(--spacing)',
                '--ir-drawer-padding-right': 'var(--spacing)',
                '--ir-drawer-padding-top': 'var(--spacing)',
                '--ir-drawer-padding-bottom': 'var(--spacing)',
            }, label: t('Lcz_IssueInvoice', { fallback: 'Issue Invoice' }), open: this.open, onDrawerHide: e => {
                e.stopImmediatePropagation();
                e.stopPropagation();
                this.closeDrawer();
            } }, h("div", { key: 'b58f9b5fc97875e4c99d3f15f074fa7884359142', class: "d-flex align-items-center", slot: "header-actions" }, h("wa-switch", { key: '240da601128b288a3aae82378161af9e1882d0ea', defaultChecked: this.viewMode === 'proforma', checked: this.viewMode === 'proforma', onchange: e => {
                if (e.target.checked) {
                    this.viewMode = 'proforma';
                }
                else {
                    this.viewMode = 'invoice';
                }
            } }, t('Lcz_Proforma', { fallback: 'Proforma' }))), this.open && (h("ir-invoice-form", { key: 'd3a1c8baf2b2cbe92dd2ef8ea63d7a4719e818fb', viewMode: this.viewMode, for: this.for, roomIdentifier: this.roomIdentifier, booking: this.booking, autoPrint: this.autoPrint, formId: this._id, onPreviewProformaInvoice: e => (this.invoice = e.detail.invoice), invoiceInfo: this.invoiceInfo, onLoadingChange: e => (this.isLoading = e.detail) })), h("div", { key: '6fea532273e1e6f2e96b4d2ec1dd501da9c4360a', slot: "footer", class: "ir__drawer-footer" }, h("ir-custom-button", { key: '385583cb8efc5a13346f2cf2589ad057397edea9', size: "m", appearance: "filled", class: "w-100 flex-fill", variant: "neutral", onClickHandler: () => {
                this.closeDrawer();
            } }, t('Lcz_Cancel', { fallback: 'Cancel' })), h("ir-custom-button", { key: '56e71deeab75da2e5fbd78530a151f1dd74937eb', disabled: this.invoiceInfo?.invoiceable_items?.filter(i => i.is_invoiceable)?.length === 0, loading: this.isLoading, value: "invoice", type: "submit", form: this._id, class: "w-100 flex-fill", size: "m", variant: "brand", id: `confirm-btn_${this._id}` }, t('Lcz_Confirm', { fallback: 'Confirm' })))), h("ir-fiscal-document-preview", { key: 'a21c7e3ed8519f33aaa1db334b853e4db3614d8d', mode: "all", ticket: this.apiClientService.getToken(), propertyId: calendar_data?.property?.id })));
    }
    static get watchers() { return {
        "open": [{
                "handleOpenChange": 0
            }],
        "booking": [{
                "handleBookingChange": 0
            }]
    }; }
};
IrInvoice.style = irInvoiceCss();

export { IglRoomType as igl_room_type, IrClInvoiceSelect as ir_cl_invoice_select, IrInvoice as ir_invoice };
