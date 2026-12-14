import { EventEmitter } from '../../../stencil-public-runtime';
import type { RateParityAlertItem } from "../../../services/system/types";
export declare class IrRateParityAlertTable {
    /** Rows to show, already filtered and sorted by the caller. */
    items: RateParityAlertItem[];
    /** Emitted when the user asks for a row's channel-level details. */
    openRateParityDetails: EventEmitter<RateParityAlertItem>;
    private renderRow;
    render(): any;
}
