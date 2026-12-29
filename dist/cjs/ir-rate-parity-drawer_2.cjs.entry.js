'use strict';

var index = require('./index-CHsnZg7P.js');
var ChannelLabel = require('./ChannelLabel-DCOvVYz2.js');
var utils = require('./utils-D23jlVKn.js');
var t = require('./t-BjwWTtFs.js');
var irDate = require('./ir-date-C4wcNX1u.js');
require('./moment-CdViwxPQ.js');
var number = require('./number-BMeGhS9u.js');
var ApiClient = require('./ApiClient-C1DB9gUb.js');
var index$1 = require('./index-CoaQ0UGn.js');
var room_service = require('./room.service-FhIsKLH9.js');
var languageSync = require('./language-sync-DDCaTeOs.js');
var locale_controller = require('./locale.controller-Cohk9iE0.js');
var utils$1 = require('./utils-DmcKA6hy.js');
require('./locales.store-B2fFyTsA.js');
require('./language-observer-DKp37LIu.js');
require('./_commonjsHelpers-BJu3ubxk.js');
require('./axios-EresIryl.js');
require('./language-injector-BAyhgjk2.js');
require('./index-CLqkDPTC.js');
require('./calendar-data-Dp6t9VwM.js');
require('./commonSchemas-BgpGBqQN.js');
require('./booking.dto-CoE7ybFw.js');
require('./type-CGs9vIqN.js');
require('./calendar-dates-BxDGM1ix.js');

/** What the Direct Rate Optimizer does, its name in bold; the sentence as is when a translation leaves the name out. */
const OptimizerDescription = () => {
    const name = t.t('Lcz_DirectRateOptimizer', { fallback: 'Direct Rate Optimizer' });
    const sentence = t.t('Lcz_UseDirectRateOptimizer', { fallback: 'Use the %1 to match or sell lower than your lowest online reseller.', params: [name] });
    const at = sentence.indexOf(name);
    if (at === -1) {
        return index.h("p", { part: "card-description" }, sentence);
    }
    return (index.h("p", { part: "card-description" }, sentence.slice(0, at), index.h("strong", { part: "card-description-name" }, name), sentence.slice(at + name.length)));
};

