import { EventEmitter } from '../../../stencil-public-runtime';
import type { RateParityAlertItem } from "../../../services/system/types";
import { type RateParityFilters } from '../utils';
/** Filter bar above the table, same structure as ir-city-ledger-folio-filters: edit locally, emit on Search or when a property is picked. */
export declare class IrRateParityAlertFilters {
    /** The filters currently applied to the table. */
    filters: RateParityFilters;
    /** Countries to offer, already sorted. */
    countries: string[];
    /** Properties to suggest in the search box. */
    properties: RateParityAlertItem[];
    /** What the user has entered but not necessarily searched for yet. */
    draft: RateParityFilters;
    /** Emitted when the user presses Search or Enter, picks a suggested property, or clears the search box. */
    applyFilters: EventEmitter<RateParityFilters>;
    componentWillLoad(): void;
    filtersChanged(newValue: RateParityFilters): void;
    private updateDraft;
    private applyDraft;
    /** Typing waits for Search; emptying the box applies right away so the table is not left filtered by a search that is gone. */
    private handleSearchText;
    private handlePropertyPicked;
    /** Properties in the chosen country, A→Z. The autocomplete narrows them down as the user types. */
    private get suggestions();
    /**
     * ir-autocomplete is shadow DOM, so its inner input is not part of the form and Enter would not submit it (same as ir-auth).
     * While a suggestion is highlighted, the autocomplete keeps Enter for itself to pick it.
     */
    private handleKeyDown;
    render(): any;
}
