'use strict';

var index = require('./index-CHsnZg7P.js');
var moment = require('./moment-CdViwxPQ.js');
var utils = require('./utils-D23jlVKn.js');
var ApiClient = require('./ApiClient-C1DB9gUb.js');
var index$1 = require('./index-DDzMM_GH.js');
var languageSync = require('./language-sync-DDCaTeOs.js');
var locale_controller = require('./locale.controller-Cohk9iE0.js');
var t = require('./t-BjwWTtFs.js');
var pageServices_store = require('./page-services.store-Dfu0Le9F.js');
var number = require('./number-BMeGhS9u.js');
require('./ir-date-C4wcNX1u.js');
require('./locales.store-B2fFyTsA.js');
require('./language-observer-DKp37LIu.js');
require('./_commonjsHelpers-BJu3ubxk.js');
require('./axios-EresIryl.js');
require('./language-injector-BAyhgjk2.js');
require('./index-CLqkDPTC.js');
require('./commonSchemas-BgpGBqQN.js');

const COOKIE_PREFIX = 'ir_rate_parity_dismissed_';
/** Whether the hotel hid the property's rate parity alert until the next run (the cookie expires when that run starts). */
function isRateParityAlertDismissed(propertyId) {
    const name = `${COOKIE_PREFIX}${propertyId}`;
    return document.cookie.split(';').some(cookie => cookie.trim().split('=')[0] === name);
}
/** Hides the property's rate parity alert, on every PMS page, until the next Thursday run. */
function dismissRateParityAlertUntilNextRun(propertyId, now = new Date()) {
    document.cookie = `${COOKIE_PREFIX}${propertyId}=1; expires=${utils.nextRateParityRun(now).toUTCString()}; path=/; SameSite=Lax`;
}

const STORAGE_PREFIX = 'ir_rate_parity_';
const DAY_MS = 24 * 60 * 60 * 1000;
/**
 * The property's rates kept in this tab, or null when there are none, they can't be read, they were stored `maxAgeDays`
 * ago or more, or a newer run is due. The newer run counts from the run they came from, not from when they were stored:
 * last week's rates, read on a Thursday before the new run lands, are already out of date.
 */
function readStoredRateParity(propertyId, maxAgeDays, now = new Date()) {
    try {
        const rates = JSON.parse(sessionStorage.getItem(`${STORAGE_PREFIX}${propertyId}`));
        const isLatestRun = !!rates?.runDate && now < utils.nextRateParityRun(moment.hooks(rates.runDate, 'YYYY-MM-DD').toDate());
        return isLatestRun && now.getTime() < rates.storedAt + maxAgeDays * DAY_MS ? rates : null;
    }
    catch {
        return null;
    }
}
/** Keeps the property's rates in this tab. When session storage is full or blocked, the next visit asks the server again. */
function storeRateParity(propertyId, rates) {
    try {
        sessionStorage.setItem(`${STORAGE_PREFIX}${propertyId}`, JSON.stringify({ ...rates, storedAt: Date.now() }));
    }
    catch (error) {
        console.error('Failed to store the rate parity', error);
    }
}