const irRateParityDrawerCss = () => `.sc-ir-rate-parity-drawer-h{display:block}ir-drawer.sc-ir-rate-parity-drawer::part(title),ir-drawer.sc-ir-rate-parity-drawer [part~="title"]{min-inline-size:0;line-height:var(--wa-line-height-condensed);overflow-wrap:anywhere}.google-hotels-btn.sc-ir-rate-parity-drawer{align-self:center;margin-inline-end:var(--wa-space-2xs);white-space:nowrap}.rate-parity.sc-ir-rate-parity-drawer{display:flex;flex-direction:column;gap:var(--wa-space-l)}.rate-parity.sc-ir-rate-parity-drawer wa-divider.sc-ir-rate-parity-drawer{--spacing:0}.rate-parity__summary.sc-ir-rate-parity-drawer,.channels.sc-ir-rate-parity-drawer{display:flex;flex-direction:column;gap:var(--wa-space-m)}.rate-parity__verdict.sc-ir-rate-parity-drawer{margin:0;font-family:var(--wa-font-family-heading);font-size:var(--wa-font-size-xl);font-weight:var(--wa-font-weight-heading);line-height:var(--wa-line-height-condensed);text-wrap:balance}.rate-parity__verdict-text.sc-ir-rate-parity-drawer{color:var(--wa-color-danger-on-quiet)}.rate-parity__rates.sc-ir-rate-parity-drawer{--tab-icon-space:calc(2.75rem + var(--wa-space-s));--card-edges:calc(2 * var(--wa-space-m) + 2 * var(--wa-border-width-s));display:grid;grid-template-columns:repeat(auto-fit, minmax(min(100%, calc(var(--count-chars, 1) * 0.62 * var(--wa-font-size-l) + var(--tab-icon-space) + var(--card-edges))), 1fr));gap:var(--wa-space-m)}.rate-card.sc-ir-rate-parity-drawer{--spacing:var(--wa-space-m);border-radius:var(--wa-border-radius-l);box-shadow:none;container-type:inline-size}.rate-card.sc-ir-rate-parity-drawer::part(body),.rate-card.sc-ir-rate-parity-drawer [part~="body"]{display:grid;grid-template-columns:minmax(0, 1fr) auto;grid-template-areas:'count icon'     'label label';align-items:start;gap:var(--wa-space-2xs) var(--wa-space-s)}.rate-card__value.sc-ir-rate-parity-drawer{grid-area:count;align-self:center;min-inline-size:0;font-size:clamp(var(--wa-font-size-s), calc((100cqi - var(--card-edges) - var(--tab-icon-space)) / (var(--count-chars, 1) * 0.62)), var(--wa-font-size-2xl));font-weight:var(--wa-font-weight-bold);line-height:1.1;letter-spacing:-0.01em;font-variant-numeric:tabular-nums;white-space:nowrap;color:var(--wa-color-text-normal)}.rate-card__icon.sc-ir-rate-parity-drawer{grid-area:icon;display:inline-flex;align-items:center;justify-content:center;inline-size:2.75rem;block-size:2.75rem;border-radius:var(--wa-border-radius-l);font-size:1.25rem}.rate-card__logo.sc-ir-rate-parity-drawer{inline-size:1.75rem;block-size:1.75rem;object-fit:contain}.rate-card__icon--success.sc-ir-rate-parity-drawer{color:var(--wa-color-success-on-quiet)}.rate-card__label.sc-ir-rate-parity-drawer{grid-area:label;min-inline-size:0;font-size:var(--wa-font-size-m);font-weight:var(--wa-font-weight-normal);color:var(--wa-color-text-quiet)}.rate-parity__fix.sc-ir-rate-parity-drawer{display:flex;flex-direction:column;align-items:flex-start;gap:var(--wa-space-s)}.rate-parity__heading.sc-ir-rate-parity-drawer{margin:0;font-family:var(--wa-font-family-heading);font-weight:var(--wa-font-weight-heading);line-height:var(--wa-line-height-condensed);font-size:var(--wa-font-size-m)}.rate-parity__fix.sc-ir-rate-parity-drawer p.sc-ir-rate-parity-drawer{margin:0;padding:0}.or-divider.sc-ir-rate-parity-drawer{display:flex;align-items:center;align-self:stretch;gap:0.5rem}.or-divider__line.sc-ir-rate-parity-drawer{flex:1;height:1px;background-color:var(--wa-color-surface-border, #dee2e6)}.or-divider__text.sc-ir-rate-parity-drawer{font-size:var(--wa-font-size-xs, 0.75rem);color:var(--wa-color-text-quiet, #6c757d);white-space:nowrap;text-transform:uppercase;letter-spacing:0.05em}.rate-parity__smart-discount.sc-ir-rate-parity-drawer{inline-size:100%}.rate-parity__smart-discount.sc-ir-rate-parity-drawer::part(card),.rate-parity__smart-discount.sc-ir-rate-parity-drawer [part~="card"]{border:none}.rate-parity__smart-discount.sc-ir-rate-parity-drawer::part(card-body),.rate-parity__smart-discount.sc-ir-rate-parity-drawer [part~="card-body"]{padding:0}.channels__header.sc-ir-rate-parity-drawer{display:flex;flex-direction:column;gap:var(--wa-space-3xs)}.channels__title.sc-ir-rate-parity-drawer{display:flex;flex-wrap:wrap;align-items:baseline;gap:var(--wa-space-3xs) var(--wa-space-2xs)}.channels__stay.sc-ir-rate-parity-drawer{color:var(--wa-color-text-normal);font-family:var(--wa-font-family-heading);font-size:var(--wa-font-size-m);font-weight:var(--wa-font-weight-heading);line-height:var(--wa-line-height-condensed);white-space:nowrap}.channels__checked.sc-ir-rate-parity-drawer{margin:0;color:var(--wa-color-text-quiet);font-size:var(--wa-font-size-s)}.channels__rows.sc-ir-rate-parity-drawer{display:grid;grid-template-columns:fit-content(40%) minmax(0, 1fr) auto;align-items:center;gap:var(--wa-space-xs) var(--wa-space-s)}.booked-by-source__logo.sc-ir-rate-parity-drawer{width:1.5625rem;height:1.5625rem;background-color:white}.occ-row.sc-ir-rate-parity-drawer{display:contents}.occ-label.sc-ir-rate-parity-drawer{display:flex;align-items:center;overflow-wrap:anywhere}.occ-value.sc-ir-rate-parity-drawer{font-variant-numeric:tabular-nums;text-align:end;white-space:nowrap}.occ-value--key.sc-ir-rate-parity-drawer{font-weight:var(--wa-font-weight-bold)}.occ-bar--official.sc-ir-rate-parity-drawer{--indicator-color:var(--wa-color-danger-fill-loud)}.occ-bar--lowest.sc-ir-rate-parity-drawer{--indicator-color:var(--wa-color-success-fill-loud)}@media (max-width: 575px){ir-drawer.sc-ir-rate-parity-drawer::part(header){flex-wrap:wrap;row-gap:var(--wa-space-2xs)}ir-drawer.sc-ir-rate-parity-drawer::part(header-actions){order:-1;flex:1 0 100%;justify-content:space-between;padding-inline-start:0}ir-drawer.sc-ir-rate-parity-drawer::part(title){flex-basis:100%;padding-inline-end:var(--wa-form-control-padding-block)}.channels__rows.sc-ir-rate-parity-drawer{grid-template-columns:minmax(0, 1fr);row-gap:var(--wa-space-s)}.occ-row.sc-ir-rate-parity-drawer{display:grid;grid-template-columns:minmax(0, 1fr) auto;align-items:end;gap:var(--wa-space-2xs) var(--wa-space-s)}.occ-bar.sc-ir-rate-parity-drawer{grid-row:2;grid-column:1 / -1}}`;

