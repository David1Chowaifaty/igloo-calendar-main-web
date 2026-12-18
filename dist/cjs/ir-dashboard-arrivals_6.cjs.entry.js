'use strict';

var index = require('./index-IDeZZwEK.js');
var t = require('./t-Bzpk4HGQ.js');
var calendarDates = require('./calendar-dates-BxDGM1ix.js');
var irDate = require('./ir-date-XPmSP1S5.js');
require('./moment-CdViwxPQ.js');
var dashboard_data = require('./dashboard.data-Dlo8NQuJ.js');
var booking = require('./booking-C4Rh9ZpG.js');
var calendarData = require('./calendar-data-ShS6b-Ns.js');
var number = require('./number-C9q3F6tl.js');
require('./booking.dto-CoE7ybFw.js');
var ChannelLabel = require('./ChannelLabel-DR0os5UR.js');
var utils = require('./utils-B7q2XOuU.js');
require('./locale-scope-Cch-vf1R.js');
require('./language-observer-DKp37LIu.js');
require('./_commonjsHelpers-BJu3ubxk.js');
require('./booking.service-BBSmAGwJ.js');
require('./axios-EresIryl.js');
require('./IBooking-BT0vyd3Z.js');
require('./index-CLqkDPTC.js');
require('./utils-Dizt-AFr.js');
require('./commonSchemas-CDZuG_z5.js');
require('./locale.controller-Mo17G5B6.js');
require('./language-injector-BAyhgjk2.js');
require('./index-CZz9rPJr.js');
require('./index-BzXUzsqu.js');
require('./arrivals.store-LZO6D1aj.js');
require('./room-movement-time-CCE_KSaI.js');
require('./departures.store-nbm3Dmpu.js');
require('./functions-CszxqBYn.js');
require('./type-CGs9vIqN.js');

const irDashboardArrivalsCss = () => `.sc-ir-dashboard-arrivals-h{display:flex;flex-direction:column}ir-arrivals-table.sc-ir-dashboard-arrivals{flex:1 1 auto;min-block-size:var(--dashboard-table-min-block-size, 60vh);inline-size:100%;max-inline-size:none;border:0}`;

const IrDashboardArrivals = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    language = 'en';
    countries;
    /** Property without front desk: every arriving room in one list, no check-in actions. */
    pmsDisabled = false;
    roomGuestState = null;
    handleCheckInRoom(event) {
        event.stopImmediatePropagation();
        event.stopPropagation();
        this.roomGuestState = event.detail;
    }
    render() {
        return (index.h(index.Host, { key: '2688a5dce31e79dff4768c686da04193c58d6434' }, index.h("ir-arrivals-table", { key: '676f04c18952d6f1223356eec3040f8726bfee43', hidePagination: true, pmsDisabled: this.pmsDisabled, onCheckInRoom: event => this.handleCheckInRoom(event) }), index.h("ir-room-guests", { key: '4bfe8794f7c42446bcceb701e7d487bf4580863d', open: this.roomGuestState !== null, countries: this.countries, language: this.language, identifier: this.roomGuestState?.identifier, bookingNumber: this.roomGuestState?.booking_nbr?.toString(), roomName: this.roomGuestState?.roomName, totalGuests: this.roomGuestState?.totalGuests, sharedPersons: this.roomGuestState?.sharing_persons, checkIn: this.roomGuestState?.checkin, onCloseModal: () => (this.roomGuestState = null) })));
    }
};
IrDashboardArrivals.style = irDashboardArrivalsCss();

const tableCss = () => `.sc-ir-dashboard-bookings-table-h{--ir-cell-padding:0.5rem 1rem}.table--container.sc-ir-dashboard-bookings-table{overflow-x:auto}.table--container.sc-ir-dashboard-bookings-table,.data-table.sc-ir-dashboard-bookings-table{height:100%}.ir-table-row.sc-ir-dashboard-bookings-table td.sc-ir-dashboard-bookings-table{padding:var(--ir-cell-padding) !important;text-align:start;z-index:2;background-color:var(--wa-color-surface-default);white-space:nowrap;color:var(--wa-color-text-normal);box-sizing:border-box;transition-duration:var(--wa-transition-fast)}.table.sc-ir-dashboard-bookings-table td.sc-ir-dashboard-bookings-table{border-top:0;border-bottom:1px solid var(--wa-color-neutral-border-quiet, #abaeb9);transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.table.sc-ir-dashboard-bookings-table tbody.sc-ir-dashboard-bookings-table tr.sc-ir-dashboard-bookings-table:last-child>td.sc-ir-dashboard-bookings-table{border-bottom:0 !important}.cell--align-start.sc-ir-dashboard-bookings-table{text-align:start !important}.cell--align-center.sc-ir-dashboard-bookings-table{text-align:center !important}.cell--align-end.sc-ir-dashboard-bookings-table{text-align:end !important}.table.sc-ir-dashboard-bookings-table thead.sc-ir-dashboard-bookings-table th.sc-ir-dashboard-bookings-table{border:none !important;background:color-mix(in oklab, var(--wa-color-neutral-fill-quiet, #f1f2f3) 60%, transparent);color:var(--wa-color-neutral-on-quiet);padding:0.5rem 1rem !important;text-align:start}.data-table.sc-ir-dashboard-bookings-table thead.sc-ir-dashboard-bookings-table th.sc-ir-dashboard-bookings-table{box-sizing:border-box;background:var(--wa-color-surface-default) !important;padding-top:0.5rem !important;padding-bottom:0.5rem !important;border-bottom:var(--wa-border-style) var(--wa-border-width-s) var(--wa-color-neutral-border-normal) !important;color:var(--wa-color-text-normal)}.empty-row.sc-ir-dashboard-bookings-table{height:50vh !important;text-align:center;color:var(--wa-color-gray-60)}.sortable.sc-ir-dashboard-bookings-table,.ir-table-row.sc-ir-dashboard-bookings-table{transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.sortable.sc-ir-dashboard-bookings-table{text-transform:capitalize;cursor:pointer}.table.sc-ir-dashboard-bookings-table thead.sc-ir-dashboard-bookings-table th.sortable.sc-ir-dashboard-bookings-table{transition-property:background, border, box-shadow, color;transition-duration:var(--wa-transition-fast);transition-timing-function:var(--wa-transition-easing)}.table.sc-ir-dashboard-bookings-table thead.sc-ir-dashboard-bookings-table th.sortable.sc-ir-dashboard-bookings-table:hover{color:var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));background-color:var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)) !important}.table.sc-ir-dashboard-bookings-table thead.sc-ir-dashboard-bookings-table th.sortable.sc-ir-dashboard-bookings-table:active{color:var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));background-color:color-mix(in oklab, var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)), var(--wa-color-mix-active)) !important}.sortable.sc-ir-dashboard-bookings-table:active{color:#212529;background-color:#e2e8f0;border-color:#d3d9df}.sortable.sc-ir-dashboard-bookings-table svg.sc-ir-dashboard-bookings-table{color:var(--wa-color-brand-fill-loud)}.ir-table-row.sc-ir-dashboard-bookings-table:hover td.sc-ir-dashboard-bookings-table{background:var(--wa-color-neutral-fill-quiet, #f1f2f3) !important}.--clickable.ir-table-row.sc-ir-dashboard-bookings-table:hover td.sc-ir-dashboard-bookings-table{background-color:var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)) !important}.--clickable.ir-table-row.sc-ir-dashboard-bookings-table:active td.sc-ir-dashboard-bookings-table{background-color:color-mix(in oklab, var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)), var(--wa-color-mix-active)) !important}.selected.sc-ir-dashboard-bookings-table td.sc-ir-dashboard-bookings-table{background:var(--wa-color-brand-fill-quiet) !important;border-color:var(--wa-color-neutral-border-quiet) !important;color:var(--gray-dark) !important;transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.selected.ir-table-row.sc-ir-dashboard-bookings-table:hover td.sc-ir-dashboard-bookings-table{background-color:color-mix(in oklab, var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal)), var(--wa-color-mix-hover)) !important}.selected.ir-table-row.sc-ir-dashboard-bookings-table:active td.sc-ir-dashboard-bookings-table{background-color:color-mix(in oklab, var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal)), var(--wa-color-mix-active)) !important}.data-table.sc-ir-dashboard-bookings-table .empty-row.sc-ir-dashboard-bookings-table{height:50vh !important;text-align:center;color:var(--wa-color-gray-60)}.data-table--pagination.sc-ir-dashboard-bookings-table{padding:0.5rem 1rem;background:var(--wa-color-surface-default);border-top:1px solid var(--wa-color-neutral-90)}.sticky-column.sc-ir-dashboard-bookings-table{position:sticky !important;inset-inline-end:0;background-color:var(--wa-color-surface-default, white)}`;

