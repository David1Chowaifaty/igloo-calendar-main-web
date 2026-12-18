import type { AllowedProperties, FetchUnBookableRoomsResult } from "../../../services/property/types";
type UnbookableRoomsMode = 'default' | 'mpo';
type UnbookableRoomsFilters = {
    period_to_check: number;
    consecutive_period: number;
    country: string;
};
export declare class IrUnbookableRoomsData {
    mode: UnbookableRoomsMode;
    isLoading: boolean;
    errorMessage: string;
    unbookableRooms: FetchUnBookableRoomsResult;
    allowedProperties: AllowedProperties;
    filters: UnbookableRoomsFilters;
    progressFilters: {
        period_to_check: number;
        consecutive_period: number;
    };
    propertyNameFilter: string;
    private getPropertyName;
    private getPeriodOffset;
    private getEndDateFormatted;
    /** "2 room types are not bookable for 14 consecutive nights within the next 2 months." — always the filters the results were fetched with. */
    private getSummary;
    private filterProperties;
    render(): any;
}
export {};
