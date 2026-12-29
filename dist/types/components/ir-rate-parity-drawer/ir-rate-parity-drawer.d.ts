import { EventEmitter } from '../../stencil-public-runtime';
import type { RateParityAlertItem } from "../../services/system/types";
/**
 * Google Hotels rate parity details for one property: the official website rate against the
 * lowest reseller rate, and the smart discount that closes the gap. The rates come in as `item`; only the smart discount
 * loads and saves by itself, with the ticket its host already set.
 */
export declare class IrRateParityDrawer {
    open: boolean;
    /** The alert row to display. */
    item: RateParityAlertItem | null;
    /** When the run that produced `item` checked the rates (the alert's `run_datetime_utc`, UTC). Omitted, no dates show. */
    checkedAt?: string;
    /** Whether the smart discount has loaded, so there is something to save. */
    canSave: boolean;
    isSaving: boolean;
    el: HTMLElement;
    /** Emitted when the drawer is dismissed. */
    rateParityDrawerClosed: EventEmitter<{
        source: Element;
    }>;
    private smartDiscount;
    /** Each opening loads the smart discount again. */
    handleOpenChange(): void;
    private handleDrawerHide;
    private close;
    /** Closes once saved, as the other drawers do; stays open when something needs correcting or failed. */
    private saveSmartDiscount;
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
