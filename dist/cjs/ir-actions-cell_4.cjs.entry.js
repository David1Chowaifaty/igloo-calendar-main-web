'use strict';

var index = require('./index-DHtMR1k2.js');
var t = require('./t-DoQbzPaU.js');
var calendarData = require('./calendar-data-CSznH-WR.js');
var moment = require('./moment-CdViwxPQ.js');
require('./booking.dto-CoE7ybFw.js');
require('./ir-date-DcgU6GRB.js');
require('./locales.store-CDGGdQYn.js');
var number = require('./number-CWfTdHj1.js');
var enums = require('./enums-DY210yp9.js');
require('./index-CLqkDPTC.js');
require('./type-CGs9vIqN.js');
require('./language-observer-DKp37LIu.js');
require('./_commonjsHelpers-BJu3ubxk.js');

const irActionsCellCss = () => `.sc-ir-actions-cell-h{box-sizing:border-box !important}.sc-ir-actions-cell-h *.sc-ir-actions-cell,.sc-ir-actions-cell-h *.sc-ir-actions-cell::before,.sc-ir-actions-cell-h *.sc-ir-actions-cell::after{box-sizing:inherit !important;padding:0;margin:0}[hidden].sc-ir-actions-cell{display:none !important}.sc-ir-actions-cell-h{display:flex;justify-content:flex-end}`;

const IrActionsCell = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.irAction = index.createEvent(this, "irAction", 7);
    }
    buttons = [];
    irAction;
    getLabel(type) {
        switch (type) {
            case 'check_in':
                return t.t('Lcz_CheckIn', { fallback: 'Check in' });
            case 'check_out':
                return t.t('Lcz_CheckOut', { fallback: 'Check out' });
            case 'overdue_check_in':
                return t.t('Lcz_OverdueCheckIn', { fallback: 'Overdue check-in' });
            case 'overdue_check_out':
                return t.t('Lcz_OverdueCheckOut', { fallback: 'Overdue check-out' });
            case 'edit':
                return 'icon';
            case 'delete':
                return 'icon';
            default:
                return '';
        }
    }
    getVariant(type) {
        switch (type) {
            case 'overdue_check_in':
            case 'overdue_check_out':
                return 'neutral';
            case 'edit':
                return 'neutral';
            case 'delete':
                return 'danger';
            default:
                return 'brand';
        }
    }
    getAppearance(type) {
        switch (type) {
            case 'edit':
            case 'delete':
                return 'plain';
            default:
                return 'accent';
        }
    }
    onClick(action) {
        this.irAction.emit({ action });
    }
    renderButton(type) {
        const label = this.getLabel(type);
        const variant = this.getVariant(type);
        const appearance = this.getAppearance(type);
        if (!label)
            return null;
        return (index.h("ir-custom-button", { variant: variant, appearance: appearance, "data-action": type, onClick: () => this.onClick(type) }, label !== 'icon' && label, type === 'edit' && index.h("wa-icon", { name: "edit", style: { fontSize: '1.2rem' } }), type === 'delete' && index.h("wa-icon", { name: "trash-can", style: { fontSize: '1.2rem' } })));
    }
    render() {
        return index.h(index.Host, { key: '024c70ac6e42a3cc62db315c39c3fbdc96bf3bb2' }, this.buttons.map(button => this.renderButton(button)));
    }
};
IrActionsCell.style = irActionsCellCss();

const irBalanceCellCss = () => `.sc-ir-balance-cell-h{box-sizing:border-box !important}.sc-ir-balance-cell-h *.sc-ir-balance-cell,.sc-ir-balance-cell-h *.sc-ir-balance-cell::before,.sc-ir-balance-cell-h *.sc-ir-balance-cell::after{box-sizing:inherit !important;padding:0;margin:0}[hidden].sc-ir-balance-cell{display:none !important}.sc-ir-balance-cell-h{display:flex;flex-direction:column;align-items:center;font-size:0.93rem}[display='inline'].sc-ir-balance-cell-h{display:flex;flex-direction:row;gap:0.5rem}.cell-label.sc-ir-balance-cell{font-weight:700}.balance_button-container.sc-ir-balance-cell{display:flex;align-items:center;justify-content:flex-end}.ir-price.sc-ir-balance-cell,.amount.sc-ir-balance-cell{direction:ltr;unicode-bidi:isolate;font-variant-numeric:tabular-nums}`;

