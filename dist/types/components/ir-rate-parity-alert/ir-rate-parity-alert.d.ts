import type { RateParityAlert, RateParityAlertItem } from "../../services/system/types";
import { type RateParityFilters } from './utils';
type RateParityTab = 'table' | 'chart';
/** Google Hotels rate parity alert: properties whose direct rate is undercut by an OTA. Superadmin / MPO only. */
export declare class IrRateParityAlert {
    language: string;
    ticket: string;
    baseUrl: string;
    /** The signed-in user's type: `1` is Super Admin, `4` is MPO. Only a Super Admin gets the chart tab. */
    userTypeCode: string | number;
    isPageLoading: boolean;
    errorMessage: string;
    alert: RateParityAlert | null;
    filters: RateParityFilters;
    activeTab: RateParityTab;
    selectedItem: RateParityAlertItem | null;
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