const irDashboardBookingsTableCss = () => `.sc-ir-dashboard-bookings-table-h{display:flex;flex-direction:column;min-block-size:var(--dashboard-table-min-block-size, 60vh);background-color:var(--wa-color-surface-default);overflow:hidden}.sc-ir-dashboard-bookings-table-h .table--container.sc-ir-dashboard-bookings-table{flex:0 1 auto;block-size:auto;min-block-size:0}.sc-ir-dashboard-bookings-table-h .data-table.sc-ir-dashboard-bookings-table thead.sc-ir-dashboard-bookings-table th.sc-ir-dashboard-bookings-table{position:sticky;inset-block-start:0;z-index:3;border-block-end-color:transparent !important;box-shadow:inset 0 -1px 0 var(--wa-color-neutral-border-normal)}.data-table.sc-ir-dashboard-bookings-table{inline-size:100%;margin:0}.data-table.sc-ir-dashboard-bookings-table p.sc-ir-dashboard-bookings-table{margin:0}.units-cell.sc-ir-dashboard-bookings-table{display:flex;flex-direction:column;gap:var(--wa-space-2xs)}.data-table.sc-ir-dashboard-bookings-table th.sc-ir-dashboard-bookings-table,.data-table.sc-ir-dashboard-bookings-table td.sc-ir-dashboard-bookings-table{vertical-align:middle;white-space:nowrap}@media (max-width: 768px){.sc-ir-dashboard-bookings-table-h{--ir-cell-padding:var(--wa-space-2xs) var(--wa-space-xs);font-size:var(--wa-font-size-s)}}`;

const IrDashboardBookingsTable = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    bookings = [];
    /** In-house drops the Balance and Status columns that Bookings and Cancellations end with. */
    variant = 'inHouse';
    emptyMessage;
    /** The dashboard's selected day: balance payments (e.g. a cancellation's charge or refund) are recorded on it rather than on today. */
    date;
    isSameGuest(booking, room) {
        const normalize = (g) => `${g?.first_name ?? ''}${g?.last_name ?? ''}`.replace(/\s+/g, '').toLowerCase();
        return !room?.guest || normalize(booking.guest) === normalize(room.guest);
    }
    /** In-house rows end at Dates; Bookings and Cancellations add Balance, then Status. */
    get hasBalanceAndStatus() {
        return this.variant !== 'inHouse';
    }
    /** The booking's stay, or the span of its rooms' stays when the booking omits it. */
    stayOf(booking) {
        const rooms = booking.rooms ?? [];
        const from = booking.from_date ?? rooms.map(r => r.from_date).sort()[0];
        const to = booking.to_date ??
            rooms
                .map(r => r.to_date)
                .sort()
                .at(-1);
        return { from, to };
    }
    renderBookingRow(booking) {
        const { from, to } = this.stayOf(booking);
        return (index.h("tr", { class: "ir-table-row", key: booking.booking_nbr }, index.h("td", null, index.h("ir-booking-number-cell", { source: booking.source, origin: booking.origin, channelBookingNumber: booking.channel_booking_nbr, bookingNumber: booking.booking_nbr })), index.h("td", null, index.h("ir-booked-by-cell", { guest: booking.guest, identifier: booking.booking_nbr })), index.h("td", null, index.h("div", { class: "units-cell" }, (booking.rooms ?? []).map(room => (index.h("ir-unit-cell", { key: room.identifier, room: room }))))), index.h("td", null, index.h("ir-dates-cell", { checkIn: from, checkOut: to })), this.renderTrailingCells(booking)));
    }
    renderTrailingCells(booking) {
        if (!this.hasBalanceAndStatus) {
            return null;
        }
        return [
            index.h("td", null, index.h("ir-balance-cell", { guestFinancial: booking.guest_financial, bookingNumber: booking.booking_nbr, isDirect: booking.is_direct, statusCode: booking.status?.code, currencySymbol: booking.currency?.symbol, financial: booking.financial, paymentDate: this.date })),
            index.h("td", null, index.h("ir-status-activity-cell", { status: booking.status, isRequestToCancel: booking.is_requested_to_cancel, bookingNumber: booking.booking_nbr })),
        ];
    }
    renderRoomRow(booking, room, index$1) {
        return (index.h("tr", { class: "ir-table-row", key: `${booking.booking_nbr}-${room.identifier ?? index$1}` }, index.h("td", null, index.h("ir-booking-number-cell", { source: booking.source, origin: booking.origin, channelBookingNumber: booking.channel_booking_nbr, bookingNumber: booking.booking_nbr })), index.h("td", null, index.h("ir-booked-by-cell", { guest: booking.guest, identifier: room.identifier }), !this.isSameGuest(booking, room) && index.h("ir-guest-name-cell", { name: room.guest })), index.h("td", null, index.h("ir-unit-cell", { room: room })), index.h("td", null, index.h("ir-dates-cell", { checkIn: room.from_date, checkOut: room.to_date })), this.renderTrailingCells(booking)));
    }
    render() {
        const bookings = this.bookings ?? [];
        const rows = this.variant === 'inHouse'
            ? bookings.flatMap(booking => (booking.rooms ?? []).map((room, index) => this.renderRoomRow(booking, room, index)))
            : bookings.map(booking => this.renderBookingRow(booking));
        const columnCount = this.hasBalanceAndStatus ? 6 : 4;
        return (index.h(index.Host, { key: '6bf303a414538fdf22fb223a00951b93ce4fb98c' }, index.h("div", { key: '4a1f8a413803fee47822dbbc5c45f2ded0c3feaf', class: "table--container" }, index.h("table", { key: 'de0503c98a14f251ddfa22c8068c73dfc4f75e62', class: "table data-table" }, index.h("thead", { key: '34b773e1c054200299024e4ee4a925bb92007a5f' }, index.h("tr", { key: '37925e04a1c41ffaf98e7ebd28fb2e5a8f30799a' }, index.h("th", { key: 'ffea1f0d1f86d560f882efcc2852b278bf25bebb' }, index.h("bdi", { key: '29fad332c2e38823360f447355e84bd46b4412c3' }, t.t('Lcz_BookingHash', { fallback: 'Booking#' }))), index.h("th", { key: 'b05b4bf8163e975fc3561301d1328dcb408e0d48' }, index.h("p", { key: '673bf886c93f48e9f5b60ad36a1c6b304e7aa118' }, index.h("bdi", { key: 'bb6320c74dc435b7d41b0be63acdda7c9b57312e' }, t.t('Lcz_BookedBySlash', { fallback: 'Booked by /' }))), index.h("p", { key: '4d76c98dd28ae8c367fa8bdd701ca4ece9e5e220' }, t.t('Lcz_GuestName', { fallback: 'Guest name' }))), index.h("th", { key: '51c9c20fae5227bbec5c580b623360365f2f3b86' }, t.t('Lcz_Unit', { fallback: 'Unit' })), index.h("th", { key: 'a79b998620d759d3eaf572a7a20960d62e135e37' }, t.t('Lcz_Dates', { fallback: 'Dates' })), this.hasBalanceAndStatus && index.h("th", { key: '82d87485a17ed330ba65c78b365007ee4426a695' }, t.t('Lcz_Balance', { fallback: 'Balance' })), this.hasBalanceAndStatus && index.h("th", { key: 'c6746d6dd32d4286badbbab57db0b0b060240675' }, t.t('Lcz_Status', { fallback: 'Status' })))), index.h("tbody", { key: '30065983f6423f81783c6b95fc7b3fd3e43278e0' }, rows.length ? (rows) : (index.h("tr", null, index.h("td", { colSpan: columnCount, class: "empty-row" }, index.h("ir-empty-state", { message: this.emptyMessage })))))))));
    }
};
IrDashboardBookingsTable.style = tableCss() + irDashboardBookingsTableCss();

