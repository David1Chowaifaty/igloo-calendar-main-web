import { r as registerInstance, h } from './index-Bo8aZu4-.js';
import { A as ApiClient } from './ApiClient-BYbsgUTm.js';
import { P as PropertyService } from './index-BOt3HtKt.js';
import { t } from './t-Dmc_XSjd.js';
import { S as SCREEN_TABLES, L as LocaleController } from './locale.controller-BKrvgDmB.js';
import { L as LanguageSync } from './language-sync-LxbN00PS.js';
import './axios-B50ozOIF.js';
import './_commonjsHelpers-BFTU3MAI.js';
import './language-injector-CNdaG-6c.js';
import './index-DeW5X45W.js';
import './calendar-data-Dj5rodIb.js';
import './locales.store-dGO-4cZS.js';
import './utils-Bn4T9CUN.js';
import './moment-Mki5YqAR.js';
import './booking.dto-Ck0tMxK6.js';
import './type-B558UoTO.js';
import './ir-date-_fYzvoYk.js';
import './language-observer-CHgzsZkY.js';
import './calendar-dates-D3hVfsrC.js';
import './commonSchemas-w7ahfEkC.js';

const irUnbookableRoomsCss = () => `.sc-ir-unbookable-rooms-h{height:100% !important;overflow-y:auto !important}.ir-page__container.sc-ir-unbookable-rooms{height:100%;overflow-y:auto}.unbookable-rooms__content.sc-ir-unbookable-rooms{display:flex;flex-direction:column;gap:1rem}.summary.sc-ir-unbookable-rooms{display:grid;grid-template-columns:repeat(auto-fit, minmax(150px, 1fr));gap:12px}.summary__value.sc-ir-unbookable-rooms{display:block;font-size:1.3rem;font-weight:600}.summary__label.sc-ir-unbookable-rooms{font-size:0.82rem;color:#6a6256}@media (min-width: 1024px){.unbookable-rooms__content.sc-ir-unbookable-rooms{flex-direction:row;align-items:flex-start}}`;