const DISCOUNTS_URL = 'https://x.igloorooms.com/manage/acpromodiscounts.aspx';
const IGLOOROOMS_LOGO_URL = 'https://x.igloorooms.com/app-assets/images/portrait/small/avatar-s-19.png';
const IrRateParityDrawer = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.rateParityDrawerClosed = index.createEvent(this, "rateParityDrawerClosed", 7);
    }
    open;
    /** The alert row to display. */
    item;
    /** When the run that produced `item` checked the rates (the alert's `run_datetime_utc`, UTC). Omitted, no dates show. */
    checkedAt;
    get el() { return index.getElement(this); }
    /** Emitted when the drawer is dismissed. */
    rateParityDrawerClosed;
    handleDrawerHide = (event) => {
        event.stopImmediatePropagation();
        event.stopPropagation();
        this.rateParityDrawerClosed.emit({ source: event.detail?.source ?? this.el });
    };
    formatPrice(value) {
        return number.formatAmount(this.item.currency_symbol, value, { minimumFractionDigits: 0, maximumFractionDigits: 2 });
    }
    /** The same Google Hotels search as the property's row in the alert table. */
    renderGoogleHotelsLink() {
        return (index.h("ir-custom-button", { slot: "header-actions", class: "google-hotels-btn", size: "s", variant: "neutral", appearance: "outlined", href: utils.getGoogleHotelsUrl(this.item), target: "_blank", rel: "noopener noreferrer", "data-testid": "rate-parity-google-hotels" }, index.h("wa-icon", { slot: "start", name: "google", family: "brands" }), t.t('Lcz_ViewOnGoogle', { fallback: 'View on Google' }), index.h("wa-icon", { slot: "end", name: "arrow-up-right-from-square", label: t.t('Lcz_OpensInNewTab', { fallback: 'Opens in a new tab' }) })));
    }
    /** A rate in the layout of ir-dashboard's summary cards: the figure beside an icon tile, the label under both. */
    renderRateCard(label, price, icon, tone) {
        return (index.h("wa-card", { class: "rate-card" }, index.h("span", { class: "rate-card__value", "data-testid": "rate-parity-rate-value" }, price), index.h("span", { class: `rate-card__icon rate-card__icon--${tone}`, "aria-hidden": "true" }, icon), index.h("span", { class: "rate-card__label", "data-testid": "rate-parity-rate-label" }, label)));
    }
    /** The direct rate first, then the resellers from the cheapest. */
    renderChannels(channels, maxPrice) {
        const { ac_id, checkin_date, checkout_date, direct_nightly, lowest_ota_nightly } = this.item;
        const sorted = [...channels].sort((a, b) => Number(b.is_official_site) - Number(a.is_official_site) || a.nightly_price - b.nightly_price);
        return (index.h("section", { class: "channels" }, index.h("div", { class: "channels__header" }, index.h("div", { class: "channels__title" }, index.h("h3", { class: "rate-parity__heading" }, t.t('Lcz_NightlyRateByChannel', { fallback: 'Nightly rate by channel' })), index.h("span", { class: "channels__stay", "data-testid": "rate-parity-stay" }, irDate.formatDate(checkin_date, 'MMM DD'), " ", index.h("wa-icon", { class: "ir-flip-rtl", name: "arrow-right" }), " ", irDate.formatDate(checkout_date, 'MMM DD'))), this.checkedAt && (index.h("p", { class: "channels__checked", "data-testid": "rate-parity-check-dates" }, utils.formatRateParityCheckDates(this.checkedAt)))), index.h("div", { class: "channels__rows" }, sorted.map((channel, index$1) => {
            const isLowest = !channel.is_official_site && channel.nightly_price < direct_nightly && channel.nightly_price <= lowest_ota_nightly;
            return (index.h("div", { key: channel.channel_name, class: "occ-row", "data-testid": "rate-parity-channel" }, index.h("span", { class: "occ-label", "data-testid": "rate-parity-channel-name" }, index.h(ChannelLabel.ChannelLabel, { logoId: `rate-parity-logo-${ac_id}-${index$1}`, name: channel.channel_name, icon: channel.channel_icon })), index.h("wa-progress-bar", { class: `occ-bar ${channel.is_official_site ? 'occ-bar--official' : ''} ${isLowest ? 'occ-bar--lowest' : ''}`, value: this.barValue(channel.nightly_price, maxPrice), label: channel.channel_name }), index.h("span", { class: { 'occ-value': true, 'occ-value--key': channel.is_official_site || isLowest }, "data-testid": "rate-parity-channel-price" }, this.formatPrice(channel.nightly_price))));
        })), index.h("wa-callout", { size: "s", variant: "warning" }, index.h("wa-icon", { slot: "icon", name: "triangle-exclamation" }), t.t('Lcz_RateParityGoogleHotelsNote', { fallback: 'Rates observed on Google Hotels. Booking and cancellation conditions may vary.' }))));
    }
    renderContent() {
        const item = this.item;
        // Only channels that match or undercut the direct rate matter here.
        const channels = item.channels.filter(channel => channel.nightly_price <= item.direct_nightly);
        const maxPrice = Math.max(0, ...channels.map(channel => channel.nightly_price));
        const directRate = this.formatPrice(item.direct_nightly);
        const lowestRate = this.formatPrice(item.lowest_ota_nightly);
        return (index.h("div", { class: "rate-parity" }, index.h("div", { class: "rate-parity__summary" }, index.h("h3", { class: "rate-parity__verdict", "data-testid": "rate-parity-gap" }, index.h("span", { class: "rate-parity__verdict-text" }, t.t('Lcz_YourDirectRateIsHigher', { fallback: 'Your direct rate is %1 higher', params: [number.formatPercent(item.pct_higher, { maximumFractionDigits: 1 })] }))), index.h("div", { class: "rate-parity__rates", style: { '--count-chars': String(Math.max(directRate.length, lowestRate.length)) } }, this.renderRateCard(t.t('Lcz_YourOfficialWebsite', { fallback: 'Your official website' }), directRate, index.h("img", { class: "rate-card__logo", src: IGLOOROOMS_LOGO_URL, alt: "" }), 'danger'), this.renderRateCard(t.t('Lcz_LowestResellerRate', { fallback: 'Lowest reseller rate' }), lowestRate, index.h("wa-icon", { name: "tag" }), 'success'))), index.h("wa-divider", null), this.renderChannels(channels, maxPrice), index.h("wa-divider", null), index.h("section", { class: "rate-parity__fix", "data-testid": "rate-parity-fix" }, index.h("h3", { class: "rate-parity__heading" }, t.t('Lcz_HowToFix', { fallback: 'How to fix' })), index.h("ir-custom-button", { variant: "brand", appearance: "outlined", href: DISCOUNTS_URL, target: "_blank", rel: "noopener noreferrer", "data-testid": "rate-parity-fix-link" }, t.t('Lcz_GoToDiscounts', { fallback: 'Apply your own Discounts' }), index.h("wa-icon", { slot: "end", name: "arrow-up-right-from-square" })), index.h("div", { class: "or-divider" }, index.h("span", { class: "or-divider__line" }), index.h("span", { class: "or-divider__text" }, t.t('Lcz_Or', { fallback: 'Or' })), index.h("span", { class: "or-divider__line" })), index.h(OptimizerDescription, null), this.open && index.h("ir-smart-discount", { hideSwitch: true, class: "rate-parity__smart-discount", propertyid: item.ac_id }))));
    }
    /** A value as a percentage of the highest one, rounded to 2 decimals. */
    barValue(value, max) {
        if (!max) {
            return 0;
        }
        return Math.round((value / max) * 10000) / 100;
    }
    render() {
        return (index.h("ir-drawer", { key: '40edd1497836134be8b625616c697e1d6fbfa9ce', open: this.open, label: this.item?.property_name ?? '', onDrawerHide: this.handleDrawerHide, style: {
                '--ir-drawer-width': '40rem',
                '--ir-drawer-background-color': 'var(--wa-color-surface-default)',
            } }, this.item && this.renderGoogleHotelsLink(), this.item && this.renderContent()));
    }
};
IrRateParityDrawer.style = irRateParityDrawerCss();