const irDashboardDateNavigatorCss = () => `.sc-ir-dashboard-date-navigator-h{display:block}.date-navigator.sc-ir-dashboard-date-navigator{display:block}.date-navigator__trigger.sc-ir-dashboard-date-navigator{display:flex;inline-size:100%;align-items:center;gap:var(--wa-space-s);min-block-size:3rem;padding:0 var(--wa-space-l);border:0;border-radius:var(--wa-border-radius-pill);background-color:var(--wa-color-surface-default);color:var(--wa-color-text-normal);font:inherit;font-size:var(--wa-font-size-m);font-weight:var(--wa-font-weight-semibold);cursor:pointer;transition:box-shadow 150ms ease,     transform 160ms cubic-bezier(0.23, 1, 0.32, 1)}.date-navigator__trigger.sc-ir-dashboard-date-navigator:focus-visible{outline:var(--wa-focus-ring);outline-offset:var(--wa-focus-ring-offset)}.date-navigator__trigger.sc-ir-dashboard-date-navigator:active{transform:scale(0.98)}@media (hover: hover) and (pointer: fine){.date-navigator__trigger.sc-ir-dashboard-date-navigator:hover{box-shadow:inset 0 0 0 1px var(--wa-color-brand-border-normal)}}.date-navigator__icon.sc-ir-dashboard-date-navigator{color:var(--wa-color-brand-on-quiet);font-size:1.125rem}.date-navigator__date.sc-ir-dashboard-date-navigator{flex:1 1 auto;min-inline-size:0;overflow:hidden;text-align:start;text-overflow:ellipsis;white-space:nowrap;font-variant-numeric:tabular-nums}.date-navigator__chevron.sc-ir-dashboard-date-navigator{margin-inline-start:var(--wa-space-xs);color:var(--wa-color-text-quiet);font-size:0.75rem;transition:transform 200ms var(--ease-out, cubic-bezier(0.23, 1, 0.32, 1))}.date-navigator[open].sc-ir-dashboard-date-navigator .date-navigator__chevron.sc-ir-dashboard-date-navigator{transform:rotate(180deg)}.date-navigator__today.sc-ir-dashboard-date-navigator{color:var(--wa-color-brand-on-quiet);font-size:var(--wa-font-size-xs);font-weight:var(--wa-font-weight-semibold)}@media (prefers-reduced-motion: reduce){.date-navigator__trigger.sc-ir-dashboard-date-navigator{transition:none}.date-navigator__trigger.sc-ir-dashboard-date-navigator:active{transform:none}.date-navigator__chevron.sc-ir-dashboard-date-navigator{transition:none}}`;

const IrDashboardDateNavigator = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.dateChange = index.createEvent(this, "dateChange");
    }
    /** Selected day (`YYYY-MM-DD`). */
    date;
    /** Emitted with the new day when the user picks another day. */
    dateChange;
    handleSelect(e) {
        e.stopPropagation();
        const value = e.detail.item.value;
        if (value && value !== this.date) {
            this.dateChange.emit(value);
        }
    }
    render() {
        const today = calendarDates.todayISO();
        const days = Array.from({ length: dashboard_data.MAX_DAY_OFFSET + 1 }, (_, index) => calendarDates.addDaysISO(today, index));
        // Locale- and calendar-aware (Gregorian or Hijri), like every other displayed date.
        const label = (day) => irDate.formatDate(day, 'dddd, D MMMM');
        return (index.h(index.Host, { key: 'f2b2a2f236fb4cb570c165e3a9d764af095e5772' }, index.h("wa-dropdown", { key: 'a75594f52dfb42ddbd3d125e49db36b85008bc68', class: "date-navigator", placement: "bottom-start", "onwa-select": e => this.handleSelect(e) }, index.h("button", { key: 'f3bc105c954216e754c1068a0f8cf68c590a9896', type: "button", slot: "trigger", class: "date-navigator__trigger", "aria-label": t.t('Lcz_SelectDate', { fallback: 'Select date' }) }, index.h("wa-icon", { key: '4a3d10d0f969e643a13234093f8b2dbde997409a', class: "date-navigator__icon", name: "calendar-days", "aria-hidden": "true" }), index.h("time", { key: '6676b32ac26b93a79f22b3b3ad502c846da68a66', class: "date-navigator__date", dateTime: this.date }, label(this.date)), index.h("wa-icon", { key: '30acc94b5c4dfa03a0118c497404bf11f5e2af7c', class: "date-navigator__chevron", name: "chevron-down", "aria-hidden": "true" })), days.map(day => (index.h("wa-dropdown-item", { key: day, value: day, type: "checkbox", checked: day === this.date }, label(day), day === today && (index.h("span", { slot: "details", class: "date-navigator__today" }, t.t('Lcz_Today', { fallback: 'Today' })))))))));
    }
};
IrDashboardDateNavigator.style = irDashboardDateNavigatorCss();

const irDashboardDeparturesCss = () => `.sc-ir-dashboard-departures-h{display:flex;flex-direction:column}ir-departures-table.sc-ir-dashboard-departures{flex:1 1 auto;min-block-size:var(--dashboard-table-min-block-size, 60vh);inline-size:100%;max-inline-size:none;border:0}`;

const IrDashboardDepartures = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.checkoutRedirect = index.createEvent(this, "checkoutRedirect");
    }
    propertyId;
    date;
    /** Property without front desk: every departing room in one list, no check-out actions. */
    pmsDisabled = false;
    checkoutState = null;
    invoiceState = null;
    /** Early check-out that must be completed from the booking-details drawer. */
    checkoutRedirect;
    reload() {
        return dashboard_data.loadDepartures(this.propertyId, this.date);
    }
    handleCheckoutRoom(event) {
        event.stopImmediatePropagation();
        event.stopPropagation();
        const { booking: booking$1, identifier } = event.detail;
        const room = booking$1?.rooms?.find(r => r.identifier === identifier);
        if (booking.isEarlyCheckout(room)) {
            this.checkoutRedirect.emit({ bookingNumber: Number(booking$1.booking_nbr), identifier });
            return;
        }
        this.checkoutState = event.detail;
    }
    async handleCheckoutDialogClosed(event) {
        event.stopImmediatePropagation();
        event.stopPropagation();
        const state = { ...this.checkoutState };
        this.checkoutState = null;
        switch (event.detail.reason) {
            case 'checkout':
                await this.reload();
                break;
            case 'openInvoice':
                this.invoiceState = state;
                await this.reload();
                break;
        }
    }
    handleInvoiceClose(event) {
        event.stopImmediatePropagation();
        event.stopPropagation();
        this.invoiceState = null;
    }
    render() {
        return (index.h(index.Host, { key: 'c271146c37bfd7808cd1de6afe452cb4e921bef0' }, index.h("ir-departures-table", { key: 'e531d36572636a648075402576f51b5913fc7b00', hidePagination: true, pmsDisabled: this.pmsDisabled, onCheckoutRoom: event => this.handleCheckoutRoom(event) }), index.h("ir-checkout-dialog", { key: '8141a4805083e0e45599a60e7881ac68a7d54fa1', booking: this.checkoutState?.booking, identifier: this.checkoutState?.identifier, open: this.checkoutState !== null, onCheckoutDialogClosed: event => this.handleCheckoutDialogClosed(event) }), index.h("ir-invoice", { key: '2131b8d6385dd34c44d502d4c16d24322be1b8f5', booking: this.invoiceState?.booking, roomIdentifier: this.invoiceState?.identifier, open: this.invoiceState !== null, onInvoiceClose: event => this.handleInvoiceClose(event) })));
    }
};
IrDashboardDepartures.style = irDashboardDeparturesCss();