const irRateParityBannerCss = () => `.dashboard-alert{flex:0 1 auto;min-inline-size:0;max-inline-size:100%;padding-block:var(--wa-space-xs);cursor:pointer}.dashboard-alert::part(message){overflow:visible;overflow-wrap:anywhere}.dashboard-alert__row{display:flex;align-items:center;gap:var(--wa-space-m)}.dashboard-alert__content{display:flex;flex:1 1 auto;flex-wrap:wrap;align-items:baseline;gap:var(--wa-space-3xs) var(--wa-space-m);min-inline-size:0}.dashboard-alert__title{font-weight:var(--wa-font-weight-bold)}.dashboard-alert__label{color:var(--wa-color-danger-on-quiet);letter-spacing:0.02em}.dashboard-alert__figure{color:var(--wa-color-danger-on-quiet);font-variant-numeric:tabular-nums}.dashboard-alert__actions{display:flex;flex:none;align-items:center;gap:var(--wa-space-2xs)}.dashboard-alert__arrow{--nudge:var(--wa-space-2xs);transition:translate 200ms var(--ease-out)}.dashboard-alert__arrow:dir(rtl){--nudge:calc(-1 * var(--wa-space-2xs))}@media (hover: hover) and (prefers-reduced-motion: no-preference){.dashboard-alert:hover:not(:has(.dashboard-alert__dismiss:hover)) .dashboard-alert__arrow{translate:var(--nudge) 0}}@media (max-width: 767.98px){.dashboard-alert{padding-block:var(--wa-space-s)}.dashboard-alert::part(icon){align-items:flex-start}.dashboard-alert__row{align-items:flex-start;gap:var(--wa-space-s)}}:host{--ease-out:cubic-bezier(0.23, 1, 0.32, 1);display:block;min-inline-size:0}:host(.is-hidden){position:absolute}.rate-parity-banner__alarm{transform-origin:50% 85%}.rate-parity-banner{--sheen-from:100%;--sheen-to:0%}.rate-parity-banner:dir(rtl){--sheen-from:0%;--sheen-to:100%}@media (prefers-reduced-motion: no-preference){.rate-parity-banner{background-image:linear-gradient(105deg, transparent 38%, color-mix(in oklab, var(--wa-color-danger-fill-loud) 22%, transparent) 50%, transparent 62%);background-repeat:no-repeat;background-size:300% 100%;background-position:var(--sheen-from) 0;animation:rate-parity-enter 320ms var(--ease-out) both,       rate-parity-sheen 2.5s 400ms infinite}.rate-parity-banner__alarm{animation:rate-parity-alarm 2.5s ease-in-out 400ms infinite}.rate-parity-banner:is(:hover,:focus-within){animation:rate-parity-enter 320ms var(--ease-out) both}.rate-parity-banner:is(:hover,:focus-within) .rate-parity-banner__alarm{animation:none}}@keyframes rate-parity-sheen{0%{background-position:var(--sheen-from) 0;animation-timing-function:cubic-bezier(0.77, 0, 0.175, 1)}25%,100%{background-position:var(--sheen-to) 0}}@keyframes rate-parity-enter{from{opacity:0;translate:0 -0.375rem}}@keyframes rate-parity-alarm{0%,18%,100%{rotate:0deg}3%{rotate:-14deg}6%{rotate:12deg}9%{rotate:-10deg}12%{rotate:7deg}15%{rotate:-3deg}}.rate-parity-banner__open{--ir-c-btn-font-size:inherit;display:inline-block}.rate-parity-banner__open .ir__custom-button{font-size:inherit}.rate-parity-dismiss__text{margin:0}.rate-parity-dismiss__actions{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:var(--wa-space-s)}.ir-flip-rtl:dir(rtl){scale:-1 1}`;

