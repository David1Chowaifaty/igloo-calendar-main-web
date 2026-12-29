import { Host, h } from "@stencil/core";
import moment from "moment";
import { nextRateParityRun } from "../ir-rate-parity-alert/utils";
import ApiClient from "../../models/ApiClient";
import { SystemService } from "../../services/system/index";
import { LanguageSync } from "../../services/locale/language-sync";
import { LocaleController } from "../../services/locale/locale.controller";
import { SCREEN_TABLES } from "../../services/locale/screen-tables";
import { t } from "../../services/locale/t";
import { connectStandIn, disconnectStandIn, markStandIn, needsStandIn } from "../../stores/page-services.store";
import { formatPercent } from "../../utils/number";
import { dismissRateParityAlertUntilNextRun, isRateParityAlertDismissed } from "./rate-parity-dismissal";
import { readStoredRateParity, storeRateParity } from "./rate-parity-storage";
/** Requests on their way, so banners that need the same rates at the same time share one. */
const pendingRates = new Map();
/**
 * Warns a hotel that an OTA undercuts its direct rate, according to the latest Google Hotels rate parity run. It loads
 * the run itself and shows nothing at all until then, when the run fails to load, or when it doesn't list the property.
 * It keeps the property's rates in session storage for `cacheDays` days, or until the next Thursday run if that comes
 * first (see rate-parity-storage.ts).
 *
 * Clicking the alert opens ir-rate-parity-drawer. Its X asks whether to hide it until the page reloads or, through a
 * cookie, until the next Thursday run (see rate-parity-dismissal.ts).
 *
 * It can sit alone on a page or inside another component: it brings an ir-toast and an ir-interceptor only while nothing
 * else on the page provides them (see page-services.store.ts).
 *
 * @part banner - The alert's box. Set `border-radius: 0` on it for square corners. Not `base`, which its buttons already export.
 * @part icon - The wrapper around the warning icon.
 * @part message - The wrapper around the title and the buttons.
 * @part title - The alert's sentence, with the arrow at its end.
 * @part arrow - The arrow icon that ends the sentence. Set `font-size` on it to resize it; it follows the sentence's size otherwise.
 * @part actions - The wrapper around the X.
 * @part dismiss-icon - The X icon. Set `font-size` on it to resize it.
 */
