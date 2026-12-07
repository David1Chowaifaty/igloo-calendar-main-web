import { Payment } from "../../../ir-booking-details/types";
import { Booking } from "../../../../models/booking.dto";
import { EventEmitter } from '../../../../stencil-public-runtime';
/**
 * Table cell showing a booking's total and, when something is payable, a one-click button
 * that asks the host page to open the payment folio pre-filled for that amount.
 *
 * See `readme.md` for the full decision table.
 */
export declare class IrBalanceCell {
    /** Optional caption rendered before the value as `"{label}:"` (used by the mobile card). */
    label: string;
    /** `block` stacks label, price and button; `inline` lays them out in one row. */
    display: 'inline' | 'block';
    /** Booking financials: drive the price line and, for cancelled direct bookings, the penalty button. */
    financial: Booking['financial'];
    /** Guest-side financials: `due_amount` drives the balance button for every other booking. */
    guestFinancial: Booking['guest_financial'];
    /** Booking status code; `003`/`004` mean cancelled. */
    statusCode: string;
    /** Whether the booking was made direct (not through a channel). Only direct cancellations charge a penalty here. */
    isDirect: boolean;
    /** Booking number echoed back in `payBookingBalance`. */
    bookingNumber: string;
    /** Currency symbol used to format every amount. */
    currencySymbol: string;
    /**
     * Hide the gross total (arrivals/departures). The price line then shows `0` while
     * `financial.due_amount` is zero, and is hidden otherwise.
     */
    removeBalance: boolean;
    /** Date (`YYYY-MM-DD`) the payment is recorded on, e.g. the dashboard's selected day. Defaults to today. */
    paymentDate: string;
    /**
     * Emitted when the balance button is clicked. Bubbles and crosses shadow roots so the
     * owning page (dashboard, arrivals, departures, booking listing) can open its payment folio.
     * `payment.amount` is always positive; `payment.payment_type.code` is `001` (charge) or `010` (refund).
     */
    payBookingBalance: EventEmitter<{
        booking_nbr: string;
        payment: Payment;
    }>;
    /** A balance amount is actionable only when it is a non-zero, non-null number. */
    private hasAmount;
    private get recordDate();
    private get isCancelledDirect();
    /** Decides which payment, if any, the button offers. */
    private get balanceAction();
    private emitPayment;
    private renderPriceLine;
    private renderBalanceButton;
    render(): any;
}
