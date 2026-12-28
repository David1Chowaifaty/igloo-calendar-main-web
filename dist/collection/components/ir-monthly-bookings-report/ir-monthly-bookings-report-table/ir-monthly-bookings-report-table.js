import { h } from "@stencil/core";
import moment from "moment";
import { formatAmount } from "../../../utils/utils";
import { formatDate } from "../../../utils/date/index";
import calendar_data from "../../../stores/calendar-data";
import { t } from "../../../services/locale/t";
import { formatCount, formatPercent } from "../../../utils/number";
export class IrMonthlyBookingsReportTable {
    reports = [];
    render() {
        return (h("wa-card", { key: '131b1935271b67a052c66a8ecc01cfa3493a66a3', class: "daily-occupancy-table__card" }, h("div", { key: '142f496bc0143729c17cbffdb658a501bf32b17a', class: 'table--container' }, h("table", { key: '7f0a6c4fa78b1ceeaa2f2e04a430b142b8124d51', class: "table data-table" }, h("thead", { key: '8bcf577b5ff08d700d1df025a657f3aed232ed53', class: "table-header" }, h("tr", { key: '4ae40a4c6f2e9eb4c1866ce289572f7c116debd0' }, h("th", { key: 'e039ea348d3df2d0fe73b81f9ea2807a6d673c8c', class: "text-center" }, t('Lcz_DateLabel', { fallback: 'Date' })), h("th", { key: '5579234e553a9c62d27340c5003eaae2cd366758', class: "text-center" }, t('Lcz_UnitsBooked', { fallback: 'Units booked' })), h("th", { key: '6cb5a51537f55de8f6466d4d16dc87ecd271283d', class: "text-center text-capitalize" }, t('Lcz_Adults', { fallback: 'adults' })), h("th", { key: '4d14487c2ca9b7cf02a637bb04c518b233621ef2', class: "text-center" }, t('Lcz_Children', { fallback: 'Children' })), h("th", { key: '31ad8d119d0cffeec03ae19e44500637d37fb625', class: "ir-text-end" }, h("ir-tooltip", { key: 'b188f61fa059c6f2e2b18813c4eed247bb9f0b0d', customSlot: true, message: t('Lcz_AverageDailyRate', { fallback: 'Average Daily Rate' }), alignment: "end" }, h("span", { key: '4869c6ea59cb33f597cf4527ad2825314cc597d1', slot: "tooltip-trigger" }, t('Lcz_Adr', { fallback: 'ADR' })))), h("th", { key: 'ff7fe7dd07bd5375ae8e674c518f0b639f3930c0', class: "ir-text-end" }, t('Lcz_RoomsRevenue', { fallback: 'Rooms revenue' })), h("th", { key: 'd7ffd186458d3cf39668ca588fd53c9309fab0cc' }, t('Lcz_Occupancy', { fallback: 'Occupancy' })))), h("tbody", { key: '360b6edac9e5dd742e742fe5a868da8e1cee46d2' }, this.reports.length === 0 && (h("tr", { key: 'c86c5b9189517ec8ff877a119d61c23b0ab7f962' }, h("td", { key: '6a8ee04da4ecc06b405abec60a5ad4ff2e5bb5d5', colSpan: 7, class: "empty-row" }, h("ir-empty-state", { key: 'f4ec162c095431c6c3f4f1ad6a97c97d7c341c94', message: t('Lcz_NoDataFound', { fallback: 'No data found' }) })))), this.reports.map(report => {
            const mainPercentage = formatPercent(parseFloat(report.occupancy_percent.toString()), { minimumFractionDigits: 2, maximumFractionDigits: 2 });
            const secondaryPercentage = report.last_year
                ? formatPercent(parseFloat(report.last_year.occupancy_percent.toString()), { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                : null;
            const reportDate = moment(report.day, 'YYYY-MM-DD');
            const isFutureDate = moment().isBefore(reportDate, 'dates');
            return (h("tr", { key: report.day, class: `ir-table-row ${isFutureDate ? 'future-report' : ''}` }, h("td", { class: "text-center" }, formatDate(report.day, { style: 'day-only' })), h("td", { class: "text-center" }, h("div", { class: "cell-stack" }, h("p", { class: report.last_year?.units_booked ? 'value--primary' : '' }, formatCount(report.units_booked)), report.last_year?.units_booked > 0 && h("p", { class: "value--previous" }, formatCount(report.last_year?.units_booked)))), h("td", { class: "text-center" }, h("div", { class: "cell-stack" }, h("p", { class: report.last_year?.total_guests ? 'value--primary' : '' }, formatCount(report.adults)), report.last_year?.total_guests > 0 && h("p", { class: "value--previous" }, formatCount(report.last_year?.adults)))), h("td", { class: "text-center" }, h("div", { class: "cell-stack" }, h("p", { class: report.last_year?.total_guests ? 'value--primary' : '' }, formatCount(report.children)), report.last_year?.total_guests > 0 && h("p", { class: "value--previous" }, formatCount(report.last_year?.children)))), h("td", { class: "ir-text-end" }, h("div", { class: "cell-stack" }, h("p", { class: report.last_year?.adr ? 'value--primary' : '' }, formatAmount(calendar_data.currency.symbol, report.adr)), report.last_year?.adr > 0 && h("p", { class: "value--previous" }, formatAmount(calendar_data.currency.symbol, report.last_year.adr)))), h("td", { class: "ir-text-end" }, h("div", { class: "cell-stack" }, h("p", { class: report.last_year?.rooms_revenue ? 'value--primary' : '' }, formatAmount(calendar_data.currency.symbol, report.rooms_revenue)), report.last_year?.rooms_revenue > 0 && h("p", { class: "value--previous" }, formatAmount(calendar_data.currency.symbol, report.last_year.rooms_revenue)))), h("td", null, h("div", { class: "cell-stack" }, h("div", { class: "occ-row" }, h("span", { class: "occ-label" }, mainPercentage), h("wa-progress-bar", { class: "occ-bar", value: parseFloat(report.occupancy_percent.toString()) })), report.last_year?.occupancy_percent > 0 && (h("div", { class: "occ-row" }, h("span", { class: "occ-label" }, secondaryPercentage), h("wa-progress-bar", { class: "occ-bar occ-bar--previous", value: parseFloat(report.last_year?.occupancy_percent?.toString()) })))))));
        })), h("tfoot", { key: 'e97100afaebb1fc4b5cec1d8a7a10f9cf086f60a' }, h("tr", { key: '3f618d4556ea6330da82eccf2bf34b196bbc6a91' }, h("td", { key: '5ec4d2d9c5d2adeea1e4d22c0f32cce8468bb614', colSpan: 6 }), h("td", { key: '090e968517b04e2da43c513a34ee0a5f99e36882', class: "legend-cell" }, h("div", { key: '4844985f39248729fdf09eb16af69a3535aead2a', class: "legend-row" }, h("div", { key: '0a3288976d1e31100389acbeba5f71339078a2ea', class: "legend-item" }, h("div", { key: '54e88a38e9ca9afac02d043158d8d49e326e12c1', class: "legend-dot legend-dot--current" }), h("p", { key: 'e24333a2036f4b3480327a736383c9562bff1e33' }, t('Lcz_SelectedPeriod', { fallback: 'Selected period' }))), h("div", { key: 'ae205adec981c72a5986d871fdf178096ea1f516', class: "legend-item" }, h("div", { key: 'daf4ae1bc11611133d7771f185debcbc30670343', class: "legend-dot legend-dot--previous" }), h("p", { key: '42ccd0fde6086266e17f90141adaac0fbbbebce7' }, t('Lcz_PreviousYear', { fallback: 'Previous year' })))))))))));
    }
    static get is() { return "ir-monthly-bookings-report-table"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-monthly-bookings-report-table.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-monthly-bookings-report-table.css"]
        };
    }
    static get properties() {
        return {
            "reports": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "DailyReport[]",
                    "resolved": "DailyReport[]",
                    "references": {
                        "DailyReport": {
                            "location": "import",
                            "path": "../types",
                            "id": "src/components/ir-monthly-bookings-report/types.ts::DailyReport",
                            "referenceLocation": "DailyReport"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "defaultValue": "[]"
            }
        };
    }
}
