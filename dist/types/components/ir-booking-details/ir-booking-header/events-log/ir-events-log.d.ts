import { ExposedBookingEvent } from "../../../../models/booking.dto";
export declare class IrEventsLog {
    /** Booking events, rendered in the order received. */
    events: ExposedBookingEvent[];
    render(): any;
}
