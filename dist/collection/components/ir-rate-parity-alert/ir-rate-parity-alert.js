import { Host, h } from "@stencil/core";
import moment from "moment";
import ApiClient from "../../models/ApiClient";
import { SystemService } from "../../services/system/index";
import { LocaleController } from "../../services/locale/locale.controller";
import { SCREEN_TABLES } from "../../services/locale/screen-tables";
import { t } from "../../services/locale/t";
import { DEFAULT_RATE_PARITY_FILTERS, filterRateParityItems, getRateParityCountries } from "./utils";
const SUPER_ADMIN_USER_TYPE = '1';
/** Google Hotels rate parity alert: properties whose direct rate is undercut by an OTA. Superadmin / MPO only. */
export class IrRateParityAlert {
    language = '';
    ticket = '';
    baseUrl;
    /** The signed-in user's type: `1` is Super Admin, `4` is MPO. Only a Super Admin gets the chart tab. */
    userTypeCode;
    isPageLoading = true;
    errorMessage = '';
    alert = null;
    filters = DEFAULT_RATE_PARITY_FILTERS;
    activeTab = 'table';
    selectedItem = null;
    apiClient = new ApiClient();
    systemService = new SystemService();
    componentWillLoad() {
        if (this.baseUrl) {
            this.apiClient.setBaseUrl(this.baseUrl);
        }
        if (this.ticket) {
            this.apiClient.setApiClient(this.ticket);
            // Not returned: Stencil would hold the first render (and the loading screen) until the request settles.
            this.initializeApp();
        }
    }
    ticketChanged(newValue, oldValue) {
        if (!newValue || newValue === oldValue) {
            return;
        }
        this.apiClient.setApiClient(newValue);
        this.initializeApp();
    }
    async initializeApp() {
        this.isPageLoading = true;
        this.errorMessage = '';
        try {
            const [alert] = await Promise.all([
                this.systemService.getExposedOtaRateParityAlert({ run_date: moment().format('YYYY-MM-DD') }),
                LocaleController.load({ language: this.language, tables: SCREEN_TABLES.rateParityAlert }),
            ]);
            this.alert = alert;
        }
        catch (error) {
            console.error('Failed to load rate parity alert', error);
            this.errorMessage = t('Lcz_UnableToLoadRateParityAlert', { fallback: 'Unable to load the rate parity alert right now. Please try again.' });
        }
        finally {
            this.isPageLoading = false;
        }
    }
    handleApplyFilters = (e) => {
        e.stopImmediatePropagation();
        e.stopPropagation();
        this.filters = e.detail;
    };
    handleTabShow = (e) => {
        this.activeTab = e.detail.name;
    };
    handleOpenDetails = (e) => {
        e.stopPropagation();
        this.selectedItem = e.detail;
    };
    render() {
        if (this.isPageLoading) {
            return h("ir-loading-screen", null);
        }
        const items = this.alert?.items ?? [];
        const visibleItems = filterRateParityItems(items, this.filters);
        const isSuperAdmin = this.userTypeCode?.toString() === SUPER_ADMIN_USER_TYPE;
        const filterableTable = (h("div", { class: "rate-parity-content" }, h("ir-rate-parity-alert-filters", { filters: this.filters, countries: getRateParityCountries(items), properties: items, onApplyFilters: this.handleApplyFilters }), h("ir-rate-parity-alert-table", { items: visibleItems, onOpenRateParityDetails: this.handleOpenDetails })));
        return (h(Host, null, h("ir-page", { label: t('Lcz_RateParityAlert', { fallback: 'Rate Parity Alert' }) }, this.errorMessage && (h("wa-callout", { size: "s", appearance: "filled-outlined", variant: "danger" }, this.errorMessage)), isSuperAdmin ? (h("wa-tab-group", { active: this.activeTab, activation: "manual", "onwa-tab-show": this.handleTabShow }, h("wa-tab", { panel: "table" }, t('Lcz_Table', { fallback: 'Table' })), h("wa-tab", { panel: "chart" }, t('Lcz_Chart', { fallback: 'Chart' })), h("wa-tab-panel", { name: "table" }, filterableTable), h("wa-tab-panel", { name: "chart" }, h("ir-rate-parity-alert-chart", { items: items })))) : (filterableTable), h("ir-rate-parity-drawer", { open: !!this.selectedItem, item: this.selectedItem, onRateParityDrawerClosed: () => (this.selectedItem = null) }))));
    }
    static get is() { return "ir-rate-parity-alert"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-rate-parity-alert.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-rate-parity-alert.css"]
        };
    }
    static get properties() {
        return {
            "language": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "language",
                "defaultValue": "''"
            },
            "ticket": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "ticket",
                "defaultValue": "''"
            },
            "baseUrl": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "base-url"
            },
            "userTypeCode": {
                "type": "any",
                "mutable": false,
                "complexType": {
                    "original": "string | number",
                    "resolved": "number | string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The signed-in user's type: `1` is Super Admin, `4` is MPO. Only a Super Admin gets the chart tab."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "user-type-code"
            }
        };
    }
    static get states() {
        return {
            "isPageLoading": {},
            "errorMessage": {},
            "alert": {},
            "filters": {},
            "activeTab": {},
            "selectedItem": {}
        };
    }
    static get watchers() {
        return [{
                "propName": "ticket",
                "methodName": "ticketChanged"
            }];
    }
}