/** Booking status codes for cancelled bookings, whose actionable balance is the cancellation penalty. */
const CANCELLED_STATUS_CODES = ['003', '004'];
const IrBalanceCell = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.payBookingBalance = index.createEvent(this, "payBookingBalance", 7);
    }
    /** Optional caption rendered before the value as `"{label}:"` (used by the mobile card). */
    label;
    /** `block` stacks label, price and button; `inline` lays them out in one row. */
    display = 'block';
    /** Booking financials: drive the price line and, for cancelled direct bookings, the penalty button. */
    financial;
    /** Guest-side financials: `due_amount` drives the balance button for every other booking. */
    guestFinancial;
    /** Booking status code; `003`/`004` mean cancelled. */
    statusCode;
    /** Whether the booking was made direct (not through a channel). Only direct cancellations charge a penalty here. */
    isDirect;
    /** Booking number echoed back in `payBookingBalance`. */
    bookingNumber;
    /** Currency symbol used to format every amount. */
    currencySymbol;
    /**
     * Hide the gross total (arrivals/departures). The price line then shows `0` while
     * `financial.due_amount` is zero, and is hidden otherwise.
     */
    removeBalance;
    /** Date (`YYYY-MM-DD`) the payment is recorded on, e.g. the dashboard's selected day. Defaults to today. */
    paymentDate;
    /**
     * Emitted when the balance button is clicked. Bubbles and crosses shadow roots so the
     * owning page (dashboard, arrivals, departures, booking listing) can open its payment folio.
     * `payment.amount` is always positive; `payment.payment_type.code` is `001` (charge) or `010` (refund).
     */
    payBookingBalance;
    /** A balance amount is actionable only when it is a non-zero, non-null number. */
    hasAmount(value) {
        return value !== null && value !== undefined && value !== 0;
    }
    get recordDate() {
        return this.paymentDate || moment.hooks().format('YYYY-MM-DD');
    }
    get isCancelledDirect() {
        return CANCELLED_STATUS_CODES.includes(this.statusCode) && this.isDirect;
    }
    /** Decides which payment, if any, the button offers. */
    get balanceAction() {
        if (this.isCancelledDirect) {
            const penalty = this.financial.cancelation_penality_as_if_today;
            if (!this.hasAmount(penalty) || !this.hasAmount(this.financial.due_amount)) {
                return null;
            }
            const isRefund = penalty < 0;
            return {
                amount: Math.abs(penalty),
                displayAmount: Math.abs(penalty),
                paymentTypeCode: isRefund ? enums.PayTypes.Refund : enums.PayTypes.Payment,
                label: isRefund ? t.t('Lcz_Refund', { fallback: 'Refund' }) : t.t('Lcz_Charge', { fallback: 'Charge' }),
            };
        }
        const guestDue = this.guestFinancial?.due_amount;
        if (!this.hasAmount(guestDue)) {
            return null;
        }
        return { amount: Math.abs(guestDue), displayAmount: guestDue, paymentTypeCode: enums.PayTypes.Payment };
    }
    emitPayment(action) {
        this.payBookingBalance.emit({
            booking_nbr: this.bookingNumber,
            payment: {
                amount: action.amount,
                currency: calendarData.calendar_data.property.currency,
                date: this.recordDate,
                designation: null,
                payment_method: null,
                payment_type: { code: action.paymentTypeCode, description: null, operation: 'CR' },
                id: -1,
                reference: '',
            },
        });
    }
    renderPriceLine() {
        if (this.removeBalance && this.financial.due_amount !== 0) {
            return null;
        }
        return (index.h("p", { class: "ir-price", style: { fontWeight: '400' } }, number.formatAmount(this.currencySymbol, this.removeBalance ? 0 : this.financial.gross_total)));
    }
    renderBalanceButton() {
        const action = this.balanceAction;
        if (!action) {
            return null;
        }
        return (index.h("ir-custom-button", { onClickHandler: () => this.emitPayment(action), style: { '--ir-c-btn-height': 'fit-content', '--ir-c-btn-padding': '0.25rem', '--ir-c-btn-font-size': '0.725rem' }, size: "s", variant: "danger", appearance: "outlined" }, action.label && index.h("span", null, action.label, " "), index.h("span", { class: "amount" }, number.formatAmount(this.currencySymbol, action.displayAmount))));
    }
    render() {
        if (!this.financial) {
            return index.h(index.Host, null);
        }
        return (index.h(index.Host, null, this.label && index.h("p", { class: "cell-label" }, this.label, ":"), this.renderPriceLine(), index.h("div", { class: "balance_button-container" }, this.renderBalanceButton())));
    }
};
IrBalanceCell.style = irBalanceCellCss();

const irGuestNameCellCss = () => `.sc-ir-guest-name-cell-h{box-sizing:border-box !important}.sc-ir-guest-name-cell-h *.sc-ir-guest-name-cell,.sc-ir-guest-name-cell-h *.sc-ir-guest-name-cell::before,.sc-ir-guest-name-cell-h *.sc-ir-guest-name-cell::after{box-sizing:inherit !important;padding:0;margin:0}[hidden].sc-ir-guest-name-cell{display:none !important}.sc-ir-guest-name-cell-h{display:block;font-size:0.93rem}`;

const IrGuestNameCell = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    name;
    render() {
        return (index.h(index.Host, { key: 'a03ecc135b8af65a037bb155843137adb624b99b' }, this.name.first_name, " ", this.name.last_name));
    }
};
IrGuestNameCell.style = irGuestNameCellCss();

const irUnitCellCss = () => `.sc-ir-unit-cell-h{box-sizing:border-box !important}.sc-ir-unit-cell-h *.sc-ir-unit-cell,.sc-ir-unit-cell-h *.sc-ir-unit-cell::before,.sc-ir-unit-cell-h *.sc-ir-unit-cell::after{box-sizing:inherit !important;padding:0;margin:0}[hidden].sc-ir-unit-cell{display:none !important}.sc-ir-unit-cell-h{display:flex;align-items:center;gap:0.5rem;font-size:0.93rem}`;

const IrUnitCell = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    room;
    showDeparture = false;
    render() {
        return (index.h(index.Host, { key: '21f8ea37f86fe8eeb4e6a35acdc07e8705c5bbb7' }, index.h("p", { key: 'f2bf62318dae8ebd3bb66e4fd359ed09fe88c5c0' }, this.room.roomtype.name), this.room.unit && index.h("ir-unit-tag", { key: '7333b7511a4ade07dbd2852fcd3c62ef7917c62d', unit: this.room.unit.name }), this.showDeparture && this.room?.departure_time?.description && index.h("span", { key: '0b9485479f784d74eaeb7eb9825f33318b2258eb' }, this.room?.departure_time?.description)));
    }
};
IrUnitCell.style = irUnitCellCss();

exports.ir_actions_cell = IrActionsCell;
exports.ir_balance_cell = IrBalanceCell;
exports.ir_guest_name_cell = IrGuestNameCell;
exports.ir_unit_cell = IrUnitCell;