const irSmartDiscountCss = () => `wa-input[aria-invalid='true']::part(base),wa-textarea[aria-invalid='true']::part(base),wa-time-input[aria-invalid='true']::part(base),wa-select[aria-invalid='true']::part(combobox){border-color:var(--ir-color-border-error, var(--wa-color-danger-border-loud));outline-color:var(--ir-color-border-error, var(--wa-color-danger-border-loud));border-top-width:var(--error-border-width) !important;border-inline-start-width:var(--error-border-width) !important;border-inline-end-width:var(--error-border-width) !important;border-bottom-width:var(--error-border-width) !important}wa-time-input[aria-invalid='true']:not(:focus-within)::part(base){outline-color:transparent}:host{display:block}.smart-discount__content{display:flex;flex-direction:column;gap:var(--wa-space-m)}@media (min-width: 768px){.smart-discount__content{max-inline-size:40rem}}.smart-discount--hidden{visibility:hidden}.smart-discount__body{position:relative}.smart-discount__loader{position:absolute;inset:0;display:flex;justify-content:center;align-items:center;font-size:2rem}.smart-discount__header{display:flex;align-items:flex-start;gap:var(--wa-space-m)}.smart-discount__heading{display:flex;flex-direction:column;gap:var(--wa-space-2xs)}.smart-discount__heading p{margin:0;font-size:var(--wa-font-size-s);color:var(--wa-color-text-quiet)}.smart-discount__title{margin:0;padding:0;font-family:var(--wa-font-family-heading);font-weight:var(--wa-font-weight-heading);line-height:var(--wa-line-height-condensed);text-wrap:balance;font-size:var(--wa-font-size-l)}.smart-discount__title-text{display:block}.smart-discount__switch{flex:none;margin-inline-start:auto}.smart-discount__switch::part(label){order:-1;margin-inline:0 var(--wa-space-xs);min-inline-size:3ch}.smart-discount__state--on{color:var(--wa-color-success-on-quiet);font-weight:var(--wa-font-weight-semibold)}.smart-discount__name,.smart-discount__percentage::part(form-control-label){position:absolute;inline-size:1px;block-size:1px;margin:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}`;

