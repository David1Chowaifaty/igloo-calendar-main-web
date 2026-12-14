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
    el: HTMLElement;
    /** Emitted when the drawer is dismissed. */
    rateParityDrawerClosed: EventEmitter<{
        source: Element;
    }>;
    private handleDrawerHide;
    private formatPrice;
    private renderContent;
    /** Progress value: the price as a share of the highest channel price, rounded to 2 decimals. */
    private barValue;
    render(): any;
}
