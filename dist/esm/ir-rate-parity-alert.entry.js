import { r as registerInstance, h, H as Host } from './index-Bo8aZu4-.js';
import { h as hooks } from './moment-Mki5YqAR.js';
import { A as ApiClient } from './ApiClient-BYbsgUTm.js';
import { S as SystemService } from './index-DmketbFR.js';
import { L as LocaleController, S as SCREEN_TABLES } from './locale.controller-BKrvgDmB.js';
import { t } from './t-Dmc_XSjd.js';
import { D as DEFAULT_RATE_PARITY_FILTERS, f as filterRateParityItems, g as getRateParityCountries, a as formatRateParityCheckDates } from './utils-OlY2JxeY.js';
import './axios-B50ozOIF.js';
import './_commonjsHelpers-BFTU3MAI.js';
import './language-injector-CNdaG-6c.js';
import './index-DeW5X45W.js';
import './commonSchemas-w7ahfEkC.js';
import './locales.store-dGO-4cZS.js';
import './language-observer-CHgzsZkY.js';
import './ir-date-_fYzvoYk.js';

const irRateParityAlertCss = () => `.sc-ir-rate-parity-alert-h{display:block}.rate-parity-content.sc-ir-rate-parity-alert{display:flex;flex-direction:column;gap:var(--wa-space-m, 1rem)}`;

const SUPER_ADMIN_USER_TYPE = '1';
/** Whether the signed-in user, which login leaves in local storage, is a Super Admin. Missing or unreadable means no. */
function isStoredUserSuperAdmin() {
    try {
        return JSON.parse(localStorage.getItem('UserInfo_b'))?.USER_TYPE_CODE?.toString() === SUPER_ADMIN_USER_TYPE;
    }
    catch {
        return false;
    }
}
const IrRateParityAlert = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    language = '';
    ticket = '';
    baseUrl;
    isPageLoading = true;
    errorMessage = '';
    alert = null;
    filters = DEFAULT_RATE_PARITY_FILTERS;
    activeTab = 'table';
    selectedItem = null;
    /** Only a Super Admin gets the chart tab. */
    isSuperAdmin = false;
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
        this.isSuperAdmin = isStoredUserSuperAdmin();
        try {
            const [alert] = await Promise.all([
                this.systemService.getExposedOtaRateParityAlert({ run_date: hooks().format('YYYY-MM-DD') }),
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
        const filterableTable = (h("div", { class: "rate-parity-content" }, h("ir-rate-parity-alert-filters", { filters: this.filters, countries: getRateParityCountries(items), properties: items, onApplyFilters: this.handleApplyFilters }), h("ir-rate-parity-alert-table", { items: visibleItems, onOpenRateParityDetails: this.handleOpenDetails })));
        return (h(Host, null, h("ir-page", { label: t('Lcz_RateParityAlert', { fallback: 'Rate Parity Alert' }), description: this.alert?.run_datetime_utc ? formatRateParityCheckDates(this.alert.run_datetime_utc) : undefined }, this.errorMessage && (h("wa-callout", { size: "s", appearance: "filled-outlined", variant: "danger" }, this.errorMessage)), this.isSuperAdmin ? (h("wa-tab-group", { active: this.activeTab, activation: "manual", "onwa-tab-show": this.handleTabShow }, h("wa-tab", { panel: "table" }, t('Lcz_Table', { fallback: 'Table' })), h("wa-tab", { panel: "chart" }, t('Lcz_Chart', { fallback: 'Chart' })), h("wa-tab-panel", { name: "table" }, filterableTable), h("wa-tab-panel", { name: "chart" }, h("ir-rate-parity-alert-chart", { items: items })))) : (filterableTable), h("ir-rate-parity-drawer", { open: !!this.selectedItem, item: this.selectedItem, checkedAt: this.alert?.run_datetime_utc, onRateParityDrawerClosed: () => (this.selectedItem = null) }))));
    }
    static get watchers() { return {
        "ticket": [{
                "ticketChanged": 0
            }]
    }; }
};
IrRateParityAlert.style = irRateParityAlertCss();

export { IrRateParityAlert as ir_rate_parity_alert };
