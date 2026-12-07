import calendar_data from "../../../../stores/calendar-data";
import { formatAmount } from "../../../../utils/utils";
import { Host, h } from "@stencil/core";
import moment from "moment";
import { t } from "../../../../services/locale/t";
import { PayTypes } from "../../../../types/enums";
/** Booking status codes for cancelled bookings, whose actionable balance is the cancellation penalty. */
const CANCELLED_STATUS_CODES = ['003', '004'];
/**
 * Table cell showing a booking's total and, when something is payable, a one-click button
 * that asks the host page to open the payment folio pre-filled for that amount.
 *
 * See `readme.md` for the full decision table.
 */
export class IrBalanceCell {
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
        return this.paymentDate || moment().format('YYYY-MM-DD');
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
                paymentTypeCode: isRefund ? PayTypes.Refund : PayTypes.Payment,
                label: isRefund ? t('Lcz_Refund', { fallback: 'Refund' }) : t('Lcz_Charge', { fallback: 'Charge' }),
            };
        }
        const guestDue = this.guestFinancial?.due_amount;
        if (!this.hasAmount(guestDue)) {
            return null;
        }
        return { amount: Math.abs(guestDue), displayAmount: guestDue, paymentTypeCode: PayTypes.Payment };
    }
    emitPayment(action) {
        this.payBookingBalance.emit({
            booking_nbr: this.bookingNumber,
            payment: {
                amount: action.amount,
                currency: calendar_data.property.currency,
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
        return (h("p", { class: "ir-price", style: { fontWeight: '400' } }, formatAmount(this.currencySymbol, this.removeBalance ? 0 : this.financial.gross_total)));
    }
    renderBalanceButton() {
        const action = this.balanceAction;
        if (!action) {
            return null;
        }
        return (h("ir-custom-button", { onClickHandler: () => this.emitPayment(action), style: { '--ir-c-btn-height': 'fit-content', '--ir-c-btn-padding': '0.25rem', '--ir-c-btn-font-size': '0.725rem' }, size: "s", variant: "danger", appearance: "outlined" }, action.label && h("span", null, action.label, " "), h("span", { class: "amount" }, formatAmount(this.currencySymbol, action.displayAmount))));
    }
    render() {
        if (!this.financial) {
            return h(Host, null);
        }
        return (h(Host, null, this.label && h("p", { class: "cell-label" }, this.label, ":"), this.renderPriceLine(), h("div", { class: "balance_button-container" }, this.renderBalanceButton())));
    }
    static get is() { return "ir-balance-cell"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-balance-cell.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-balance-cell.css"]
        };
    }
    static get properties() {
        return {
            "label": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Optional caption rendered before the value as `\"{label}:\"` (used by the mobile card)."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "label"
            },
            "display": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "'inline' | 'block'",
                    "resolved": "\"block\" | \"inline\"",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "`block` stacks label, price and button; `inline` lays them out in one row."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "display",
                "defaultValue": "'block'"
            },
            "financial": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "Booking['financial']",
                    "resolved": "IFinancial",
                    "references": {
                        "Booking": {
                            "location": "import",
                            "path": "@/models/booking.dto",
                            "id": "src/models/booking.dto.ts::Booking",
                            "referenceLocation": "Booking"
                        }
                    }
                },
                "required": true,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Booking financials: drive the price line and, for cancelled direct bookings, the penalty button."
                },
                "getter": false,
                "setter": false
            },
            "guestFinancial": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "Booking['guest_financial']",
                    "resolved": "IFinancial",
                    "references": {
                        "Booking": {
                            "location": "import",
                            "path": "@/models/booking.dto",
                            "id": "src/models/booking.dto.ts::Booking",
                            "referenceLocation": "Booking"
                        }
                    }
                },
                "required": true,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Guest-side financials: `due_amount` drives the balance button for every other booking."
                },
                "getter": false,
                "setter": false
            },
            "statusCode": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": true,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Booking status code; `003`/`004` mean cancelled."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "status-code"
            },
            "isDirect": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": true,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Whether the booking was made direct (not through a channel). Only direct cancellations charge a penalty here."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "is-direct"
            },
            "bookingNumber": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": true,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Booking number echoed back in `payBookingBalance`."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "booking-number"
            },
            "currencySymbol": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": true,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Currency symbol used to format every amount."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "currency-symbol"
            },
            "removeBalance": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Hide the gross total (arrivals/departures). The price line then shows `0` while\n`financial.due_amount` is zero, and is hidden otherwise."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "remove-balance"
            },
            "paymentDate": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Date (`YYYY-MM-DD`) the payment is recorded on, e.g. the dashboard's selected day. Defaults to today."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "payment-date"
            }
        };
    }
    static get events() {
        return [{
                "method": "payBookingBalance",
                "name": "payBookingBalance",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the balance button is clicked. Bubbles and crosses shadow roots so the\nowning page (dashboard, arrivals, departures, booking listing) can open its payment folio.\n`payment.amount` is always positive; `payment.payment_type.code` is `001` (charge) or `010` (refund)."
                },
                "complexType": {
                    "original": "{ booking_nbr: string; payment: Payment }",
                    "resolved": "{ booking_nbr: string; payment: Payment; }",
                    "references": {
                        "Payment": {
                            "location": "import",
                            "path": "@/components/ir-booking-details/types",
                            "id": "src/components/ir-booking-details/types.ts::Payment",
                            "referenceLocation": "Payment"
                        }
                    }
                }
            }];
    }
}