const irDashboardStatsCss = () => `.sc-ir-dashboard-stats-h{display:flex;flex-direction:column;gap:var(--wa-space-m)}.stats__date.sc-ir-dashboard-stats{flex:none}.stats__card.sc-ir-dashboard-stats{--spacing:var(--wa-space-l);border:0;border-radius:var(--wa-border-radius-l);background:var(--wa-color-surface-default)}.stats__card.sc-ir-dashboard-stats::part(body),.stats__card.sc-ir-dashboard-stats [part~="body"]{display:flex;flex-direction:column;gap:var(--wa-space-m)}.stats__card--occupancy.sc-ir-dashboard-stats{flex:1 1 auto}.stats__card--performance.sc-ir-dashboard-stats{flex:none}.stats__title.sc-ir-dashboard-stats{margin:0;font-family:var(--wa-font-family-heading);font-size:var(--wa-font-size-m);font-weight:var(--wa-font-weight-semibold);line-height:var(--wa-line-height-condensed);text-transform:capitalize;color:var(--wa-color-text-normal);overflow-wrap:anywhere}.stats__occupancy.sc-ir-dashboard-stats,.stats__units.sc-ir-dashboard-stats,.stats__unit.sc-ir-dashboard-stats,.stats__kpis.sc-ir-dashboard-stats{transition:opacity 150ms ease}.stats--loading.sc-ir-dashboard-stats{opacity:0.55}.stats__icon.sc-ir-dashboard-stats{display:inline-flex;flex:none;align-items:center;justify-content:center;inline-size:2.75rem;block-size:2.75rem;border-radius:var(--wa-border-radius-m);background-color:var(--wa-color-brand-fill-quiet);color:var(--wa-color-brand-on-quiet);font-size:1.125rem}.stats__icon--round.sc-ir-dashboard-stats{inline-size:3.5rem;block-size:3.5rem;border-radius:var(--wa-border-radius-circle);font-size:1.375rem}.stats__occupancy.sc-ir-dashboard-stats{display:flex;flex-direction:column;gap:var(--wa-space-s);padding-block-end:var(--wa-space-xs)}.stats__occupancy-figure.sc-ir-dashboard-stats{display:flex;align-items:center;gap:var(--wa-space-m);min-inline-size:0}.stats__figure.sc-ir-dashboard-stats{container-type:inline-size;display:flex;flex:1 1 0;flex-direction:column;gap:0.125rem;min-inline-size:0}.stats__figure--virtual.sc-ir-dashboard-stats{padding-inline-start:var(--wa-space-m);border-inline-start:1px solid var(--wa-color-neutral-border-quiet);--stats-figure-color:var(--wa-color-text-quiet)}.stats__occupancy-value.sc-ir-dashboard-stats{--figure-max-size:var(--wa-font-size-3xl);unicode-bidi:isolate;margin-block-end:0.25rem;font-size:clamp(var(--wa-font-size-m), calc(100cqi / (var(--figure-chars, 5) * 0.62)), var(--figure-max-size));font-weight:var(--wa-font-weight-bold);line-height:1;letter-spacing:-0.02em;font-variant-numeric:tabular-nums;color:var(--stats-figure-color, var(--wa-color-text-normal));overflow-wrap:anywhere}.stats__figure--virtual.sc-ir-dashboard-stats .stats__occupancy-value.sc-ir-dashboard-stats{--figure-max-size:var(--wa-font-size-2xl)}.stats__occupancy--split.sc-ir-dashboard-stats .stats__icon--round.sc-ir-dashboard-stats{inline-size:2.75rem;block-size:2.75rem;font-size:1.125rem}.stats__occupancy--split.sc-ir-dashboard-stats .stats__occupancy-value.sc-ir-dashboard-stats{--figure-max-size:var(--wa-font-size-2xl)}.stats__occupancy--split.sc-ir-dashboard-stats .stats__figure--virtual.sc-ir-dashboard-stats .stats__occupancy-value.sc-ir-dashboard-stats{--figure-max-size:var(--wa-font-size-xl)}.stats__figure-label.sc-ir-dashboard-stats{font-size:var(--wa-font-size-s);font-weight:var(--wa-font-weight-semibold);line-height:var(--wa-line-height-condensed);color:var(--stats-figure-color, var(--wa-color-text-normal));overflow-wrap:anywhere}.stats__booked.sc-ir-dashboard-stats{font-size:var(--wa-font-size-xs);line-height:var(--wa-line-height-condensed);font-variant-numeric:tabular-nums;color:var(--wa-color-text-quiet);overflow-wrap:anywhere}.stats__bar.sc-ir-dashboard-stats{position:relative;block-size:0.5rem;margin-block-start:var(--wa-space-xs);overflow:hidden;border-radius:var(--wa-border-radius-pill);background-color:var(--wa-color-neutral-fill-quiet);cursor:default;outline-offset:2px}.stats__bar.sc-ir-dashboard-stats:focus-visible{outline:var(--wa-focus-ring)}.stats__bar-fill.sc-ir-dashboard-stats{position:absolute;inset-block:0;inset-inline-start:0;border-radius:inherit;background-color:var(--wa-color-success-fill-loud);transition:inline-size 280ms cubic-bezier(0.77, 0, 0.175, 1)}.stats__tooltip.sc-ir-dashboard-stats{display:flex;flex-direction:column;gap:0.125rem;font-variant-numeric:tabular-nums}.stats__units.sc-ir-dashboard-stats{display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:var(--wa-space-m) var(--wa-space-l);margin:0;padding:0;list-style:none}@media (min-width: 992px){.stats__units--stacked.sc-ir-dashboard-stats{grid-template-columns:minmax(0, 1fr)}}.stats__unit.sc-ir-dashboard-stats{container-type:inline-size;display:grid;grid-template-columns:auto minmax(0, 1fr);align-items:center;column-gap:var(--wa-space-s);row-gap:0.125rem}.stats__dot.sc-ir-dashboard-stats{inline-size:0.875rem;block-size:0.875rem;border-radius:var(--wa-border-radius-circle);background-color:var(--stats-dot-color, var(--wa-color-brand-fill-loud))}.stats__dot--blocked.sc-ir-dashboard-stats{--stats-dot-color:var(--wa-color-danger-fill-loud)}.stats__unit-value.sc-ir-dashboard-stats{--unit-max-size:var(--wa-font-size-xl);font-size:clamp(var(--wa-font-size-2xs), calc((100cqi - 0.875rem - var(--wa-space-s)) / (var(--unit-chars, 2) * 0.62)), var(--unit-max-size));font-weight:var(--wa-font-weight-bold);line-height:var(--wa-line-height-condensed);font-variant-numeric:tabular-nums;color:var(--wa-color-text-normal);overflow-wrap:anywhere}.stats__unit-label.sc-ir-dashboard-stats{grid-column:2;font-size:var(--wa-font-size-s);line-height:var(--wa-line-height-condensed);color:var(--wa-color-text-quiet);overflow-wrap:anywhere}.stats__unit-label.sc-ir-dashboard-stats::first-letter{text-transform:uppercase}.stats__kpis.sc-ir-dashboard-stats{display:flex;flex-direction:column;gap:var(--wa-space-m);margin:0;padding:0;list-style:none}.stats__kpi.sc-ir-dashboard-stats{display:flex;align-items:center;gap:var(--wa-space-m)}.stats__kpi-text.sc-ir-dashboard-stats{container-type:inline-size;display:flex;flex:1 1 auto;flex-direction:column;min-inline-size:0}.stats__kpi-value.sc-ir-dashboard-stats{--kpi-max-size:var(--wa-font-size-xl);unicode-bidi:isolate;font-size:clamp(var(--wa-font-size-s), calc(100cqi / (var(--kpi-chars, 10) * 0.62)), var(--kpi-max-size));font-weight:var(--wa-font-weight-bold);line-height:var(--wa-line-height-condensed);font-variant-numeric:tabular-nums;color:var(--wa-color-text-normal);overflow-wrap:anywhere}.stats__kpi-label.sc-ir-dashboard-stats{overflow:hidden;font-size:var(--wa-font-size-s);color:var(--wa-color-text-quiet);text-overflow:ellipsis;white-space:nowrap}@media (max-width: 991px){.sc-ir-dashboard-stats-h{gap:var(--wa-space-s)}.stats__card.sc-ir-dashboard-stats{--spacing:var(--wa-space-m)}.stats__card.sc-ir-dashboard-stats::part(body){gap:var(--wa-space-s)}.stats__units.sc-ir-dashboard-stats,.stats__kpis.sc-ir-dashboard-stats{row-gap:var(--wa-space-s)}.stats__kpi.sc-ir-dashboard-stats{gap:var(--wa-space-s)}.stats__kpi.sc-ir-dashboard-stats .stats__icon.sc-ir-dashboard-stats{inline-size:2.25rem;block-size:2.25rem;font-size:1rem}}@media (min-width: 576px) and (max-width: 991px){.sc-ir-dashboard-stats-h{display:grid;grid-template-columns:repeat(2, minmax(0, 1fr))}.stats__date.sc-ir-dashboard-stats{grid-column:1 / -1}}.stats__skeleton.sc-ir-dashboard-stats{inline-size:70%;block-size:1.125rem;min-block-size:0}.stats__skeleton.sc-ir-dashboard-stats::part(indicator),.stats__skeleton.sc-ir-dashboard-stats [part~="indicator"]{border-radius:var(--wa-border-radius-s)}.stats__skeleton--occupancy.sc-ir-dashboard-stats{inline-size:11rem;block-size:3.5rem}.stats__skeleton--bar.sc-ir-dashboard-stats{inline-size:100%;block-size:0.5rem;margin-block-start:var(--wa-space-xs)}.stats__skeleton--unit.sc-ir-dashboard-stats{grid-column:1 / -1;block-size:2.5rem}.stats__skeleton--kpi.sc-ir-dashboard-stats{inline-size:6rem;font-size:var(--wa-font-size-xl);line-height:var(--wa-line-height-condensed);block-size:1lh}[density='compact'].sc-ir-dashboard-stats-h,[density='tight'].sc-ir-dashboard-stats-h{gap:var(--wa-space-s)}[density='compact'].sc-ir-dashboard-stats-h .stats__card.sc-ir-dashboard-stats,[density='tight'].sc-ir-dashboard-stats-h .stats__card.sc-ir-dashboard-stats{--spacing:var(--wa-space-m)}[density='compact'].sc-ir-dashboard-stats-h .stats__card.sc-ir-dashboard-stats::part(body),[density='compact'].sc-ir-dashboard-stats-h .stats__card.sc-ir-dashboard-stats [part~="body"],[density='tight'].sc-ir-dashboard-stats-h .stats__card.sc-ir-dashboard-stats::part(body),[density='tight'].sc-ir-dashboard-stats-h .stats__card.sc-ir-dashboard-stats [part~="body"]{gap:var(--wa-space-s)}[density='compact'].sc-ir-dashboard-stats-h .stats__units.sc-ir-dashboard-stats,[density='tight'].sc-ir-dashboard-stats-h .stats__units.sc-ir-dashboard-stats,[density='compact'].sc-ir-dashboard-stats-h .stats__kpis.sc-ir-dashboard-stats,[density='tight'].sc-ir-dashboard-stats-h .stats__kpis.sc-ir-dashboard-stats{row-gap:var(--wa-space-s)}[density='tight'].sc-ir-dashboard-stats-h .stats__occupancy-value.sc-ir-dashboard-stats{--figure-max-size:var(--wa-font-size-2xl)}[density='tight'].sc-ir-dashboard-stats-h .stats__figure--virtual.sc-ir-dashboard-stats .stats__occupancy-value.sc-ir-dashboard-stats,[density='tight'].sc-ir-dashboard-stats-h .stats__occupancy--split.sc-ir-dashboard-stats .stats__occupancy-value.sc-ir-dashboard-stats{--figure-max-size:var(--wa-font-size-xl)}[density='tight'].sc-ir-dashboard-stats-h .stats__occupancy--split.sc-ir-dashboard-stats .stats__figure--virtual.sc-ir-dashboard-stats .stats__occupancy-value.sc-ir-dashboard-stats{--figure-max-size:var(--wa-font-size-l)}[density='tight'].sc-ir-dashboard-stats-h .stats__icon--round.sc-ir-dashboard-stats{inline-size:2.75rem;block-size:2.75rem}[density='tight'].sc-ir-dashboard-stats-h .stats__unit-value.sc-ir-dashboard-stats{--unit-max-size:var(--wa-font-size-l)}[density='tight'].sc-ir-dashboard-stats-h .stats__kpi-value.sc-ir-dashboard-stats{--kpi-max-size:var(--wa-font-size-l)}@media (prefers-reduced-motion: reduce){.stats__bar-fill.sc-ir-dashboard-stats{transition:none}.stats__skeleton.sc-ir-dashboard-stats::part(indicator){animation:none}}`;

