import { r as registerInstance, h, H as Host } from './index-Bo8aZu4-.js';
import { t } from './t-Dmc_XSjd.js';
import { t as todayISO, a as addDaysISO } from './calendar-dates-D3hVfsrC.js';
import './locales.store-dGO-4cZS.js';
import './moment-Mki5YqAR.js';

const irBookingNewFormCss = () => `.sc-ir-booking-new-form-h{display:block}`;

const IrBookingNewForm = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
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
        const today = todayISO();
        this.bookingItem = {
            FROM_DATE: undefined,
            defaultDateRange: {
                fromDate: today,
                toDate: addDaysISO(today, 1),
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
            TITLE: t('Lcz_NewBooking', { fallback: 'New Booking' }),
        };
    }
    render() {
        return (h(Host, { key: 'c8b6befb15a85f87743a3e440686665f6abb67b0', lang: this.language || undefined }, h("div", { key: '54dd24ac9369b73d40a1a0d82041fd80b4ba7e2b', onClick: () => {
                this.handleTriggerClicked();
            } }, h("slot", { key: 'efca3e257ece6fb9de12bbbda185b5abe69bea40', name: "trigger" }, h("ir-custom-button", { key: '223429ea0af4ce424825b18f4c2793d975fbb929', appearance: "plain", variant: "brand" }, h("wa-icon", { key: '530a789a021d2285662c127a45fd145c2f051e26', name: "circle-plus", style: { fontSize: '1.2rem' } })))), h("ir-booking-editor-drawer", { key: '76466963b55cd9672ffb48549d6e2d6575addea1', onBookingEditorClosed: e => {
                e.stopImmediatePropagation();
                e.stopPropagation();
                this.bookingItem = null;
            }, mode: this.bookingItem?.event_type, ticket: this.ticket, open: this.bookingItem !== null, language: this.language, propertyid: this.propertyid })));
    }
};
IrBookingNewForm.style = irBookingNewFormCss();

export { IrBookingNewForm as ir_booking_new_form };
