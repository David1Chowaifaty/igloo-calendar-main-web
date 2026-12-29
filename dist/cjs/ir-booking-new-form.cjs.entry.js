'use strict';

var index = require('./index-CHsnZg7P.js');
var t = require('./t-BjwWTtFs.js');
var calendarDates = require('./calendar-dates-BxDGM1ix.js');
require('./locales.store-B2fFyTsA.js');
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
        return (index.h(index.Host, { key: 'c8b6befb15a85f87743a3e440686665f6abb67b0', lang: this.language || undefined }, index.h("div", { key: '54dd24ac9369b73d40a1a0d82041fd80b4ba7e2b', onClick: () => {
                this.handleTriggerClicked();
            } }, index.h("slot", { key: 'efca3e257ece6fb9de12bbbda185b5abe69bea40', name: "trigger" }, index.h("ir-custom-button", { key: '223429ea0af4ce424825b18f4c2793d975fbb929', appearance: "plain", variant: "brand" }, index.h("wa-icon", { key: '530a789a021d2285662c127a45fd145c2f051e26', name: "circle-plus", style: { fontSize: '1.2rem' } })))), index.h("ir-booking-editor-drawer", { key: '76466963b55cd9672ffb48549d6e2d6575addea1', onBookingEditorClosed: e => {
                e.stopImmediatePropagation();
                e.stopPropagation();
                this.bookingItem = null;
            }, mode: this.bookingItem?.event_type, ticket: this.ticket, open: this.bookingItem !== null, language: this.language, propertyid: this.propertyid })));
    }
};
IrBookingNewForm.style = irBookingNewFormCss();

exports.ir_booking_new_form = IrBookingNewForm;
