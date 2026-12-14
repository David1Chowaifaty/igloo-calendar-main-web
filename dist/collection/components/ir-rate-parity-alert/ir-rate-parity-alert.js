import { Host, h } from "@stencil/core";
import ApiClient from "../../models/ApiClient";
import { SystemService } from "../../services/system/index";
import { LocaleController } from "../../services/locale/locale.controller";
import { SCREEN_TABLES } from "../../services/locale/screen-tables";
import { t } from "../../services/locale/t";
import { RATE_PARITY_FALLBACK_DATA } from "./fallback-data";
import { DEFAULT_RATE_PARITY_FILTERS, filterRateParityItems, getRateParityCountries } from "./utils";
/** Google Hotels rate parity alert: properties whose direct rate is undercut by an OTA. Superadmin / MPO only. */
export class IrRateParityAlert {
    language = '';
    ticket = '';
    baseUrl;
    isPageLoading = true;
    errorMessage = '';
    alert = null;
    filters = DEFAULT_RATE_PARITY_FILTERS;
    selectedItem = null;
    apiClient = new ApiClient();
    systemService = new SystemService();
    componentWillLoad() {
        if (this.baseUrl) {
            this.apiClient.setBaseUrl(this.baseUrl);
        }
        if (this.ticket) {
            this.apiClient.setApiClient(this.ticket);
            return this.initializeApp();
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
                this.systemService.getExposedOtaRateParityAlert(),
                LocaleController.load({ language: this.language, tables: SCREEN_TABLES.rateParityAlert }),
            ]);
            // TEMPORARY: show the spec's sample data until the endpoint returns real results.
            this.alert = alert?.items?.length ? alert : RATE_PARITY_FALLBACK_DATA;
        }
        catch (error) {
            console.error('Failed to load rate parity alert', error);
            // TEMPORARY: fall back to the spec's sample data instead of the error message while the endpoint is not live.
            console.warn('[ir-rate-parity-alert] Showing temporary fallback data.');
            this.alert = RATE_PARITY_FALLBACK_DATA;
            // this.errorMessage = t('Lcz_UnableToLoadRateParityAlert', { fallback: 'Unable to load the rate parity alert right now. Please try again.' });
        }
        finally {
            this.isPageLoading = false;
        }
    }
    handleApplyFilters = (e) => {
        e.stopImmediatePropagation();
        e.stopPropagation();
        this.filters = { ...e.detail };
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
        return (h(Host, null, h("ir-page", { label: t('Lcz_RateParityAlert', { fallback: 'Rate Parity Alert' }) }, this.errorMessage && (h("wa-callout", { size: "s", appearance: "filled-outlined", variant: "danger" }, this.errorMessage)), h("div", { class: "rate-parity-content-row" }, h("ir-rate-parity-alert-filters", { baseFilters: DEFAULT_RATE_PARITY_FILTERS, properties: items.map(item => ({ id: item.ac_id, name: item.property_name })), countries: getRateParityCountries(items), onApplyFilters: this.handleApplyFilters }), h("ir-rate-parity-alert-table", { class: "rate-parity-table-card", items: visibleItems, onOpenRateParityDetails: this.handleOpenDetails })), h("ir-rate-parity-drawer", { open: !!this.selectedItem, item: this.selectedItem, onRateParityDrawerClosed: () => (this.selectedItem = null) }))));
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
            }
        };
    }
    static get states() {
        return {
            "isPageLoading": {},
            "errorMessage": {},
            "alert": {},
            "filters": {},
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
