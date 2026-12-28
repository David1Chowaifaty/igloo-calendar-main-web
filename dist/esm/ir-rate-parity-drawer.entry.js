import { r as registerInstance, c as createEvent, a as getElement, h } from './index-CvsvRSZX.js';
import { C as ChannelLabel } from './ChannelLabel-DCoLETgM.js';
import { b as getGoogleHotelsUrl, a as formatRateParityCheckDates } from './utils-Ce2mYVoz.js';
import { t } from './t-ubyOkpZ0.js';
import { f as formatDate } from './ir-date-BOThxy6T.js';
import './moment-Mki5YqAR.js';
import { f as formatAmount, d as formatPercent } from './number-Dit07nwU.js';
import './locales.store-DmT3qA3j.js';
import './language-observer-CHgzsZkY.js';
import './_commonjsHelpers-BFTU3MAI.js';

const irRateParityDrawerCss = () => `.sc-ir-rate-parity-drawer-h{display:block}ir-drawer.sc-ir-rate-parity-drawer::part(title),ir-drawer.sc-ir-rate-parity-drawer [part~="title"]{min-inline-size:0;line-height:var(--wa-line-height-condensed);overflow-wrap:anywhere}.google-hotels-btn.sc-ir-rate-parity-drawer{align-self:center;margin-inline-end:var(--wa-space-2xs);white-space:nowrap}.rate-parity.sc-ir-rate-parity-drawer{display:flex;flex-direction:column;gap:var(--wa-space-l)}.rate-parity.sc-ir-rate-parity-drawer wa-divider.sc-ir-rate-parity-drawer{--spacing:0}.rate-parity__summary.sc-ir-rate-parity-drawer,.channels.sc-ir-rate-parity-drawer{display:flex;flex-direction:column;gap:var(--wa-space-m)}.rate-parity__verdict.sc-ir-rate-parity-drawer{margin:0;font-family:var(--wa-font-family-heading);font-size:var(--wa-font-size-xl);font-weight:var(--wa-font-weight-heading);line-height:var(--wa-line-height-condensed);text-wrap:balance}.rate-parity__verdict-text.sc-ir-rate-parity-drawer{color:var(--wa-color-danger-on-quiet)}.rate-parity__rates.sc-ir-rate-parity-drawer{--tab-icon-space:calc(2.75rem + var(--wa-space-s));--card-edges:calc(2 * var(--wa-space-m) + 2 * var(--wa-border-width-s));display:grid;grid-template-columns:repeat(auto-fit, minmax(min(100%, calc(var(--count-chars, 1) * 0.62 * var(--wa-font-size-l) + var(--tab-icon-space) + var(--card-edges))), 1fr));gap:var(--wa-space-m)}.rate-card.sc-ir-rate-parity-drawer{--spacing:var(--wa-space-m);border-radius:var(--wa-border-radius-l);box-shadow:none;container-type:inline-size}.rate-card.sc-ir-rate-parity-drawer::part(body),.rate-card.sc-ir-rate-parity-drawer [part~="body"]{display:grid;grid-template-columns:minmax(0, 1fr) auto;grid-template-areas:'count icon'     'label label';align-items:start;gap:var(--wa-space-2xs) var(--wa-space-s)}.rate-card__value.sc-ir-rate-parity-drawer{grid-area:count;align-self:center;min-inline-size:0;font-size:clamp(var(--wa-font-size-s), calc((100cqi - var(--card-edges) - var(--tab-icon-space)) / (var(--count-chars, 1) * 0.62)), var(--wa-font-size-2xl));font-weight:var(--wa-font-weight-bold);line-height:1.1;letter-spacing:-0.01em;font-variant-numeric:tabular-nums;white-space:nowrap;color:var(--wa-color-text-normal)}.rate-card__icon.sc-ir-rate-parity-drawer{grid-area:icon;display:inline-flex;align-items:center;justify-content:center;inline-size:2.75rem;block-size:2.75rem;border-radius:var(--wa-border-radius-l);font-size:1.25rem}.rate-card__logo.sc-ir-rate-parity-drawer{inline-size:1.75rem;block-size:1.75rem;object-fit:contain}.rate-card__icon--danger.sc-ir-rate-parity-drawer{background-color:var(--wa-color-danger-fill-quiet);color:var(--wa-color-danger-on-quiet)}.rate-card__icon--success.sc-ir-rate-parity-drawer{background-color:var(--wa-color-success-fill-quiet);color:var(--wa-color-success-on-quiet)}.rate-card__label.sc-ir-rate-parity-drawer{grid-area:label;min-inline-size:0;font-size:var(--wa-font-size-m);font-weight:var(--wa-font-weight-normal);color:var(--wa-color-text-quiet)}.rate-parity__fix.sc-ir-rate-parity-drawer{display:flex;flex-direction:column;align-items:flex-start;gap:var(--wa-space-s)}.rate-parity__heading.sc-ir-rate-parity-drawer{margin:0;font-family:var(--wa-font-family-heading);font-weight:var(--wa-font-weight-heading);line-height:var(--wa-line-height-condensed);font-size:var(--wa-font-size-m)}.rate-parity__fix.sc-ir-rate-parity-drawer p.sc-ir-rate-parity-drawer{margin:0;padding:0}.channels__header.sc-ir-rate-parity-drawer{display:flex;flex-direction:column;gap:var(--wa-space-3xs)}.channels__title.sc-ir-rate-parity-drawer{display:flex;flex-wrap:wrap;align-items:baseline;gap:var(--wa-space-3xs) var(--wa-space-2xs)}.channels__stay.sc-ir-rate-parity-drawer{color:var(--wa-color-text-normal);font-family:var(--wa-font-family-heading);font-size:var(--wa-font-size-m);font-weight:var(--wa-font-weight-heading);line-height:var(--wa-line-height-condensed);white-space:nowrap}.channels__checked.sc-ir-rate-parity-drawer{margin:0;color:var(--wa-color-text-quiet);font-size:var(--wa-font-size-s)}.channels__rows.sc-ir-rate-parity-drawer{display:grid;grid-template-columns:fit-content(40%) minmax(0, 1fr) auto;align-items:center;gap:var(--wa-space-xs) var(--wa-space-s)}.booked-by-source__logo.sc-ir-rate-parity-drawer{width:1.5625rem;height:1.5625rem;background-color:white}.occ-row.sc-ir-rate-parity-drawer{display:contents}.occ-label.sc-ir-rate-parity-drawer{display:flex;align-items:center;overflow-wrap:anywhere}.occ-value.sc-ir-rate-parity-drawer{font-variant-numeric:tabular-nums;text-align:end;white-space:nowrap}.occ-value--key.sc-ir-rate-parity-drawer{font-weight:var(--wa-font-weight-bold)}.occ-bar--official.sc-ir-rate-parity-drawer{--indicator-color:var(--wa-color-danger-fill-loud)}.occ-bar--lowest.sc-ir-rate-parity-drawer{--indicator-color:var(--wa-color-success-fill-loud)}@media (max-width: 575px){ir-drawer.sc-ir-rate-parity-drawer::part(header){flex-wrap:wrap;row-gap:var(--wa-space-2xs)}ir-drawer.sc-ir-rate-parity-drawer::part(header-actions){order:-1;flex:1 0 100%;justify-content:space-between;padding-inline-start:0}ir-drawer.sc-ir-rate-parity-drawer::part(title){flex-basis:100%;padding-inline-end:var(--wa-form-control-padding-block)}.channels__rows.sc-ir-rate-parity-drawer{grid-template-columns:minmax(0, 1fr);row-gap:var(--wa-space-s)}.occ-row.sc-ir-rate-parity-drawer{display:grid;grid-template-columns:minmax(0, 1fr) auto;align-items:end;gap:var(--wa-space-2xs) var(--wa-space-s)}.occ-bar.sc-ir-rate-parity-drawer{grid-row:2;grid-column:1 / -1}}`;