/**
 * Calendar legend entry (igl-legend) each unit's dot copies, with the default colour as fallback.
 * Available units keep the brand colour and blocked ones the danger red.
 */
const UNIT_LEGEND = {
    'booked': { id: '2', fallback: '#45b16d' },
    'pending': { id: '3', fallback: '#FF9149' },
    'out-of-service': { id: '6', fallback: '#f34752' },
};
/** Resolved at render, not at import, when the locale tables are still empty. */
const occupancyLabel = (kind) => (kind === 'virtual' ? t.t('Lcz_FakeUnits', { fallback: 'Fake units' }) : t.t('Lcz_RealUnits', { fallback: 'Real units' }));
/** "12 of 40 booked" */
const bookedOfTotal = (figure) => t.t('Lcz_BookedOfTotal', { fallback: '%1 of %2 booked', params: [number.formatCount(figure.booked), number.formatCount(figure.total)] });
/** Gives each instance's bar its own id, which the tooltip anchors to. */
let barIds = 0;
const clampPercent = (percent) => Math.min(Math.max(percent ?? 0, 0), 100);
/** Rounding must never claim a full house: 99.96% reads 99.9%, not 100%. */
const shownPercent = (percent) => {
    const clamped = clampPercent(percent);
    return clamped < 100 ? Math.min(clamped, 99.9) : 100;
};
const IrDashboardStats = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.dateChange = index.createEvent(this, "dateChange");
    }
    /** Selected day (`YYYY-MM-DD`); titles the occupancy card. */
    date;
    /** Whether the property uses the front desk (PMS); without it the rail shows the reduced set of figures. */
    isPms = true;
    /** Occupancy and revenue figures; `null` shows their skeletons. */
    performance;
    /** Calendar unit breakdown; `null` shows its skeleton. */
    units;
    /** Units in pending bookings; `null` shows its skeleton. */
    pendingUnits;
    currencySymbol;
    /** Dims the occupancy, booked-units and revenue figures while a newer day's are in flight. */
    performanceLoading = false;
    /** Dims the calendar unit figures while a newer day's are in flight. */
    unitsLoading = false;
    /** Dims the pending-units figure while a newer day's is in flight. */
    pendingLoading = false;
    /** How tightly the cards are drawn; ir-dashboard steps it down when the desktop rail is short. */
    density = 'regular';
    /** Emitted with the new day when the user picks another day in the rail's day picker. */
    dateChange;
    barId = `stats-occupancy-${++barIds}`;
    /** The property's colour for a unit's legend entry, so the dot matches the calendar. */
    legendColor(tone) {
        const legend = UNIT_LEGEND[tone];
        if (!legend) {
            return undefined;
        }
        return calendarData.calendar_data.property?.calendar_legends?.find(l => l.id?.toString() === legend.id)?.color ?? legend.fallback;
    }
    /** "Today's occupancy" on today, otherwise the day itself ("Saturday, 17 Oct."); the card title is capitalized in CSS. */
    get title() {
        if (!this.date || this.date === calendarDates.todayISO()) {
            return t.t('Lcz_TodaysOccupancy', { fallback: "Today's occupancy" });
        }
        return `${irDate.formatDate(this.date, 'dddd, D MMM')}.`;
    }
    renderUnit(value, label, tone, { loaded, refreshing }) {
        if (!loaded) {
            return (index.h("li", { class: "stats__unit", "aria-hidden": "true" }, index.h("wa-skeleton", { effect: "pulse", class: "stats__skeleton stats__skeleton--unit" })));
        }
        const color = this.legendColor(tone);
        // Every unit stays visible; a count with nothing behind it reads as 0.
        const count = number.formatCount(value ?? 0);
        return (index.h("li", { class: { 'stats__unit': true, 'stats--loading': refreshing } }, index.h("span", { class: `stats__dot stats__dot--${tone}`, style: color ? { '--stats-dot-color': color } : undefined, "aria-hidden": "true" }), index.h("span", { class: "stats__unit-value", style: { '--unit-chars': String(count.length) } }, count), index.h("span", { class: "stats__unit-label" }, label)));
    }
    /** One occupancy figure: the percentage over its label and the units booked. */
    renderOccupancyFigure(kind, figure) {
        const percent = number.formatPercent(shownPercent(figure.percent), { maximumFractionDigits: 1 });
        return (index.h("div", { class: `stats__figure stats__figure--${kind}` }, index.h("span", { class: "stats__occupancy-value", style: { '--figure-chars': String(percent.length) } }, percent), index.h("span", { class: "stats__figure-label" }, occupancyLabel(kind)), index.h("span", { class: "stats__booked" }, bookedOfTotal(figure))));
    }
    /** The real units' occupancy bar, filled to its percentage, with a tooltip spelling out the figure. */
    renderBar(figure) {
        const percent = number.formatPercent(shownPercent(figure.percent), { maximumFractionDigits: 1 });
        return [
            index.h("div", { id: this.barId, class: "stats__bar", role: "progressbar", tabindex: "0", "aria-label": occupancyLabel('real'), "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": String(clampPercent(figure.percent)), "aria-valuetext": `${percent}, ${bookedOfTotal(figure)}` }, index.h("span", { class: "stats__bar-fill", style: { inlineSize: `${clampPercent(figure.percent)}%` } })),
            index.h("wa-tooltip", { for: this.barId }, index.h("span", { class: "stats__tooltip" }, index.h("strong", null, `${occupancyLabel('real')}: ${percent}`), index.h("span", null, bookedOfTotal(figure)))),
        ];
    }
    /** Occupancy of real units and, when the property has fake units, of those; then the real units' bar (PMS only). */
    renderOccupancy() {
        const occupancy = this.units?.occupancy;
        if (!occupancy) {
            return (index.h("div", { class: "stats__occupancy", "aria-hidden": "true" }, index.h("wa-skeleton", { effect: "pulse", class: "stats__skeleton stats__skeleton--occupancy" }), index.h("wa-skeleton", { effect: "pulse", class: "stats__skeleton stats__skeleton--bar" })));
        }
        const { real } = occupancy;
        // Virtual room types without a single active unit aren't mentioned at all.
        const virtual = occupancy.virtual?.total ? occupancy.virtual : undefined;
        return (index.h("div", { class: { 'stats__occupancy': true, 'stats__occupancy--split': !!virtual, 'stats--loading': this.unitsLoading } }, index.h("div", { class: "stats__occupancy-figure" }, index.h("span", { class: "stats__icon stats__icon--round", "aria-hidden": "true" }, index.h("wa-icon", { name: "bed" })), this.renderOccupancyFigure('real', real), virtual && this.renderOccupancyFigure('virtual', virtual)), this.renderBar(real)));
    }
    renderUnits() {
        const { units, performance, pendingUnits } = this;
        const calendar = { loaded: !!units, refreshing: this.unitsLoading };
        const stats = { loaded: !!performance, refreshing: this.performanceLoading };
        const pending = { loaded: pendingUnits != null, refreshing: this.pendingLoading };
        return (index.h("ul", { class: { 'stats__units': true, 'stats__units--stacked': !this.isPms }, "aria-label": t.t('Lcz_Units', { fallback: 'Units' }), "aria-busy": (this.isPms && !units) || !performance ? 'true' : null }, this.isPms && this.renderUnit(units?.available, t.t('Lcz_Available', { fallback: 'Available' }), 'available', calendar), this.renderUnit(performance?.bookedUnits, t.t('Lcz_Booked', { fallback: 'Booked' }), 'booked', stats), this.renderUnit(pendingUnits, t.t('Lcz_Pending', { fallback: 'Pending' }), 'pending', pending), this.isPms && this.renderUnit(units?.outOfService, t.t('Lcz_OOS', { fallback: 'OOS' }), 'out-of-service', calendar), this.isPms && this.renderUnit(units?.blocked, t.t('Lcz_Blocked', { fallback: 'Blocked' }), 'blocked', calendar)));
    }
    /** One revenue figure: icon tile, amount, label. An `undefined` value shows a skeleton in place of the amount. */
    renderKpi(icon, label, value) {
        const amount = value === undefined ? '' : number.formatAmount(this.currencySymbol, value);
        return (index.h("li", { class: "stats__kpi" }, index.h("span", { class: "stats__icon", "aria-hidden": "true" }, index.h("wa-icon", { name: icon })), index.h("span", { class: "stats__kpi-text" }, value === undefined ? (index.h("wa-skeleton", { effect: "pulse", class: "stats__skeleton stats__skeleton--kpi", "aria-hidden": "true" })) : (
        // The CSS sizes the font from the amount's length so it always shows in full, never truncated.
        index.h("span", { class: "stats__kpi-value", style: { '--kpi-chars': String(amount.length) } }, amount)), index.h("span", { class: "stats__kpi-label" }, label))));
    }
    renderPerformance() {
        const performance = this.performance;
        return (index.h("wa-card", { class: "stats__card stats__card--performance", appearance: "plain" }, index.h("h2", { class: "stats__title" }, t.t('Lcz_Performance', { fallback: 'Performance' })), index.h("ul", { class: { 'stats__kpis': true, 'stats--loading': !!performance && this.performanceLoading }, "aria-label": t.t('Lcz_Revenue', { fallback: 'Revenue' }), "aria-busy": !performance ? 'true' : null }, this.renderKpi('coins', t.t('Lcz_RoomRevenue', { fallback: 'Room Revenue' }), performance?.roomRevenue), this.isPms && this.renderKpi('chart-simple', t.t('Lcz_Adr', { fallback: 'ADR' }), performance?.adr), this.isPms && this.renderKpi('arrow-trend-up', t.t('Lcz_RevPar', { fallback: 'RevPAR' }), performance ? dashboard_data.computeRevPar(performance.adr, performance.occupancy) : undefined))));
    }
    /** Re-emits the picker's day from the rail, so the dashboard hears one event, from its own child. */
    handleDateChange(e) {
        e.stopPropagation();
        this.dateChange.emit(e.detail);
    }
    render() {
        return (index.h(index.Host, { key: 'caf80f7383275f4b69e60a213b2f1bbdf07b34a9' }, index.h("ir-dashboard-date-navigator", { key: '0620ea76ad241c15b8c70f89803118a43b403253', class: "stats__date", date: this.date, onDateChange: e => this.handleDateChange(e) }), index.h("wa-card", { key: '258cfe6e790c1830a83eae3f33994c7c10f60e02', class: "stats__card stats__card--occupancy", appearance: "plain" }, index.h("h2", { key: 'c9fcafe91d189ec925b5c9d92646505bd2deb50f', class: "stats__title" }, this.title), this.isPms && this.renderOccupancy(), this.renderUnits()), this.renderPerformance()));
    }
};
IrDashboardStats.style = irDashboardStatsCss();

