import { EventEmitter } from '../../../../../stencil-public-runtime';
import { ExposedBookingEvent } from "../../../../../models/booking.dto";
/**
 * Side drawer showing a booking's events log (who did what, and when).
 */
export declare class IrEventsLogDrawer {
    hostElement: HTMLIrEventsLogDrawerElement;
    /** Controls whether the drawer is open. */
    open: boolean;
    /** Booking events, rendered in the order received. */
    events: ExposedBookingEvent[];
    /** Emitted when the drawer is dismissed (close button, Escape or light dismiss). */
    eventsLogDrawerClosed: EventEmitter<{
        source: Element;
    }>;
    private handleDrawerHide;
    render(): any;
}