const DISCOUNTS_URL = 'https://x.igloorooms.com/manage/acpromodiscounts.aspx';
const IGLOOROOMS_LOGO_URL = 'https://x.igloorooms.com/app-assets/images/portrait/small/avatar-s-19.png';
const IrRateParityDrawer = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
        this.rateParityDrawerClosed = createEvent(this, "rateParityDrawerClosed", 7);
    }
    open;
    /** The alert row to display. */
    item;
    /** When the run that produced `item` checked the rates (the alert's `run_datetime_utc`, UTC). Omitted, no dates show. */
    checkedAt;
    get el() { return getElement(this); }
    /** Emitted when the drawer is dismissed. */
    rateParityDrawerClosed;
    handleDrawerHide = (event) => {
        event.stopImmediatePropagation();
        event.stopPropagation();
        this.rateParityDrawerClosed.emit({ source: event.detail?.source ?? this.el });
    };
    formatPrice(value) {
        return formatAmount(this.item.currency_symbol, value, { minimumFractionDigits: 0, maximumFractionDigits: 2 });
    }
    /** The same Google Hotels search as the property's row in the alert table. */
    renderGoogleHotelsLink() {
        return (h("ir-custom-button", { slot: "header-actions", class: "google-hotels-btn", size: "s", variant: "neutral", appearance: "outlined", href: getGoogleHotelsUrl(this.item), target: "_blank", rel: "noopener noreferrer", "data-testid": "rate-parity-google-hotels" }, h("wa-icon", { slot: "start", name: "google", family: "brands" }), t('Lcz_ViewOnGoogle', { fallback: 'View on Google' }), h("wa-icon", { slot: "end", name: "arrow-up-right-from-square", label: t('Lcz_OpensInNewTab', { fallback: 'Opens in a new tab' }) })));
    }
    /** A rate in the layout of ir-dashboard's summary cards: the figure beside an icon tile, the label under both. */
    renderRateCard(label, price, icon, tone) {
        return (h("wa-card", { class: "rate-card" }, h("span", { class: "rate-card__value", "data-testid": "rate-parity-rate-value" }, price), h("span", { class: `rate-card__icon rate-card__icon--${tone}`, "aria-hidden": "true" }, icon), h("span", { class: "rate-card__label", "data-testid": "rate-parity-rate-label" }, label)));
    }
    /** The direct rate first, then the resellers from the cheapest. */
    renderChannels(channels, maxPrice) {
        const { ac_id, checkin_date, checkout_date, direct_nightly, lowest_ota_nightly } = this.item;
        const sorted = [...channels].sort((a, b) => Number(b.is_official_site) - Number(a.is_official_site) || a.nightly_price - b.nightly_price);
        return (h("section", { class: "channels" }, h("div", { class: "channels__header" }, h("div", { class: "channels__title" }, h("h3", { class: "rate-parity__heading" }, t('Lcz_NightlyRateByChannel', { fallback: 'Nightly rate by channel' })), h("span", { class: "channels__stay", "data-testid": "rate-parity-stay" }, formatDate(checkin_date, 'MMM DD'), " ", h("wa-icon", { class: "ir-flip-rtl", name: "arrow-right" }), " ", formatDate(checkout_date, 'MMM DD'))), this.checkedAt && (h("p", { class: "channels__checked", "data-testid": "rate-parity-check-dates" }, formatRateParityCheckDates(this.checkedAt)))), h("div", { class: "channels__rows" }, sorted.map((channel, index) => {
            const isLowest = !channel.is_official_site && channel.nightly_price < direct_nightly && channel.nightly_price <= lowest_ota_nightly;
            return (h("div", { key: channel.channel_name, class: "occ-row", "data-testid": "rate-parity-channel" }, h("span", { class: "occ-label", "data-testid": "rate-parity-channel-name" }, h(ChannelLabel, { logoId: `rate-parity-logo-${ac_id}-${index}`, name: channel.channel_name, icon: channel.channel_icon })), h("wa-progress-bar", { class: `occ-bar ${channel.is_official_site ? 'occ-bar--official' : ''} ${isLowest ? 'occ-bar--lowest' : ''}`, value: this.barValue(channel.nightly_price, maxPrice), label: channel.channel_name }), h("span", { class: { 'occ-value': true, 'occ-value--key': channel.is_official_site || isLowest }, "data-testid": "rate-parity-channel-price" }, this.formatPrice(channel.nightly_price))));
        })), h("wa-callout", { size: "s", variant: "warning" }, h("wa-icon", { slot: "icon", name: "triangle-exclamation" }), t('Lcz_RateParityGoogleHotelsNote', { fallback: 'Rates observed on Google Hotels. Booking and cancellation conditions may vary.' }))));
    }
    renderContent() {
        const item = this.item;
        // Only channels that match or undercut the direct rate matter here.
        const channels = item.channels.filter(channel => channel.nightly_price <= item.direct_nightly);
        const maxPrice = Math.max(0, ...channels.map(channel => channel.nightly_price));
        const directRate = this.formatPrice(item.direct_nightly);
        const lowestRate = this.formatPrice(item.lowest_ota_nightly);
        return (h("div", { class: "rate-parity" }, h("div", { class: "rate-parity__summary" }, h("h3", { class: "rate-parity__verdict", "data-testid": "rate-parity-gap" }, h("span", { class: "rate-parity__verdict-text" }, t('Lcz_YourDirectRateIsHigher', { fallback: 'Your direct rate is %1 higher', params: [formatPercent(item.pct_higher, { maximumFractionDigits: 1 })] }))), h("div", { class: "rate-parity__rates", style: { '--count-chars': String(Math.max(directRate.length, lowestRate.length)) } }, this.renderRateCard(t('Lcz_YourOfficialWebsite', { fallback: 'Your official website' }), directRate, h("img", { class: "rate-card__logo", src: IGLOOROOMS_LOGO_URL, alt: "" }), 'danger'), this.renderRateCard(t('Lcz_LowestResellerRate', { fallback: 'Lowest reseller rate' }), lowestRate, h("wa-icon", { name: "tag" }), 'success'))), h("wa-divider", null), this.renderChannels(channels, maxPrice), h("wa-divider", null), h("section", { class: "rate-parity__fix", "data-testid": "rate-parity-fix" }, h("h3", { class: "rate-parity__heading" }, t('Lcz_HowToFix', { fallback: 'How to fix' })), h("p", null, t('Lcz_RateParityHowToFixNote', { fallback: 'Add a discount so that your direct rate matches or beats the lowest reseller rate.' })), h("ir-custom-button", { variant: "brand", appearance: "accent", href: DISCOUNTS_URL, target: "_blank", rel: "noopener noreferrer", "data-testid": "rate-parity-fix-link" }, t('Lcz_GoToDiscounts', { fallback: 'Go to Discounts' }), h("wa-icon", { slot: "end", name: "arrow-up-right-from-square" })))));
    }
    /** A value as a percentage of the highest one, rounded to 2 decimals. */
    barValue(value, max) {
        if (!max) {
            return 0;
        }
        return Math.round((value / max) * 10000) / 100;
    }
    render() {
        return (h("ir-drawer", { key: '5d835b33b85ec5f33c6b50dd83eafd4d80d04369', open: this.open, label: this.item?.property_name ?? '', onDrawerHide: this.handleDrawerHide, style: {
                '--ir-drawer-width': '40rem',
                '--ir-drawer-background-color': 'var(--wa-color-surface-default)',
            } }, this.item && this.renderGoogleHotelsLink(), this.item && this.renderContent()));
    }
};
IrRateParityDrawer.style = irRateParityDrawerCss();

export { IrRateParityDrawer as ir_rate_parity_drawer };