const irRateParityDrawerCss = () => `.sc-ir-rate-parity-drawer-h{display:block}ir-drawer.sc-ir-rate-parity-drawer::part(title),ir-drawer.sc-ir-rate-parity-drawer [part~="title"]{min-inline-size:0;line-height:var(--wa-line-height-condensed);overflow-wrap:anywhere}.google-hotels-btn.sc-ir-rate-parity-drawer{align-self:center;margin-inline-end:var(--wa-space-2xs);white-space:nowrap}.rate-parity.sc-ir-rate-parity-drawer{display:flex;flex-direction:column;gap:var(--wa-space-l)}.rate-parity.sc-ir-rate-parity-drawer wa-divider.sc-ir-rate-parity-drawer{--spacing:0}.rate-parity__summary.sc-ir-rate-parity-drawer,.channels.sc-ir-rate-parity-drawer{display:flex;flex-direction:column;gap:var(--wa-space-m)}.rate-parity__verdict.sc-ir-rate-parity-drawer{margin:0;font-family:var(--wa-font-family-heading);font-size:var(--wa-font-size-xl);font-weight:var(--wa-font-weight-heading);line-height:var(--wa-line-height-condensed);text-wrap:balance}.rate-parity__verdict-text.sc-ir-rate-parity-drawer{color:var(--wa-color-danger-on-quiet)}.rate-parity__rates.sc-ir-rate-parity-drawer{--tab-icon-space:calc(2.75rem + var(--wa-space-s));--card-edges:calc(2 * var(--wa-space-m) + 2 * var(--wa-border-width-s));display:grid;grid-template-columns:repeat(auto-fit, minmax(min(100%, calc(var(--count-chars, 1) * 0.62 * var(--wa-font-size-l) + var(--tab-icon-space) + var(--card-edges))), 1fr));gap:var(--wa-space-m)}.rate-card.sc-ir-rate-parity-drawer{--spacing:var(--wa-space-m);border-radius:var(--wa-border-radius-l);box-shadow:none;container-type:inline-size}.rate-card.sc-ir-rate-parity-drawer::part(body),.rate-card.sc-ir-rate-parity-drawer [part~="body"]{display:grid;grid-template-columns:minmax(0, 1fr) auto;grid-template-areas:'count icon'     'label label';align-items:start;gap:var(--wa-space-2xs) var(--wa-space-s)}.rate-card__value.sc-ir-rate-parity-drawer{grid-area:count;align-self:center;min-inline-size:0;font-size:clamp(var(--wa-font-size-s), calc((100cqi - var(--card-edges) - var(--tab-icon-space)) / (var(--count-chars, 1) * 0.62)), var(--wa-font-size-2xl));font-weight:var(--wa-font-weight-bold);line-height:1.1;letter-spacing:-0.01em;font-variant-numeric:tabular-nums;white-space:nowrap;color:var(--wa-color-text-normal)}.rate-card__icon.sc-ir-rate-parity-drawer{grid-area:icon;display:inline-flex;align-items:center;justify-content:center;inline-size:2.75rem;block-size:2.75rem;border-radius:var(--wa-border-radius-l);font-size:1.25rem}.rate-card__logo.sc-ir-rate-parity-drawer{inline-size:1.75rem;block-size:1.75rem;object-fit:contain}.rate-card__icon--danger.sc-ir-rate-parity-drawer{background-color:var(--wa-color-danger-fill-quiet);color:var(--wa-color-danger-on-quiet)}.rate-card__icon--success.sc-ir-rate-parity-drawer{background-color:var(--wa-color-success-fill-quiet);color:var(--wa-color-success-on-quiet)}.rate-card__label.sc-ir-rate-parity-drawer{grid-area:label;min-inline-size:0;font-size:var(--wa-font-size-m);font-weight:var(--wa-font-weight-normal);color:var(--wa-color-text-quiet)}.rate-parity__fix.sc-ir-rate-parity-drawer{display:flex;flex-direction:column;align-items:flex-start;gap:var(--wa-space-s)}.rate-parity__heading.sc-ir-rate-parity-drawer{margin:0;font-family:var(--wa-font-family-heading);font-weight:var(--wa-font-weight-heading);line-height:var(--wa-line-height-condensed);font-size:var(--wa-font-size-m)}.rate-parity__fix.sc-ir-rate-parity-drawer p.sc-ir-rate-parity-drawer{margin:0;padding:0}.channels__header.sc-ir-rate-parity-drawer{display:flex;flex-direction:column;gap:var(--wa-space-3xs)}.channels__checked.sc-ir-rate-parity-drawer{margin:0;color:var(--wa-color-text-quiet);font-size:var(--wa-font-size-s)}.channels__rows.sc-ir-rate-parity-drawer{display:grid;grid-template-columns:fit-content(40%) minmax(0, 1fr) auto;align-items:center;gap:var(--wa-space-xs) var(--wa-space-s)}.booked-by-source__logo.sc-ir-rate-parity-drawer{width:1.5625rem;height:1.5625rem;background-color:white}.occ-row.sc-ir-rate-parity-drawer{display:contents}.occ-label.sc-ir-rate-parity-drawer{display:flex;align-items:center;overflow-wrap:anywhere}.occ-value.sc-ir-rate-parity-drawer{font-variant-numeric:tabular-nums;text-align:end;white-space:nowrap}.occ-value--key.sc-ir-rate-parity-drawer{font-weight:var(--wa-font-weight-bold)}.occ-bar--official.sc-ir-rate-parity-drawer{--indicator-color:var(--wa-color-danger-fill-loud)}.occ-bar--lowest.sc-ir-rate-parity-drawer{--indicator-color:var(--wa-color-success-fill-loud)}@media (max-width: 575px){ir-drawer.sc-ir-rate-parity-drawer::part(header){flex-wrap:wrap;row-gap:var(--wa-space-2xs)}ir-drawer.sc-ir-rate-parity-drawer::part(header-actions){order:-1;flex:1 0 100%;justify-content:space-between;padding-inline-start:0}ir-drawer.sc-ir-rate-parity-drawer::part(title){flex-basis:100%;padding-inline-end:var(--wa-form-control-padding-block)}.channels__rows.sc-ir-rate-parity-drawer{grid-template-columns:minmax(0, 1fr);row-gap:var(--wa-space-s)}.occ-row.sc-ir-rate-parity-drawer{display:grid;grid-template-columns:minmax(0, 1fr) auto;align-items:end;gap:var(--wa-space-2xs) var(--wa-space-s)}.occ-bar.sc-ir-rate-parity-drawer{grid-row:2;grid-column:1 / -1}}`;

