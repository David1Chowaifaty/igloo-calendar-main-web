import { EventEmitter } from '../../../stencil-public-runtime';
import { type RateParityFilters } from '../utils';
/** Same structure as ir-sales-by-channel-filters: edit locally, emit on Apply / Reset. */
export declare class IrRateParityAlertFilters {
    baseFilters: RateParityFilters;
    /** Properties to offer, as `{ id: ac_id, name }`. */
    properties: {
        id: number;
        name: string;
    }[];
    /** Countries to offer, already sorted. */
    countries: string[];
    filters: RateParityFilters;
    applyFilters: EventEmitter<RateParityFilters>;
    componentWillLoad(): void;
    private updateFilter;
    private applyFiltersEvt;
    private resetFilters;
    render(): any;
}
