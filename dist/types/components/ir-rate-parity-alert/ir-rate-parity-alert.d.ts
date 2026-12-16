import type { RateParityAlert, RateParityAlertItem } from "../../services/system/types";
import { type RateParityFilters } from './utils';
type RateParityTab = 'table' | 'chart';
/** Google Hotels rate parity alert: properties whose direct rate is undercut by an OTA. Superadmin / MPO only. */
export declare class IrRateParityAlert {
    language: string;
    ticket: string;
    baseUrl: string;
    isPageLoading: boolean;
    errorMessage: string;
    alert: RateParityAlert | null;
    filters: RateParityFilters;
    activeTab: RateParityTab;
    selectedItem: RateParityAlertItem | null;
    /** Only a Super Admin gets the chart tab. */
    isSuperAdmin: boolean;
    private apiClient;
    private systemService;
    componentWillLoad(): void;
    ticketChanged(newValue: string, oldValue: string): void;
    private initializeApp;
    private handleApplyFilters;
    private handleTabShow;
    private handleOpenDetails;
    render(): any;
}
export {};
