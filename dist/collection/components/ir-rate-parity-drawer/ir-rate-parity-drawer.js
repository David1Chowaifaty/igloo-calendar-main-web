import { h } from "@stencil/core";
import { ChannelLabel } from "../ir-rate-parity-alert/ChannelLabel";
import { t } from "../../services/locale/t";
import { formatAmount, formatPercent } from "../../utils/number";
const DISCOUNTS_URL = 'https://x.igloorooms.com/manage/acpromodiscounts.aspx';
/**
 * Google Hotels rate parity details for one property: the official website rate against the
 * lowest reseller rate. Data-only (no fetching) so it can be reused outside the alert page.
 */
export class IrRateParityDrawer {
    open;
    /** The alert row to display. */
    item;
    el;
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
    renderContent() {
        const item = this.item;
        // Only channels that match or undercut the direct rate matter here.
        const channels = item.channels.filter(channel => channel.nightly_price <= item.direct_nightly);
        const maxPrice = Math.max(0, ...channels.map(channel => channel.nightly_price));
        return (h("div", { class: "rate-parity" }, h("div", { class: "rate-parity__rates" }, h("wa-callout", { variant: "danger", appearance: "filled", size: "m", "data-testid": "rate-parity-direct" }, h("p", null, t('Lcz_YourOfficialWebsite', { fallback: 'Your official website' })), h("strong", null, this.formatPrice(item.direct_nightly))), h("wa-callout", { variant: "success", appearance: "filled", size: "m", "data-testid": "rate-parity-lowest" }, h("p", null, t('Lcz_LowestResellerRate', { fallback: 'Lowest reseller rate' })), h("strong", null, this.formatPrice(item.lowest_ota_nightly)))), h("div", null, h("wa-badge", { variant: "danger", appearance: "filled", pill: true, style: { fontSize: 'var(--wa-font-size-m)' }, "data-testid": "rate-parity-gap" }, t('Lcz_YourDirectRateIsHigher', { fallback: 'Your direct rate is %1 higher', params: [formatPercent(item.pct_higher, { maximumFractionDigits: 1 })] }))), h("wa-divider", null), h("div", { class: "rate-parity__channels" }, channels.map((channel, index) => (h("div", { key: channel.channel_name, class: "occ-row", "data-testid": "rate-parity-channel" }, h("span", { class: "occ-label", "data-testid": "rate-parity-channel-name" }, h(ChannelLabel, { logoId: `rate-parity-logo-${item.ac_id}-${index}`, name: channel.channel_name, icon: channel.channel_icon, offerUrl: channel.offer_url })), h("wa-progress-bar", { class: `occ-bar ${channel.is_official_site ? 'occ-bar--official' : ''}`, value: this.barValue(channel.nightly_price, maxPrice), label: channel.channel_name }), h("span", { class: "occ-value", "data-testid": "rate-parity-channel-price" }, this.formatPrice(channel.nightly_price)))))), h("p", { class: "rate-parity__note", "data-testid": "rate-parity-note" }, t('Lcz_RateParityGoogleHotelsNote', { fallback: 'Rates observed on Google Hotels. Booking and cancellation conditions may vary.' })), h("wa-divider", null), h("section", { class: "rate-parity__fix", "data-testid": "rate-parity-fix" }, h("h3", { class: "rate-parity__heading" }, t('Lcz_HowToFix', { fallback: 'How to fix' })), h("p", null, t('Lcz_RateParityHowToFixNote', { fallback: 'Add a discount so that your direct rate matches or beats the lowest reseller rate.' })), h("ir-custom-button", { variant: "brand", appearance: "outlined", href: DISCOUNTS_URL, target: "_blank", rel: "noopener noreferrer", "data-testid": "rate-parity-fix-link" }, t('Lcz_GoToDiscounts', { fallback: 'Go to Discounts' }), h("wa-icon", { slot: "end", name: "arrow-up-right-from-square" })))));
    }
    /** Progress value: the price as a share of the highest channel price, rounded to 2 decimals. */
    barValue(price, maxPrice) {
        if (!maxPrice) {
            return 0;
        }
        return Math.round((price / maxPrice) * 10000) / 100;
    }
    render() {
        return (h("ir-drawer", { key: 'ecd8991064ff8267862267b13bfa8eb9a923b502', open: this.open, label: this.item?.property_name ?? '', onDrawerHide: this.handleDrawerHide, style: {
                '--ir-drawer-width': '40rem',
                '--ir-drawer-background-color': 'var(--wa-color-surface-default)',
            } }, this.item && this.renderContent()));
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
            }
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
}
