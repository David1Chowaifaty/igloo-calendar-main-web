import { Booking, OTAManipulations } from "../../../../models/booking.dto";
export declare class IrStatusActivityCell {
    isRequestToCancel: boolean;
    status: Booking['status'];
    /** Pass `modified` from `isBookingModified()` — the single source of truth for this badge. */
    showModifiedBadge: boolean;
    /** Pass `lastManipulation` from `isBookingModified()`; only used for the badge's tooltip. */
    lastManipulation: OTAManipulations;
    bookingNumber: string;
    render(): any;
}