const DISCOUNTS_URL = 'https://x.igloorooms.com/manage/acpromodiscounts.aspx';
const IGLOOROOMS_LOGO_URL = 'https://x.igloorooms.com/app-assets/images/portrait/small/avatar-s-19.png';
const IrRateParityDrawer = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.rateParityDrawerClosed = index.createEvent(this, "rateParityDrawerClosed");
    }
    open;
    /** The alert row to display. */
    item;
    /** When the run that produced `item` checked the rates (the alert's `run_datetime_utc`, UTC). Omitted, no dates show. */
    checkedAt;
    get el() { return index.getElement(this); }
    /** Emitted when the drawer is dismissed. */
    rateParityDrawerClosed;
    handleDrawerHide = (event) => {
        event.stopImmediatePropagation();
        event.stopPropagation();
        this.rateParityDrawerClosed.emit({ source: event.detail?.source ?? this.el });
    };
    formatPrice(value) {
        return number.formatAmount(this.item.currency_symbol, value, { minimumFractionDigits: 0, maximumFractionDigits: 2 });
    }
    /** The same Google Hotels search as the property's row in the alert table. */
    renderGoogleHotelsLink() {
        return (index.h("ir-custom-button", { slot: "header-actions", class: "google-hotels-btn", size: "s", variant: "neutral", appearance: "outlined", href: utils.getGoogleHotelsUrl(this.item), target: "_blank", rel: "noopener noreferrer", "data-testid": "rate-parity-google-hotels" }, index.h("wa-icon", { slot: "start", name: "google", family: "brands" }), t.t('Lcz_ViewOnGoogle', { fallback: 'View on Google' }), index.h("wa-icon", { slot: "end", name: "arrow-up-right-from-square", label: t.t('Lcz_OpensInNewTab', { fallback: 'Opens in a new tab' }) })));
    }
    /** A rate in the layout of ir-dashboard's summary cards: the figure beside an icon tile, the label under both. */
    renderRateCard(label, price, icon, tone) {
        return (index.h("wa-card", { class: "rate-card" }, index.h("span", { class: "rate-card__value", "data-testid": "rate-parity-rate-value" }, price), index.h("span", { class: `rate-card__icon rate-card__icon--${tone}`, "aria-hidden": "true" }, icon), index.h("span", { class: "rate-card__label", "data-testid": "rate-parity-rate-label" }, label)));
    }
    /** The direct rate first, then the resellers from the cheapest. */
    renderChannels(channels, maxPrice) {
        const { ac_id, direct_nightly, lowest_ota_nightly } = this.item;
        const sorted = [...channels].sort((a, b) => Number(b.is_official_site) - Number(a.is_official_site) || a.nightly_price - b.nightly_price);
        return (index.h("section", { class: "channels" }, index.h("div", { class: "channels__header" }, index.h("h3", { class: "rate-parity__heading" }, t.t('Lcz_NightlyRateByChannel', { fallback: 'Nightly rate by channel' })), this.checkedAt && (index.h("p", { class: "channels__checked", "data-testid": "rate-parity-check-dates" }, utils.formatRateParityCheckDates(this.checkedAt)))), index.h("div", { class: "channels__rows" }, sorted.map((channel, index$1) => {
            const isLowest = !channel.is_official_site && channel.nightly_price < direct_nightly && channel.nightly_price <= lowest_ota_nightly;
            return (index.h("div", { key: channel.channel_name, class: "occ-row", "data-testid": "rate-parity-channel" }, index.h("span", { class: "occ-label", "data-testid": "rate-parity-channel-name" }, index.h(ChannelLabel.ChannelLabel, { logoId: `rate-parity-logo-${ac_id}-${index$1}`, name: channel.channel_name, icon: channel.channel_icon })), index.h("wa-progress-bar", { class: `occ-bar ${channel.is_official_site ? 'occ-bar--official' : ''} ${isLowest ? 'occ-bar--lowest' : ''}`, value: this.barValue(channel.nightly_price, maxPrice), label: channel.channel_name }), index.h("span", { class: { 'occ-value': true, 'occ-value--key': channel.is_official_site || isLowest }, "data-testid": "rate-parity-channel-price" }, this.formatPrice(channel.nightly_price))));
        })), index.h("wa-callout", { size: "s", variant: "warning" }, index.h("wa-icon", { slot: "icon", name: "triangle-exclamation" }), t.t('Lcz_RateParityGoogleHotelsNote', { fallback: 'Rates observed on Google Hotels. Booking and cancellation conditions may vary.' }))));
    }
    renderContent() {
        const item = this.item;
        // Only channels that match or undercut the direct rate matter here.
        const channels = item.channels.filter(channel => channel.nightly_price <= item.direct_nightly);
        const maxPrice = Math.max(0, ...channels.map(channel => channel.nightly_price));
        const directRate = this.formatPrice(item.direct_nightly);
        const lowestRate = this.formatPrice(item.lowest_ota_nightly);
        return (index.h("div", { class: "rate-parity" }, index.h("div", { class: "rate-parity__summary" }, index.h("h3", { class: "rate-parity__verdict", "data-testid": "rate-parity-gap" }, index.h("span", { class: "rate-parity__verdict-text" }, t.t('Lcz_YourDirectRateIsHigher', { fallback: 'Your direct rate is %1 higher', params: [number.formatPercent(item.pct_higher, { maximumFractionDigits: 1 })] }))), index.h("div", { class: "rate-parity__rates", style: { '--count-chars': String(Math.max(directRate.length, lowestRate.length)) } }, this.renderRateCard(t.t('Lcz_YourOfficialWebsite', { fallback: 'Your official website' }), directRate, index.h("img", { class: "rate-card__logo", src: IGLOOROOMS_LOGO_URL, alt: "" }), 'danger'), this.renderRateCard(t.t('Lcz_LowestResellerRate', { fallback: 'Lowest reseller rate' }), lowestRate, index.h("wa-icon", { name: "tag" }), 'success'))), index.h("wa-divider", null), this.renderChannels(channels, maxPrice), index.h("wa-divider", null), index.h("section", { class: "rate-parity__fix", "data-testid": "rate-parity-fix" }, index.h("h3", { class: "rate-parity__heading" }, t.t('Lcz_HowToFix', { fallback: 'How to fix' })), index.h("p", null, t.t('Lcz_RateParityHowToFixNote', { fallback: 'Add a discount so that your direct rate matches or beats the lowest reseller rate.' })), index.h("ir-custom-button", { variant: "brand", appearance: "accent", href: DISCOUNTS_URL, target: "_blank", rel: "noopener noreferrer", "data-testid": "rate-parity-fix-link" }, t.t('Lcz_GoToDiscounts', { fallback: 'Go to Discounts' }), index.h("wa-icon", { slot: "end", name: "arrow-up-right-from-square" })))));
    }
    /** A value as a percentage of the highest one, rounded to 2 decimals. */
    barValue(value, max) {
        if (!max) {
            return 0;
        }
        return Math.round((value / max) * 10000) / 100;
    }
    render() {
        return (index.h("ir-drawer", { key: 'cd71b2ee83ef1938c0a83d2451a9e34c0420e546', open: this.open, label: this.item?.property_name ?? '', onDrawerHide: this.handleDrawerHide, style: {
                '--ir-drawer-width': '40rem',
                '--ir-drawer-background-color': 'var(--wa-color-surface-default)',
            } }, this.item && this.renderGoogleHotelsLink(), this.item && this.renderContent()));
    }
};
IrRateParityDrawer.style = irRateParityDrawerCss();

exports.ir_dashboard_arrivals = IrDashboardArrivals;
exports.ir_dashboard_bookings_table = IrDashboardBookingsTable;
exports.ir_dashboard_date_navigator = IrDashboardDateNavigator;
exports.ir_dashboard_departures = IrDashboardDepartures;
exports.ir_dashboard_stats = IrDashboardStats;
exports.ir_rate_parity_drawer = IrRateParityDrawer;