export class IrRateParityBanner {
    el;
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
    apiClient = new ApiClient();
    systemService = new SystemService();
    /** Only passes `language` on, to switch the strings. The rates don't depend on the language, so it isn't connected to reload them. */
    languageSync = new LanguageSync(SCREEN_TABLES.rateParityBanner, () => { });
    /** Drops a response that lands after a newer load started. */
    loadSeq = 0;
    wasVisible = false;
    /** Set once rendered: the interceptor must be on the page before the first request, and props set earlier are read then. */
    isReady = false;
    connectedCallback() {
        connectStandIn(this.el);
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
        disconnectStandIn(this.el);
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
                LocaleController.load({ language: this.language, tables: SCREEN_TABLES.rateParityBanner }).catch(error => console.error('Failed to load the rate parity strings', error)),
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
        return [sentence.slice(0, at), h("span", { class: "dashboard-alert__figure" }, figure), sentence.slice(at + figure.length)];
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
        const gap = formatPercent(this.item.pct_higher, { maximumFractionDigits: 1 });
        return (h("wa-callout", { part: "banner", exportparts: "icon, message", class: "dashboard-alert rate-parity-banner", variant: "danger", appearance: "filled-outlined", size: this.size, "data-testid": "rate-parity-banner", onClick: this.handleBannerClick }, h("wa-icon", { class: "rate-parity-banner__alarm", slot: "icon", name: "triangle-exclamation" }), h("div", { class: "dashboard-alert__row" }, h("div", { class: "dashboard-alert__content" }, h("span", { part: "title", class: "dashboard-alert__title" }, this.emphasize(t('Lcz_YourDirectRateIsHigherThan', { fallback: 'Your direct rate is %1 higher than %2!', params: [gap, this.item.lowest_ota_name] }), gap), '\u00a0', h("ir-custom-button", { class: "dashboard-alert__open rate-parity-banner__open", iconBtn: true, variant: "danger", appearance: "plain", size: this.size, "data-testid": "rate-parity-banner-open", onClickHandler: () => (this.isDrawerOpen = true) }, h("wa-icon", { part: "arrow", class: "dashboard-alert__arrow ir-flip-rtl", name: "arrow-right", label: t('Lcz_ViewDetails', { fallback: 'View details' }) })))), h("div", { part: "actions", class: "dashboard-alert__actions" }, h("ir-custom-button", { class: "dashboard-alert__dismiss", iconBtn: true, variant: "neutral", appearance: "plain", size: this.size, "data-testid": "rate-parity-banner-dismiss", onClickHandler: () => (this.isDismissOpen = true) }, h("wa-icon", { part: "dismiss-icon", name: "xmark", label: t('Lcz_HideAlert', { fallback: 'Hide alert' }) }))))));
    }
    /** Asks whether to hide the alert until the page reloads or until the next Thursday run. */
    renderDismissDialog() {
        const nextRun = moment(nextRateParityRun(new Date())).format('dddd, D MMMM');
        return (h("ir-dialog", { label: t('Lcz_HideDirectRateAlert', { fallback: 'Hide direct rate alert?' }), open: this.isDismissOpen, "data-testid": "rate-parity-dismiss-dialog", onIrDialogHide: (e) => {
                e.stopPropagation();
                this.isDismissOpen = false;
            } }, h("p", { class: "rate-parity-dismiss__text" }, t('Lcz_HideDirectRateAlertNote', {
            fallback: 'Hide the alert until %1, when rates are checked again, or just until you reload the page.',
            params: [nextRun],
        })), h("div", { slot: "footer", class: "rate-parity-dismiss__actions" }, h("ir-custom-button", { variant: "neutral", appearance: "filled", size: "m", "data-testid": "rate-parity-hide-now", onClickHandler: () => this.hide({ untilNextRun: false }) }, t('Lcz_JustForNow', { fallback: 'Just for now' })), h("ir-custom-button", { variant: "danger", appearance: "accent", size: "m", "data-testid": "rate-parity-hide-until-next-run", onClickHandler: () => this.hide({ untilNextRun: true }) }, t('Lcz_UntilNextCheck', { fallback: 'Until the next check' })))));
    }
    render() {
        return (h(Host, { key: 'c114ef69a8d860e67bea03304a48f327c43cf857', class: { 'is-hidden': !this.isVisible } }, needsStandIn('interceptor', this.el) && h("ir-interceptor", { key: "interceptor", ref: markStandIn, handledEndpoints: [] }), needsStandIn('toast', this.el) && h("ir-toast", { key: "toast", ref: markStandIn }), this.isVisible && this.renderBanner(), this.item && (h("ir-rate-parity-drawer", { key: '0a2ab76ce98f0a88d82fb750a5d60e7bf008c4a3', open: this.isDrawerOpen, item: this.item, checkedAt: this.checkedAt, onRateParityDrawerClosed: () => (this.isDrawerOpen = false) })), this.item && this.renderDismissDialog()));
    }
    static get is() { return "ir-rate-parity-banner"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-rate-parity-banner.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-rate-parity-banner.css"]
        };
    }
    static get properties() {
        return {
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
                    "text": "Authentication token issued by the PMS backend."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "ticket"
            },
            "propertyid": {
                "type": "number",
                "mutable": false,
                "complexType": {
                    "original": "number",
                    "resolved": "number",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "ID of the property (hotel) to check."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "propertyid"
            },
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
                    "text": "Two-letter language code used for translations and API locale."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "language",
                "defaultValue": "''"
            },
            "baseurl": {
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
                    "text": "API base URL override."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "baseurl"
            },
            "cacheDays": {
                "type": "number",
                "mutable": false,
                "complexType": {
                    "original": "number",
                    "resolved": "number",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "How many days the property's rates stay in session storage once stored. The next Thursday run ends them sooner."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "cache-days",
                "defaultValue": "5"
            },
            "size": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "NativeCallout['size']",
                    "resolved": "\"l\" | \"large\" | \"m\" | \"medium\" | \"s\" | \"small\" | \"xl\" | \"xs\"",
                    "references": {
                        "NativeCallout": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ir-rate-parity-banner/ir-rate-parity-banner.tsx",
                            "id": "src/components/ir-rate-parity-banner/ir-rate-parity-banner.tsx::NativeCallout"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The alert's size: its text, padding, icons and buttons."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "size",
                "defaultValue": "'s'"
            }
        };
    }
    static get states() {
        return {
            "item": {},
            "checkedAt": {},
            "isDrawerOpen": {},
            "isDismissOpen": {},
            "isHiddenForNow": {}
        };
    }
    static get events() {
        return [{
                "method": "rateParityBannerVisibilityChange",
                "name": "rateParityBannerVisibilityChange",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted with `true` when the alert appears and `false` when it goes away, so the host page can make room for it."
                },
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                }
            }];
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "ticket",
                "methodName": "ticketChanged"
            }, {
                "propName": "propertyid",
                "methodName": "propertyChanged"
            }, {
                "propName": "language",
                "methodName": "languageChanged"
            }];
    }
}
