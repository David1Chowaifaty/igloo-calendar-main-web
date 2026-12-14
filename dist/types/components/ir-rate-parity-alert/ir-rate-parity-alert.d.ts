import type { RateParityAlert, RateParityAlertItem } from "../../services/system/types";
import { type RateParityFilters } from './utils';
/** Google Hotels rate parity alert: properties whose direct rate is undercut by an OTA. Superadmin / MPO only. */
export declare class IrRateParityAlert {
    language: string;
    ticket: string;
    baseUrl: string;
    isPageLoading: boolean;
    errorMessage: string;
    alert: RateParityAlert | null;
    filters: RateParityFilters;
    selectedItem: RateParityAlertItem | null;
    private apiClient;
    private systemService;
    componentWillLoad(): Promise<void>;
    ticketChanged(newValue: string, oldValue: string): void;
    private initializeApp;
    private handleApplyFilters;
    private handleOpenDetails;
    render(): any;
}
