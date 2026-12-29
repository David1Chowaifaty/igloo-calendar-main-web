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
        return (h("wa-card", { key: '3c123e3a9ff92e3b763b86c45b71d21370a70d68', class: "daily-occupancy-table__card" }, h("div", { key: 'd5a4e481c2e848f823790f94e5df7a60d8b2bf91', class: 'table--container' }, h("table", { key: '38ba299762189ba997832f25a875f7b5b9792413', class: "table data-table" }, h("thead", { key: '3d89d546c4e99241fd0c41a9afbd43ad4d8b8f24', class: "table-header" }, h("tr", { key: '7550854d0c74a1c9284b8238ec406c58145da17d' }, h("th", { key: '245da516f1bf7e1746678578207a753d1b99ad5a', class: "text-center" }, t('Lcz_DateLabel', { fallback: 'Date' })), h("th", { key: '0459ec44413a7c536d43327ebc244ddd31747885', class: "text-center" }, t('Lcz_UnitsBooked', { fallback: 'Units booked' })), h("th", { key: '298906078baa042ddd9b51f3eb0836313ccac8c1', class: "text-center text-capitalize" }, t('Lcz_Adults', { fallback: 'adults' })), h("th", { key: 'fda46848be31ff2ef78b7325b3d07edff3a93782', class: "text-center" }, t('Lcz_Children', { fallback: 'Children' })), h("th", { key: '0989c60cb4e3fd816491c5b7f92df49e8ca8a120', class: "ir-text-end" }, h("ir-tooltip", { key: 'd3ac656fac3243ff4be46168814bdf6766e80677', customSlot: true, message: t('Lcz_AverageDailyRate', { fallback: 'Average Daily Rate' }), alignment: "end" }, h("span", { key: '1ff177589ab1da174b32d3511017c75d011e0e32', slot: "tooltip-trigger" }, t('Lcz_Adr', { fallback: 'ADR' })))), h("th", { key: '2b9066ff23005386ada398aa6ca942dc62d7a9c2', class: "ir-text-end" }, t('Lcz_RoomsRevenue', { fallback: 'Rooms revenue' })), h("th", { key: 'ddeae6def74c3c9d7dd7656518bd15d7b702acfb' }, t('Lcz_Occupancy', { fallback: 'Occupancy' })))), h("tbody", { key: '508206a4a64ac3719c4ad5d22ecd8267c11de62a' }, this.reports.length === 0 && (h("tr", { key: 'a2e89c0f51565075c2adc1aaef44bbfba3a9abe4' }, h("td", { key: '46f80d95f39d72c1acb42ad5bad963d0c8aa8d43', colSpan: 7, class: "empty-row" }, h("ir-empty-state", { key: 'c17c40886bb922d1ba56bfa0a991ebbafb75922a', message: t('Lcz_NoDataFound', { fallback: 'No data found' }) })))), this.reports.map(report => {
            const mainPercentage = formatPercent(parseFloat(report.occupancy_percent.toString()), { minimumFractionDigits: 2, maximumFractionDigits: 2 });
            const secondaryPercentage = report.last_year
                ? formatPercent(parseFloat(report.last_year.occupancy_percent.toString()), { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                : null;
            const reportDate = moment(report.day, 'YYYY-MM-DD');
            const isFutureDate = moment().isBefore(reportDate, 'dates');
            return (h("tr", { key: report.day, class: `ir-table-row ${isFutureDate ? 'future-report' : ''}` }, h("td", { class: "text-center" }, formatDate(report.day, { style: 'day-only' })), h("td", { class: "text-center" }, h("div", { class: "cell-stack" }, h("p", { class: report.last_year?.units_booked ? 'value--primary' : '' }, formatCount(report.units_booked)), report.last_year?.units_booked > 0 && h("p", { class: "value--previous" }, formatCount(report.last_year?.units_booked)))), h("td", { class: "text-center" }, h("div", { class: "cell-stack" }, h("p", { class: report.last_year?.total_guests ? 'value--primary' : '' }, formatCount(report.adults)), report.last_year?.total_guests > 0 && h("p", { class: "value--previous" }, formatCount(report.last_year?.adults)))), h("td", { class: "text-center" }, h("div", { class: "cell-stack" }, h("p", { class: report.last_year?.total_guests ? 'value--primary' : '' }, formatCount(report.children)), report.last_year?.total_guests > 0 && h("p", { class: "value--previous" }, formatCount(report.last_year?.children)))), h("td", { class: "ir-text-end" }, h("div", { class: "cell-stack" }, h("p", { class: report.last_year?.adr ? 'value--primary' : '' }, formatAmount(calendar_data.currency.symbol, report.adr)), report.last_year?.adr > 0 && h("p", { class: "value--previous" }, formatAmount(calendar_data.currency.symbol, report.last_year.adr)))), h("td", { class: "ir-text-end" }, h("div", { class: "cell-stack" }, h("p", { class: report.last_year?.rooms_revenue ? 'value--primary' : '' }, formatAmount(calendar_data.currency.symbol, report.rooms_revenue)), report.last_year?.rooms_revenue > 0 && h("p", { class: "value--previous" }, formatAmount(calendar_data.currency.symbol, report.last_year.rooms_revenue)))), h("td", null, h("div", { class: "cell-stack" }, h("div", { class: "occ-row" }, h("span", { class: "occ-label" }, mainPercentage), h("wa-progress-bar", { class: "occ-bar", value: parseFloat(report.occupancy_percent.toString()) })), report.last_year?.occupancy_percent > 0 && (h("div", { class: "occ-row" }, h("span", { class: "occ-label" }, secondaryPercentage), h("wa-progress-bar", { class: "occ-bar occ-bar--previous", value: parseFloat(report.last_year?.occupancy_percent?.toString()) })))))));
        })), h("tfoot", { key: 'a69c25409e072baa2b30e6be2cb9dcac73f6cf3c' }, h("tr", { key: '3576d3a2e64da89444c96e30b7601091bc936508' }, h("td", { key: '80707a41efc2203bbfe4c6945fc531ae27e4a895', colSpan: 6 }), h("td", { key: '5ef668bc77e014eee49d65115f4c0e3c046207df', class: "legend-cell" }, h("div", { key: '6d5d175514a2479dc6e069c5c62e49c17262477b', class: "legend-row" }, h("div", { key: 'd2fe68e1943d4bd65580a205241439bfd328a3da', class: "legend-item" }, h("div", { key: '9d02469fa04e68d32af81ac924bbd4419b398796', class: "legend-dot legend-dot--current" }), h("p", { key: '41fc6919515b70be6cdf4d713de3f99a02117834' }, t('Lcz_SelectedPeriod', { fallback: 'Selected period' }))), h("div", { key: '1c99c4beeed427f2936173d580b35e0e8f984cb4', class: "legend-item" }, h("div", { key: 'aaaeb6ae62bb582e2a171eb3812928087ec1cf1e', class: "legend-dot legend-dot--previous" }), h("p", { key: '79de393e62361b77344dc044348467ac9369cf17' }, t('Lcz_PreviousYear', { fallback: 'Previous year' })))))))))));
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
