import { EventEmitter } from '../../stencil-public-runtime';
import type { RateParityAlertItem } from "../../services/system/types";
/**
 * Google Hotels rate parity details for one property: the official website rate against the
 * lowest reseller rate. Data-only (no fetching) so it can be reused outside the alert page.
 */
export declare class IrRateParityDrawer {
    open: boolean;
    /** The alert row to display. */
    item: RateParityAlertItem | null;
    /** When the run that produced `item` checked the rates (the alert's `run_datetime_utc`, UTC). Omitted, no dates show. */
    checkedAt?: string;
    el: HTMLElement;
    /** Emitted when the drawer is dismissed. */
    rateParityDrawerClosed: EventEmitter<{
        source: Element;
    }>;
    private handleDrawerHide;
    private formatPrice;
    /** The same Google Hotels search as the property's row in the alert table. */
    private renderGoogleHotelsLink;
    /** A rate in the layout of ir-dashboard's summary cards: the figure beside an icon tile, the label under both. */
    private renderRateCard;
    /** The direct rate first, then the resellers from the cheapest. */
    private renderChannels;
    private renderContent;
    /** A value as a percentage of the highest one, rounded to 2 decimals. */
    private barValue;
    render(): any;
}