const IrUnbookableRooms = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    language = '';
    ticket = '';
    propertyid;
    mode = 'default';
    //number in months
    period_to_check = 2;
    //number in days
    consecutive_period = 14;
    isLoading = false;
    errorMessage = '';
    unbookableRooms = [];
    allowedProperties = null;
    filters = { period_to_check: 2, consecutive_period: 14, country: 'all' };
    progressFilters = { period_to_check: 2, consecutive_period: 14 };
    isPageLoading = true;
    apiClientService = new ApiClient();
    propertyService = new PropertyService();
    /** Re-runs init when the language changes so server-localized data follows. */
    languageSync = new LanguageSync(SCREEN_TABLES.unbookableRooms, () => this.initializeApp());
    componentWillLoad() {
        this.filters = {
            country: 'all',
            period_to_check: this.normalizePositiveNumber(this.period_to_check, 2),
            consecutive_period: this.normalizePositiveNumber(this.consecutive_period, 14),
        };
        this.progressFilters = { period_to_check: this.filters.period_to_check, consecutive_period: this.filters.consecutive_period };
        if (this.ticket) {
            this.apiClientService.setApiClient(this.ticket);
            this.initializeApp();
        }
    }
    componentDidLoad() {
        this.languageSync.connect();
    }
    disconnectedCallback() {
        this.languageSync.disconnect();
    }
    languageChanged(next, previous) {
        this.languageSync.propChanged(next, previous);
    }
    ticketChanged(newValue, oldValue) {
        if (newValue === oldValue) {
            return;
        }
        this.apiClientService.setApiClient(this.ticket);
        this.initializeApp();
    }
    modeChanged(newValue, oldValue) {
        if (newValue === oldValue) {
            return;
        }
        this.initializeApp();
    }
    propertyIdChanged(newValue, oldValue) {
        if (newValue === oldValue) {
            return;
        }
        if (this.resolveMode() === 'default') {
            this.initializeApp();
        }
    }
    periodToCheckChanged(newValue) {
        this.filters = { ...this.filters, period_to_check: this.normalizePositiveNumber(newValue, this.filters.period_to_check) };
    }
    consecutivePeriodChanged(newValue) {
        this.filters = { ...this.filters, consecutive_period: this.normalizePositiveNumber(newValue, this.filters.consecutive_period) };
    }
    normalizePositiveNumber(value, fallback) {
        const parsed = Number(value);
        if (Number.isFinite(parsed) && parsed > 0) {
            return Math.floor(parsed);
        }
        return fallback;
    }
    resolveMode() {
        return this.mode === 'mpo' ? 'mpo' : 'default';
    }
    async initializeApp() {
        if (!this.ticket) {
            return;
        }
        try {
            this.errorMessage = '';
            this.isLoading = true;
            this.unbookableRooms = [];
            const localeReady = LocaleController.load({ language: this.language, tables: SCREEN_TABLES.unbookableRooms });
            if (this.resolveMode() === 'mpo') {
                this.allowedProperties = await this.propertyService.getExposedAllowedProperties();
            }
            else {
                this.allowedProperties = null;
            }
            await Promise.all([localeReady, this.fetchUnbookableRooms()]);
        }
        catch (error) {
            console.error('Failed to load unbookable rooms', error);
            this.errorMessage = t('Lcz_UnableToLoadUnbookableRooms', { fallback: 'Unable to load unbookable rooms right now. Please try again.' });
        }
        finally {
            this.isLoading = false;
            if (this.isPageLoading) {
                this.isPageLoading = false;
            }
        }
    }
    async fetchUnbookableRooms() {
        const propertyIds = this.getPropertyIds();
        if (!propertyIds.length) {
            this.unbookableRooms = [];
            this.errorMessage =
                this.resolveMode() === 'mpo'
                    ? t('Lcz_NoPropertiesAvailableToCheck', { fallback: 'No properties available to check.' })
                    : t('Lcz_PropertyIdRequiredToLoadUnbookableRooms', { fallback: 'Property ID is required to load unbookable rooms.' });
            return;
        }
        const results = await this.propertyService.fetchUnBookableRooms({
            property_ids: propertyIds,
            period_to_check: this.filters.period_to_check * 30,
            consecutive_period: this.filters.consecutive_period,
        });
        this.unbookableRooms = results ?? [];
    }
    getPropertyIds() {
        if (this.resolveMode() === 'mpo') {
            return this.allowedProperties?.map(property => property.id) ?? [];
        }
        const propertyId = Number(this.propertyid);
        return Number.isFinite(propertyId) && propertyId > 0 ? [propertyId] : [];
    }
    handleFiltersChange = (event) => {
        this.filters = { ...this.filters, ...event.detail };
    };
    handleRefresh = async () => {
        this.isLoading = true;
        this.errorMessage = '';
        try {
            if (this.resolveMode() === 'mpo' && !this.allowedProperties) {
                this.allowedProperties = await this.propertyService.getExposedAllowedProperties();
            }
            await this.fetchUnbookableRooms();
            this.progressFilters = {
                period_to_check: this.filters.period_to_check,
                consecutive_period: this.filters.consecutive_period,
            };
        }
        catch (error) {
            console.error('Failed to refresh unbookable rooms', error);
            this.errorMessage = t('Lcz_UnableToRefreshUnbookableRooms', { fallback: 'Unable to refresh unbookable rooms right now.' });
        }
        finally {
            this.isLoading = false;
        }
    };
    handleFiltersReset = () => {
        this.filters = {
            country: 'all',
            consecutive_period: 14,
            period_to_check: 2,
        };
        this.handleRefresh();
    };
    render() {
        if (this.isPageLoading) {
            return h("ir-loading-screen", null);
        }
        const totalIssues = this.unbookableRooms?.length ?? 0;
        const propertiesWithIssues = new Set(this.unbookableRooms?.map(entry => entry.property_id)).size;
        return (h("ir-page", { label: t('Lcz_AvailabilityAlert', { fallback: 'Availability Alert' }) }, this.mode === 'mpo' && (h("section", { class: "summary", "aria-live": "polite" }, h("ir-metric-card", { icon: 'bed', value: totalIssues, label: t('Lcz_AffectedRoomTypes', { fallback: 'Affected room types' }) }), h("ir-metric-card", { icon: 'hotel', value: propertiesWithIssues, label: t('Lcz_PropertiesImpacted', { fallback: 'Properties impacted' }) }))), h("section", { class: "unbookable-rooms__content" }, h("ir-unbookable-rooms-filters", { mode: this.mode, filters: this.filters, unbookableRooms: this.unbookableRooms, isLoading: this.isLoading, onFiltersChange: this.handleFiltersChange, onFiltersReset: this.handleFiltersReset, onFiltersSave: this.handleRefresh }), h("ir-unbookable-rooms-data", { mode: this.mode, isLoading: this.isLoading, errorMessage: this.errorMessage, unbookableRooms: this.unbookableRooms, allowedProperties: this.allowedProperties, filters: this.filters, progressFilters: this.progressFilters }))));
    }
    static get watchers() { return {
        "language": [{
                "languageChanged": 0
            }],
        "ticket": [{
                "ticketChanged": 0
            }],
        "mode": [{
                "modeChanged": 0
            }],
        "propertyid": [{
                "propertyIdChanged": 0
            }],
        "period_to_check": [{
                "periodToCheckChanged": 0
            }],
        "consecutive_period": [{
                "consecutivePeriodChanged": 0
            }]
    }; }
};
IrUnbookableRooms.style = irUnbookableRoomsCss();

export { IrUnbookableRooms as ir_unbookable_rooms };
