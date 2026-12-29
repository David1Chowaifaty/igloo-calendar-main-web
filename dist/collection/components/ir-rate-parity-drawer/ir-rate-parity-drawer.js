import { h } from "@stencil/core";
import { ChannelLabel } from "../ir-rate-parity-alert/ChannelLabel";
import { formatRateParityCheckDates, getGoogleHotelsUrl } from "../ir-rate-parity-alert/utils";
import { t } from "../../services/locale/t";
import { formatDate } from "../../utils/date/index";
import { formatAmount, formatPercent } from "../../utils/number";
const DISCOUNTS_URL = 'https://x.igloorooms.com/manage/acpromodiscounts.aspx';
const IGLOOROOMS_LOGO_URL = 'https://x.igloorooms.com/app-assets/images/portrait/small/avatar-s-19.png';
/**
 * Google Hotels rate parity details for one property: the official website rate against the
 * lowest reseller rate, and the smart discount that closes the gap. The rates come in as `item`; only the smart discount
 * loads and saves by itself, with the ticket its host already set.
 */
export class IrRateParityDrawer {
    open;
    /** The alert row to display. */
    item;
    /** When the run that produced `item` checked the rates (the alert's `run_datetime_utc`, UTC). Omitted, no dates show. */
    checkedAt;
    /** Whether the smart discount has loaded, so there is something to save. */
    canSave = false;
    isSaving = false;
    el;
    /** Emitted when the drawer is dismissed. */
    rateParityDrawerClosed;
    smartDiscount;
    /** Each opening loads the smart discount again. */
    handleOpenChange() {
        this.canSave = false;
    }
    handleDrawerHide = (event) => {
        event.stopImmediatePropagation();
        event.stopPropagation();
        this.rateParityDrawerClosed.emit({ source: event.detail?.source ?? this.el });
    };
    close = () => {
        this.rateParityDrawerClosed.emit({ source: this.el });
    };
    /** Closes once saved, as the other drawers do; stays open when something needs correcting or failed. */
    saveSmartDiscount = async () => {
        this.isSaving = true;
        const isSaved = await this.smartDiscount.save();
        this.isSaving = false;
        if (isSaved) {
            this.close();
        }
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
        return (h("div", { class: "rate-parity" }, h("div", { class: "rate-parity__summary" }, h("h3", { class: "rate-parity__verdict", "data-testid": "rate-parity-gap" }, h("span", { class: "rate-parity__verdict-text" }, t('Lcz_YourDirectRateIsHigher', { fallback: 'Your direct rate is %1 higher', params: [formatPercent(item.pct_higher, { maximumFractionDigits: 1 })] }))), h("div", { class: "rate-parity__rates", style: { '--count-chars': String(Math.max(directRate.length, lowestRate.length)) } }, this.renderRateCard(t('Lcz_YourOfficialWebsite', { fallback: 'Your official website' }), directRate, h("img", { class: "rate-card__logo", src: IGLOOROOMS_LOGO_URL, alt: "" }), 'danger'), this.renderRateCard(t('Lcz_LowestResellerRate', { fallback: 'Lowest reseller rate' }), lowestRate, h("wa-icon", { name: "tag" }), 'success'))), h("wa-divider", null), this.renderChannels(channels, maxPrice), h("wa-divider", null), h("section", { class: "rate-parity__fix", "data-testid": "rate-parity-fix" }, h("h3", { class: "rate-parity__heading" }, t('Lcz_HowToFix', { fallback: 'How to fix' })), h("p", null, t('Lcz_RateParityHowToFixNote', { fallback: 'Add a discount so that your direct rate matches or beats the lowest reseller rate.' })), h("ir-custom-button", { variant: "brand", appearance: "accent", href: DISCOUNTS_URL, target: "_blank", rel: "noopener noreferrer", "data-testid": "rate-parity-fix-link" }, t('Lcz_GoToDiscounts', { fallback: 'Go to Discounts' }), h("wa-icon", { slot: "end", name: "arrow-up-right-from-square" })), this.open && (h("ir-smart-discount", { ref: el => (this.smartDiscount = el), class: "rate-parity__smart-discount", propertyid: item.ac_id, onSmartDiscountReadyChange: e => (this.canSave = e.detail) })))));
    }
    /** A value as a percentage of the highest one, rounded to 2 decimals. */
    barValue(value, max) {
        if (!max) {
            return 0;
        }
        return Math.round((value / max) * 10000) / 100;
    }
    render() {
        return (h("ir-drawer", { key: '5ed1f02efb132c04fa801c959735228ef146f4fd', open: this.open, label: this.item?.property_name ?? '', onDrawerHide: this.handleDrawerHide, style: {
                '--ir-drawer-width': '40rem',
                '--ir-drawer-background-color': 'var(--wa-color-surface-default)',
            } }, this.item && this.renderGoogleHotelsLink(), this.item && this.renderContent(), h("div", { key: 'c56722e870d8a5f49027196a11622ab649e31e8c', slot: "footer", class: "ir__drawer-footer" }, h("ir-custom-button", { key: 'd96b9a70bfc0025a8453634021cd4e33e7fbc9c6', size: "m", appearance: "filled", variant: "neutral", onClickHandler: this.close }, t('Lcz_Cancel', { fallback: 'Cancel' })), h("ir-custom-button", { key: '6445d5adc29e204be92932f3fabb67fdffc5d6d4', size: "m", variant: "brand", disabled: !this.canSave, loading: this.isSaving, onClickHandler: this.saveSmartDiscount }, t('Lcz_Save', { fallback: 'Save' })))));
    }
    static get is() { return "ir-rate-parity-drawer"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-rate-parity-drawer.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-rate-parity-drawer.css"]
        };
    }
    static get properties() {
        return {
            "open": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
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
                "reflect": true,
                "attribute": "open"
            },
            "item": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "RateParityAlertItem | null",
                    "resolved": "RateParityAlertItem",
                    "references": {
                        "RateParityAlertItem": {
                            "location": "import",
                            "path": "@/services/system/types",
                            "id": "src/services/system/types.ts::RateParityAlertItem",
                            "referenceLocation": "RateParityAlertItem"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The alert row to display."
                },
                "getter": false,
                "setter": false
            },
            "checkedAt": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "When the run that produced `item` checked the rates (the alert's `run_datetime_utc`, UTC). Omitted, no dates show."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "checked-at"
            }
        };
    }
    static get states() {
        return {
            "canSave": {},
            "isSaving": {}
        };
    }
    static get events() {
        return [{
                "method": "rateParityDrawerClosed",
                "name": "rateParityDrawerClosed",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the drawer is dismissed."
                },
                "complexType": {
                    "original": "{ source: Element }",
                    "resolved": "{ source: Element; }",
                    "references": {
                        "Element": {
                            "location": "import",
                            "path": "@stencil/core",
                            "id": "node_modules::Element",
                            "referenceLocation": "Element"
                        }
                    }
                }
            }];
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "open",
                "methodName": "handleOpenChange"
            }];
    }
}
