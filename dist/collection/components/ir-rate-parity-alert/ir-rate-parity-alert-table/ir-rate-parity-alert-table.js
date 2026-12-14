import { h } from "@stencil/core";
import { t } from "../../../services/locale/t";
import { formatDateRange } from "../../../utils/date/index";
import { formatAmount, formatCount, formatPercent } from "../../../utils/number";
export class IrRateParityAlertTable {
    /** Rows to show, already filtered and sorted by the caller. */
    items = [];
    /** Emitted when the user asks for a row's channel-level details. */
    openRateParityDetails;
    renderRow(item) {
        const nightsLabel = item.los_nights === 1 ? t('Lcz_Night', { fallback: 'night' }) : t('Lcz_Nights', { fallback: 'nights' });
        const openDetails = () => this.openRateParityDetails.emit(item);
        return (h("tr", { key: item.ac_id, "data-testid": "rate-parity-row", class: { 'task-table-row ir-table-row': true } }, h("td", { class: "cell--left" }, h("div", { class: "cell-stack" }, h("ir-custom-button", { link: true, "data-testid": "rate-parity-property", onClickHandler: openDetails }, item.property_name), h("p", { class: "value--previous" }, item.aname, " \u00B7 ", item.country))), h("td", { class: "cell--left" }, h("div", { class: "cell-stack" }, h("p", { class: "value--primary" }, formatDateRange(item.checkin_date, item.checkout_date, 'MMM DD, YYYY')), h("p", { class: "value--previous" }, formatCount(item.los_nights), " ", nightsLabel))), h("td", { class: "cell--right" }, h("div", { class: "cell-stack" }, h("p", { class: "value--primary" }, formatAmount(item.currency_symbol, item.direct_nightly)), item.direct_room_name && h("p", { class: "value--previous" }, item.direct_room_name))), h("td", { class: "cell--right" }, h("div", { class: "cell-stack" }, h("p", { class: "value--primary" }, formatAmount(item.currency_symbol, item.lowest_ota_nightly)), h("p", { class: "value--previous" }, item.lowest_ota_name))), h("td", { class: "cell--right" }, h("wa-badge", { variant: "danger", appearance: "filled", pill: true, "data-testid": "rate-parity-gap" }, formatPercent(item.pct_higher, { maximumFractionDigits: 1, signDisplay: 'always' }))), h("td", { class: "cell--right" }, h("ir-custom-button", { link: true, "data-testid": "rate-parity-view-more", onClickHandler: openDetails }, t('Lcz_ViewMore', { fallback: 'View more' })))));
    }
    render() {
        const records = this.items ?? [];
        if (records.length === 0) {
            return (h("wa-card", { class: "channel-table__card" }, h("div", { class: "channel-table__empty-wrapper" }, h("ir-empty-state", { message: t('Lcz_NoDataFound', { fallback: 'No data found' }) }))));
        }
        return (h("wa-card", { class: "channel-table__card" }, h("div", { class: "channel-table__scroll" }, h("table", { class: "table data-table" }, h("thead", { class: "table-header" }, h("tr", null, h("th", { class: "cell--left" }, t('Lcz_Property', { fallback: 'Property' })), h("th", { class: "cell--left" }, t('Lcz_Dates', { fallback: 'Dates' })), h("th", { class: "cell--right" }, t('Lcz_DirectRate', { fallback: 'Direct rate' })), h("th", { class: "cell--right" }, t('Lcz_LowestOta', { fallback: 'Lowest OTA' })), h("th", { class: "cell--right" }, t('Lcz_Difference', { fallback: 'Difference' })), h("th", { class: "cell--right" }, h("span", { class: "sr-only" }, t('Lcz_Actions', { fallback: 'Actions' }))))), h("tbody", null, records.map(item => this.renderRow(item)))))));
    }
    static get is() { return "ir-rate-parity-alert-table"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-rate-parity-alert-table.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-rate-parity-alert-table.css"]
        };
    }
    static get properties() {
        return {
            "items": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "RateParityAlertItem[]",
                    "resolved": "RateParityAlertItem[]",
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
                    "text": "Rows to show, already filtered and sorted by the caller."
                },
                "getter": false,
                "setter": false,
                "defaultValue": "[]"
            }
        };
    }
    static get events() {
        return [{
                "method": "openRateParityDetails",
                "name": "openRateParityDetails",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the user asks for a row's channel-level details."
                },
                "complexType": {
                    "original": "RateParityAlertItem",
                    "resolved": "RateParityAlertItem",
                    "references": {
                        "RateParityAlertItem": {
                            "location": "import",
                            "path": "@/services/system/types",
                            "id": "src/services/system/types.ts::RateParityAlertItem",
                            "referenceLocation": "RateParityAlertItem"
                        }
                    }
                }
            }];
    }
}