/** Requests on their way, so banners that need the same rates at the same time share one. */
const pendingRates = new Map();
const IrRateParityBanner = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.rateParityBannerVisibilityChange = index.createEvent(this, "rateParityBannerVisibilityChange", 7);
    }
    get el() { return index.getElement(this); }
    /** Authentication token issued by the PMS backend. */
    ticket;
    /** ID of the property (hotel) to check. */
    propertyid;
    /** Two-letter language code used for translations and API locale. */
    language = '';
    /** API base URL override. */
    baseurl;
    /** How many days the property's rates stay in session storage once stored. The next Thursday run ends them sooner. */
    cacheDays = 5;
    /** The alert's size: its text, padding, icons and buttons. */
    size = 's';
    /** The property's row in the latest rate parity run, when an OTA undercuts its direct rate; null otherwise. */
    item = null;
    /** When that run checked the rates (`run_datetime_utc`); the drawer shows it with the next check. */
    checkedAt = null;
    isDrawerOpen = false;
    isDismissOpen = false;
    /** Hidden "for now": until the page reloads. */
    isHiddenForNow = false;
    /** Emitted with `true` when the alert appears and `false` when it goes away, so the host page can make room for it. */
    rateParityBannerVisibilityChange;
    apiClient = new ApiClient.ApiClient();
    systemService = new index$1.SystemService();
    /** Only passes `language` on, to switch the strings. The rates don't depend on the language, so it isn't connected to reload them. */
    languageSync = new languageSync.LanguageSync(locale_controller.SCREEN_TABLES.rateParityBanner, () => { });
    /** Drops a response that lands after a newer load started. */
    loadSeq = 0;
    wasVisible = false;
    /** Set once rendered: the interceptor must be on the page before the first request, and props set earlier are read then. */
    isReady = false;
    connectedCallback() {
        pageServices_store.connectStandIn(this.el);
    }
    componentWillLoad() {
        if (this.baseurl) {
            this.apiClient.setBaseUrl(this.baseurl);
        }
    }
    componentDidLoad() {
        this.isReady = true;
        this.load();
    }
    componentDidRender() {
        const isVisible = this.isVisible;
        if (isVisible !== this.wasVisible) {
            this.wasVisible = isVisible;
            this.rateParityBannerVisibilityChange.emit(isVisible);
        }
    }
    disconnectedCallback() {
        pageServices_store.disconnectStandIn(this.el);
    }
    ticketChanged(next, previous) {
        if (next !== previous) {
            this.load();
        }
    }
    propertyChanged(next, previous) {
        if (next !== previous) {
            this.item = null;
            this.isHiddenForNow = false;
            this.isDrawerOpen = false;
            this.isDismissOpen = false;
            this.load();
        }
    }
    languageChanged(next, previous) {
        this.languageSync.propChanged(next, previous);
    }
    /** Finds the property in the latest rate parity run; the run only lists properties an OTA undercuts. Shows nothing until it lands, or if it fails. */
    async load() {
        const seq = ++this.loadSeq;
        const { ticket, propertyid } = this;
        if (!this.isReady || !ticket || !propertyid || isRateParityAlertDismissed(propertyid)) {
            return;
        }
        const stored = readStoredRateParity(propertyid, this.cacheDays);
        if (stored && !stored.item) {
            this.item = null;
            return;
        }
        this.apiClient.setApiClient(ticket);
        try {
            const [, rates] = await Promise.all([
                // Every string has an English fallback, so the alert shows without them too.
                locale_controller.LocaleController.load({ language: this.language, tables: locale_controller.SCREEN_TABLES.rateParityBanner }).catch(error => console.error('Failed to load the rate parity strings', error)),
                stored ?? this.fetchRates(ticket, propertyid),
            ]);
            if (seq === this.loadSeq) {
                this.item = rates.item;
                this.checkedAt = rates.checkedAt;
            }
        }
        catch (error) {
            console.error('Failed to load the rate parity alert', error);
        }
    }
    /** The property's rates from the server, joining a request already on its way with the same ticket. */
    fetchRates(ticket, propertyid) {
        const key = `${ticket}:${propertyid}`;
        if (!pendingRates.has(key)) {
            pendingRates.set(key, this.requestRates(propertyid).finally(() => pendingRates.delete(key)));
        }
        return pendingRates.get(key);
    }
    /** Asks the server for the property's rates in the latest run, and keeps them for the next visits in this tab. */
    async requestRates(propertyid) {
        const alert = await this.systemService.getExposedOtaRateParityAlert({ specific_property_id: propertyid });
        const rates = {
            item: alert?.items?.find(item => item.ac_id === propertyid) ?? null,
            checkedAt: alert?.run_datetime_utc ?? null,
            runDate: alert?.run_date ?? null,
        };
        storeRateParity(propertyid, rates);
        return rates;
    }
    /** Wraps the first `figure` in a translated sentence in a highlight; the sentence as is when the translation leaves it out. */
    emphasize(sentence, figure) {
        const at = sentence.indexOf(figure);
        if (at === -1) {
            return sentence;
        }
        return [sentence.slice(0, at), index.h("span", { class: "dashboard-alert__figure" }, figure), sentence.slice(at + figure.length)];
    }
    /** Whether the alert shows: the latest run lists the property and the hotel hasn't hidden it. */
    get isVisible() {
        return !!this.item && !this.isHiddenForNow && !isRateParityAlertDismissed(this.propertyid);
    }
    /** Hides the alert on this page; `untilNextRun` also keeps it hidden on later visits until the next Thursday run. */
    hide({ untilNextRun }) {
        if (untilNextRun) {
            dismissRateParityAlertUntilNextRun(this.propertyid);
        }
        this.isHiddenForNow = true;
        this.isDismissOpen = false;
    }
    /**
     * A click anywhere on the alert does what its arrow does. Clicks on the arrow or the X are left to those buttons, so
     * the arrow doesn't act twice and hiding the alert doesn't also open it.
     */
    handleBannerClick = (e) => {
        if (e.target.closest('ir-custom-button')) {
            return;
        }
        this.isDrawerOpen = true;
    };
    renderBanner() {
        const gap = number.formatPercent(this.item.pct_higher, { maximumFractionDigits: 1 });
        return (index.h("wa-callout", { part: "banner", exportparts: "icon, message", class: "dashboard-alert rate-parity-banner", variant: "danger", appearance: "filled-outlined", size: this.size, "data-testid": "rate-parity-banner", onClick: this.handleBannerClick }, index.h("wa-icon", { class: "rate-parity-banner__alarm", slot: "icon", name: "triangle-exclamation" }), index.h("div", { class: "dashboard-alert__row" }, index.h("div", { class: "dashboard-alert__content" }, index.h("span", { part: "title", class: "dashboard-alert__title" }, this.emphasize(t.t('Lcz_YourDirectRateIsHigherThan', { fallback: 'Your direct rate is %1 higher than %2!', params: [gap, this.item.lowest_ota_name] }), gap), '\u00a0', index.h("ir-custom-button", { class: "dashboard-alert__open rate-parity-banner__open", iconBtn: true, variant: "danger", appearance: "plain", size: this.size, "data-testid": "rate-parity-banner-open", onClickHandler: () => (this.isDrawerOpen = true) }, index.h("wa-icon", { part: "arrow", class: "dashboard-alert__arrow ir-flip-rtl", name: "arrow-right", label: t.t('Lcz_ViewDetails', { fallback: 'View details' }) })))), index.h("div", { part: "actions", class: "dashboard-alert__actions" }, index.h("ir-custom-button", { class: "dashboard-alert__dismiss", iconBtn: true, variant: "neutral", appearance: "plain", size: this.size, "data-testid": "rate-parity-banner-dismiss", onClickHandler: () => (this.isDismissOpen = true) }, index.h("wa-icon", { part: "dismiss-icon", name: "xmark", label: t.t('Lcz_HideAlert', { fallback: 'Hide alert' }) }))))));
    }
    /** Asks whether to hide the alert until the page reloads or until the next Thursday run. */
    renderDismissDialog() {
        const nextRun = moment.hooks(utils.nextRateParityRun(new Date())).format('dddd, D MMMM');
        return (index.h("ir-dialog", { label: t.t('Lcz_HideDirectRateAlert', { fallback: 'Hide direct rate alert?' }), open: this.isDismissOpen, "data-testid": "rate-parity-dismiss-dialog", onIrDialogHide: (e) => {
                e.stopPropagation();
                this.isDismissOpen = false;
            } }, index.h("p", { class: "rate-parity-dismiss__text" }, t.t('Lcz_HideDirectRateAlertNote', {
            fallback: 'Hide the alert until %1, when rates are checked again, or just until you reload the page.',
            params: [nextRun],
        })), index.h("div", { slot: "footer", class: "rate-parity-dismiss__actions" }, index.h("ir-custom-button", { variant: "neutral", appearance: "filled", size: "m", "data-testid": "rate-parity-hide-now", onClickHandler: () => this.hide({ untilNextRun: false }) }, t.t('Lcz_JustForNow', { fallback: 'Just for now' })), index.h("ir-custom-button", { variant: "danger", appearance: "accent", size: "m", "data-testid": "rate-parity-hide-until-next-run", onClickHandler: () => this.hide({ untilNextRun: true }) }, t.t('Lcz_UntilNextCheck', { fallback: 'Until the next check' })))));
    }
    render() {
        return (index.h(index.Host, { key: 'c114ef69a8d860e67bea03304a48f327c43cf857', class: { 'is-hidden': !this.isVisible } }, pageServices_store.needsStandIn('interceptor', this.el) && index.h("ir-interceptor", { key: "interceptor", ref: pageServices_store.markStandIn, handledEndpoints: [] }), pageServices_store.needsStandIn('toast', this.el) && index.h("ir-toast", { key: "toast", ref: pageServices_store.markStandIn }), this.isVisible && this.renderBanner(), this.item && (index.h("ir-rate-parity-drawer", { key: '0a2ab76ce98f0a88d82fb750a5d60e7bf008c4a3', open: this.isDrawerOpen, item: this.item, checkedAt: this.checkedAt, onRateParityDrawerClosed: () => (this.isDrawerOpen = false) })), this.item && this.renderDismissDialog()));
    }
    static get watchers() { return {
        "ticket": [{
                "ticketChanged": 0
            }],
        "propertyid": [{
                "propertyChanged": 0
            }],
        "language": [{
                "languageChanged": 0
            }]
    }; }
};
IrRateParityBanner.style = irRateParityBannerCss();

exports.ir_rate_parity_banner = IrRateParityBanner;
