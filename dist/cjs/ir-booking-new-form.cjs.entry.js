'use strict';

var index = require('./index-DHtMR1k2.js');
var t = require('./t-DoQbzPaU.js');
var calendarDates = require('./calendar-dates-BxDGM1ix.js');
require('./locales.store-CDGGdQYn.js');
require('./moment-CdViwxPQ.js');

const irBookingNewFormCss = () => `.sc-ir-booking-new-form-h{display:block}`;

const IrBookingNewForm = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    ticket;
    propertyid;
    /**
     * Language for the form and the editor it opens, independent of the page's. Reflected as `lang`
     * on the host, which makes this subtree its own locale scope (see `locale-scope.ts`).
     */
    language;
    bookingItem = null;
    handleTriggerClicked() {
        const today = calendarDates.todayISO();
        this.bookingItem = {
            FROM_DATE: undefined,
            defaultDateRange: {
                fromDate: today,
                toDate: calendarDates.addDaysISO(today, 1),
                dateDifference: 0,
                message: '',
            },
            TO_DATE: undefined,
            EMAIL: '',
            event_type: 'PLUS_BOOKING',
            ID: '',
            NAME: '',
            PHONE: '',
            REFERENCE_TYPE: '',
            TITLE: t.t('Lcz_NewBooking', { fallback: 'New Booking' }),
        };
    }
    render() {
        return (index.h(index.Host, { key: 'f6744bfabf01b8cb391d0a302a4e8cb1084af273', lang: this.language || undefined }, index.h("div", { key: '67d8c70bed7c9adefccf1d295e4fa7f1b7f6fcc7', onClick: () => {
                this.handleTriggerClicked();
            } }, index.h("slot", { key: '82d2e3b4bd886427bd1686c9a3cbb82e9a7941e7', name: "trigger" }, index.h("ir-custom-button", { key: '78569c9b5a308b371b0f7415c193c0d180169379', appearance: "plain", variant: "brand" }, index.h("wa-icon", { key: 'ffd6ca9ae1877d4d60eb8f6031eb213bd9cd4efe', name: "circle-plus", style: { fontSize: '1.2rem' } })))), index.h("ir-booking-editor-drawer", { key: '7260d3ee4d4615fb51fa07c2063f59079ca8f314', onBookingEditorClosed: e => {
                e.stopImmediatePropagation();
                e.stopPropagation();
                this.bookingItem = null;
            }, mode: this.bookingItem?.event_type, ticket: this.ticket, open: this.bookingItem !== null, language: this.language, propertyid: this.propertyid })));
    }
};
IrBookingNewForm.style = irBookingNewFormCss();

exports.ir_booking_new_form = IrBookingNewForm;