const ENABLED_KEY = 'SMART_PARITY_ENABLED';
const PERCENTAGE_KEY = 'SMART_PARITY_UNDERCUT_PCT';
/** The percentages offered: '0' matches the lowest price, '1' to '15' go under it. */
const PERCENTAGES = Array.from({ length: 16 }, (_, percentage) => String(percentage));
const IrSmartDiscount = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    get el() { return index.getElement(this); }
    /** Authentication token issued by the PMS backend. Leave it out inside a component that already set one. */
    ticket;
    /** ID of the property (hotel) the settings belong to. */
    propertyid;
    /** Two-letter language code used for translations and API locale. */
    language = '';
    /** API base URL override. */
    baseurl;
    /** Id of the form whose submission saves the settings. Without it, the form around the component does, if there is one. */
    form;
    /** Title of the card. Without it, the card has none. */
    label;
    /** The card's look, as on `wa-card`. The default has no visible border, background or shadow. */
    appearance = 'plain';
    /** Leaves the switch out: saving then always turns the discount on. */
    hideSwitch = false;
    /** The settings as shown; null until they have loaded. */
    settings = null;
    /** Also until there is a property and a ticket to load with. */
    isLoading = true;
    /** Set by the first save, so an empty percentage isn't marked before the user is done. */
    showsErrors = false;
    apiClient = new ApiClient.ApiClient();
    roomService = new room_service.RoomService();
    propertyService = new index$1.PropertyService();
    /** Only passes `language` on, to switch the strings: the settings don't depend on the language. */
    languageSync = new languageSync.LanguageSync(locale_controller.SCREEN_TABLES.smartDiscount, () => { });
    /** The settings as stored, so only what changed is saved. */
    stored = null;
    /** Drops a response that lands after a newer load started. */
    loadSeq = 0;
    /** The save on its way, which a second call joins. */
    pendingSave = null;
    formEl = null;
    connectedCallback() {
        this.attachForm();
    }
    componentWillLoad() {
        if (this.baseurl) {
            this.apiClient.setBaseUrl(this.baseurl);
        }
        this.load();
    }
    disconnectedCallback() {
        this.detachForm();
    }
    attachForm() {
        this.detachForm();
        this.formEl = this.form ? this.el.getRootNode().querySelector(`form[id="${CSS.escape(this.form)}"]`) : this.el.closest('form');
        this.formEl?.addEventListener('submit', this.handleFormSubmit);
    }
    detachForm() {
        this.formEl?.removeEventListener('submit', this.handleFormSubmit);
        this.formEl = null;
    }
    /** The browser would leave the page, and drop the requests with it. */
    handleFormSubmit = (e) => {
        e.preventDefault();
        this.save();
    };
    handlePropertyChange() {
        this.load();
    }
    languageChanged(next, previous) {
        this.languageSync.propChanged(next, previous);
    }
    async load() {
        const seq = ++this.loadSeq;
        this.settings = null;
        this.isLoading = true;
        this.showsErrors = false;
        if (this.ticket) {
            this.apiClient.setApiClient(this.ticket);
        }
        if (!this.propertyid || !this.apiClient.getToken()) {
            return;
        }
        try {
            // Every string has an English fallback, so the settings show without them too.
            const localeReady = locale_controller.LocaleController.load({ language: this.language, tables: locale_controller.SCREEN_TABLES.smartDiscount }).catch(error => console.error('Failed to load the smart discount strings', error));
            const [{ My_Result: property }] = await Promise.all([
                // Also refreshes the shared property store, so it asks for everything the calendar does: less would drop data other screens read.
                this.roomService.getExposedProperty({
                    id: this.propertyid,
                    language: locale_controller.LocaleController.language,
                    is_backend: true,
                    include_units_hk_status: true,
                    include_sales_rate_plans: true,
                }),
                localeReady,
            ]);
            if (seq === this.loadSeq) {
                this.stored = this.readSettings(property.extra_info);
                this.settings = this.hideSwitch ? { ...this.stored, [ENABLED_KEY]: '1' } : this.stored;
            }
        }
        catch (error) {
            // ir-interceptor already told the user.
            console.error('Failed to load the smart discount', error);
        }
        finally {
            if (seq === this.loadSeq) {
                this.isLoading = false;
            }
        }
    }
    readSettings(extras) {
        const valueOf = (key) => extras?.find(extra => extra.key === key)?.value;
        const percentage = valueOf(PERCENTAGE_KEY);
        return { [ENABLED_KEY]: valueOf(ENABLED_KEY) === '1' ? '1' : '0', [PERCENTAGE_KEY]: PERCENTAGES.includes(percentage) ? percentage : '' };
    }
    /** Turning the discount on takes a percentage. */
    get lacksPercentage() {
        return this.settings?.[ENABLED_KEY] === '1' && !this.settings[PERCENTAGE_KEY];
    }
    /**
     * Stores the settings that changed, each with its own request, and tells the user. Resolves to whether they are all
     * stored: false when the percentage is missing, a request failed, or there is nothing to save yet.
     */
    async save() {
        if (!this.settings) {
            return false;
        }
        this.showsErrors = true;
        if (this.lacksPercentage) {
            return false;
        }
        this.pendingSave ??= this.saveChanges().finally(() => (this.pendingSave = null));
        return this.pendingSave;
    }
    async saveChanges() {
        // What the user saved, whatever changes while the requests are on their way.
        const { settings, propertyid, loadSeq } = this;
        try {
            // Turning on comes last and turning off first, so the discount never runs on a percentage it wasn't meant to.
            const keys = settings[ENABLED_KEY] === '1' ? [PERCENTAGE_KEY, ENABLED_KEY] : [ENABLED_KEY, PERCENTAGE_KEY];
            for (const key of keys) {
                const value = settings[key];
                if (value === this.stored[key]) {
                    continue;
                }
                await this.propertyService.setAcExtra({ AC_ID: propertyid, EXTRA_KEY: key, EXTRA_VALUE: value });
                if (loadSeq !== this.loadSeq) {
                    return false;
                }
                this.stored = { ...this.stored, [key]: value };
            }
        }
        catch (error) {
            // ir-interceptor already told the user. What is stored stays so: saving again only sends the rest.
            console.error('Failed to save the smart discount', error);
            return false;
        }
        utils$1.showToast({ type: 'success', title: t.t('Lcz_SavedSuccessfully', { fallback: 'Saved Successfully' }), description: '', position: 'top-right' });
        return true;
    }
    update(changes) {
        this.settings = { ...this.settings, ...changes };
    }
    describe(percentage) {
        return percentage === '0' ? t.t('Lcz_MatchLowestPrice', { fallback: 'Match lowest price' }) : t.t('Lcz_LowerByPercentage', { fallback: 'Lower by %1%', params: [percentage] });
    }
    renderSwitch(enabled) {
        return (index.h("wa-switch", { size: "l", part: "switch", exportparts: "base: switch-base, control: switch-control, thumb: switch-thumb, label: switch-label", class: `smart-discount__switch ${this.settings ? '' : 'smart-discount--hidden'}`, checked: enabled, defaultChecked: enabled, onchange: e => this.update({ [ENABLED_KEY]: e.target.checked ? '1' : '0' }) }, index.h("span", { part: "switch-name", class: "smart-discount__name" }, t.t('Lcz_DirectRateOptimizer', { fallback: 'Direct Rate Optimizer' })), ' ', index.h("span", { part: enabled ? 'switch-state switch-state-on' : 'switch-state', class: { 'smart-discount__state': true, 'smart-discount__state--on': enabled } }, enabled ? t.t('Lcz_SwitchOn', { fallback: 'On' }) : t.t('Lcz_Off', { fallback: 'Off' }))));
    }
    render() {
        const enabled = this.settings?.[ENABLED_KEY] === '1';
        const percentage = this.settings?.[PERCENTAGE_KEY] ?? '';
        return (index.h(index.Host, { key: '12dd619af6a4ed1544da79029011a6d799e02140' }, index.h("wa-card", { key: '88b9004221f933be0c637f4d7fcc9d1cb74bb3ed', part: "card", exportparts: "header: card-header, body: card-body,title:card-title", class: "smart-discount__card", appearance: this.appearance }, (this.label || !this.hideSwitch) && (index.h("div", { key: "header", slot: "header", part: "card-header-content", class: "smart-discount__header" }, this.label && (index.h("div", { key: '18dc27f11853719b322becde2ebd5d35c7573f97', part: "card-heading", class: "smart-discount__heading" }, index.h("h4", { key: 'bcd118c070447bc964ad090f0ce8a01f6908d2f3', part: "card-title-heading", class: "smart-discount__title" }, index.h("span", { key: '8ae68dce05c6b8a15c5d790ee96dd38296556b5c', part: "card-title", class: "smart-discount__title-text" }, this.label)), index.h(OptimizerDescription, { key: 'f9846b8271184e926f50b381228ed9f9a95c4667' }))), !this.hideSwitch && this.renderSwitch(enabled))), index.h("div", { key: '92df2463e3e4f402751800e2424780f6fe91cd7b', part: "card-body-content", class: "smart-discount__body" }, this.isLoading && (index.h("div", { key: "loader", part: "loader", class: "smart-discount__loader" }, index.h("wa-spinner", { key: 'ba409c33d16419788364dfd309dc1aa2cebf6a28', part: "loader-spinner", exportparts: "base: loader-spinner-base" }))), index.h("div", { key: "content", part: "content", class: { 'smart-discount__content': true, 'smart-discount--hidden': this.isLoading } }, index.h("wa-select", { key: this.describe('0'), part: "select", exportparts: "form-control: select-form-control, form-control-label: select-label, form-control-input: select-input, combobox: select-combobox, display-input: select-display-input, expand-icon: select-expand-icon, listbox: select-listbox", class: "smart-discount__percentage", size: "s", label: t.t('Lcz_DiscountPercentage', { fallback: 'Discount percentage' }), placeholder: t.t('Lcz_SelectPlaceholder', { fallback: 'Select...' }), "aria-invalid": String(this.showsErrors && this.lacksPercentage), disabled: !enabled, value: percentage, defaultValue: percentage, onchange: e => this.update({ [PERCENTAGE_KEY]: e.target.value }) }, PERCENTAGES.map(value => (index.h("wa-option", { key: value, value: value, part: "option", exportparts: "label: option-label, checked-icon: option-checked-icon" }, this.describe(value))))), index.h("wa-callout", { key: '04d6b6e00e1d698669cd0bf29ed25606c574dd41', variant: "brand", size: "s", part: "callout", exportparts: "icon: callout-icon, message: callout-message" }, index.h("wa-icon", { key: 'eb98e93313dbca93d73a3d4872bf562444bd1ee5', slot: "icon", name: "circle-info", part: "callout-symbol", exportparts: "svg: callout-symbol-svg" }), t.t('Lcz_AutomaticUpdatesTakeEffectOn', {
            fallback: 'Automatic updates will take effect on %1',
            params: [irDate.formatDate(utils.nextRateParityRun(new Date()), 'dddd, D MMMM')],
        })), index.h("ir-custom-button", { key: 'c2f97714418d5c9adea75c501a676636387ab9f0', part: "save-button", variant: "brand", disabled: !this.settings, loading: !!this.pendingSave, onClickHandler: () => this.save() }, t.t('Lcz_Save', { fallback: 'Save' })))))));
    }
    static get watchers() { return {
        "form": [{
                "attachForm": 0
            }],
        "ticket": [{
                "handlePropertyChange": 0
            }],
        "propertyid": [{
                "handlePropertyChange": 0
            }],
        "hideSwitch": [{
                "handlePropertyChange": 0
            }],
        "language": [{
                "languageChanged": 0
            }]
    }; }
};
IrSmartDiscount.style = irSmartDiscountCss();

exports.ir_rate_parity_drawer = IrRateParityDrawer;
exports.ir_smart_discount = IrSmartDiscount;
