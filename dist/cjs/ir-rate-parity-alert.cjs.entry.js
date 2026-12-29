'use strict';

var index = require('./index-DHtMR1k2.js');
var moment = require('./moment-CdViwxPQ.js');
var ApiClient = require('./ApiClient-C1DB9gUb.js');
var index$1 = require('./index-Ge12ldMh.js');
var locale_controller = require('./locale.controller-B7WCt55F.js');
var t = require('./t-DoQbzPaU.js');
var utils = require('./utils-DhqQ_UCM.js');
require('./axios-EresIryl.js');
require('./_commonjsHelpers-BJu3ubxk.js');
require('./language-injector-BAyhgjk2.js');
require('./index-CLqkDPTC.js');
require('./commonSchemas-DZjzbV_j.js');
require('./locales.store-CDGGdQYn.js');
require('./language-observer-DKp37LIu.js');
require('./ir-date-DcgU6GRB.js');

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
        index.registerInstance(this, hostRef);
    }
    language = '';
    ticket = '';
    baseUrl;
    isPageLoading = true;
    errorMessage = '';
    alert = null;
    filters = utils.DEFAULT_RATE_PARITY_FILTERS;
    activeTab = 'table';
    selectedItem = null;
    /** Only a Super Admin gets the chart tab. */
    isSuperAdmin = false;
    apiClient = new ApiClient.ApiClient();
    systemService = new index$1.SystemService();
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
                this.systemService.getExposedOtaRateParityAlert({ run_date: moment.hooks().format('YYYY-MM-DD') }),
                locale_controller.LocaleController.load({ language: this.language, tables: locale_controller.SCREEN_TABLES.rateParityAlert }),
            ]);
            this.alert = alert;
        }
        catch (error) {
            console.error('Failed to load rate parity alert', error);
            this.errorMessage = t.t('Lcz_UnableToLoadRateParityAlert', { fallback: 'Unable to load the rate parity alert right now. Please try again.' });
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
            return index.h("ir-loading-screen", null);
        }
        const items = this.alert?.items ?? [];
        const visibleItems = utils.filterRateParityItems(items, this.filters);
        const filterableTable = (index.h("div", { class: "rate-parity-content" }, index.h("ir-rate-parity-alert-filters", { filters: this.filters, countries: utils.getRateParityCountries(items), properties: items, onApplyFilters: this.handleApplyFilters }), index.h("ir-rate-parity-alert-table", { items: visibleItems, onOpenRateParityDetails: this.handleOpenDetails })));
        return (index.h(index.Host, null, index.h("ir-page", { label: t.t('Lcz_RateParityAlert', { fallback: 'Rate Parity Alert' }), description: this.alert?.run_datetime_utc ? utils.formatRateParityCheckDates(this.alert.run_datetime_utc) : undefined }, this.errorMessage && (index.h("wa-callout", { size: "s", appearance: "filled-outlined", variant: "danger" }, this.errorMessage)), this.isSuperAdmin ? (index.h("wa-tab-group", { active: this.activeTab, activation: "manual", "onwa-tab-show": this.handleTabShow }, index.h("wa-tab", { panel: "table" }, t.t('Lcz_Table', { fallback: 'Table' })), index.h("wa-tab", { panel: "chart" }, t.t('Lcz_Chart', { fallback: 'Chart' })), index.h("wa-tab-panel", { name: "table" }, filterableTable), index.h("wa-tab-panel", { name: "chart" }, index.h("ir-rate-parity-alert-chart", { items: items })))) : (filterableTable), index.h("ir-rate-parity-drawer", { open: !!this.selectedItem, item: this.selectedItem, checkedAt: this.alert?.run_datetime_utc, onRateParityDrawerClosed: () => (this.selectedItem = null) }))));
    }
    static get watchers() { return {
        "ticket": [{
                "ticketChanged": 0
            }]
    }; }
};
IrRateParityAlert.style = irRateParityAlertCss();

exports.ir_rate_parity_alert = IrRateParityAlert;
