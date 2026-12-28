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
        return (h("wa-card", { key: '7ef8742cdd4f7dea9ded45f0f3d74498f22fc17b', class: "daily-occupancy-table__card" }, h("div", { key: 'e1c5935329ec4d37ff0afc78c5aba0d52d2e1a11', class: 'table--container' }, h("table", { key: '787723c1c18362c723929ce1d33f4d18800a1d5a', class: "table data-table" }, h("thead", { key: 'ee6844aef75a8a7eb309976034bab9060e3d354e', class: "table-header" }, h("tr", { key: '664bd09e36f40b99b7a0662f3a9738da5951ea96' }, h("th", { key: '32c15e5fbf943904c32808fdc21468f735eb9550', class: "text-center" }, t('Lcz_DateLabel', { fallback: 'Date' })), h("th", { key: 'b9060de5f0c3e58a847cb75d977fb83dd3a55a4c', class: "text-center" }, t('Lcz_UnitsBooked', { fallback: 'Units booked' })), h("th", { key: '485760a5404c5fc67ac62e00b0c3f90a09657e64', class: "text-center text-capitalize" }, t('Lcz_Adults', { fallback: 'adults' })), h("th", { key: '651024265fe21051358cb44d8f020c5fdafadf6e', class: "text-center" }, t('Lcz_Children', { fallback: 'Children' })), h("th", { key: '2eb0dee8b563feec55b4ccad5671449b79faf7de', class: "ir-text-end" }, h("ir-tooltip", { key: '7ac33b1dcb0ad5ba8a9f3a9f1780c98822c671a2', customSlot: true, message: t('Lcz_AverageDailyRate', { fallback: 'Average Daily Rate' }), alignment: "end" }, h("span", { key: 'bf1b943895b6564b45b4e8203828c27738683a36', slot: "tooltip-trigger" }, t('Lcz_Adr', { fallback: 'ADR' })))), h("th", { key: '22e980587da9ca391fbf82c211fc0c51bbc8185f', class: "ir-text-end" }, t('Lcz_RoomsRevenue', { fallback: 'Rooms revenue' })), h("th", { key: 'c2c6e0530777aa8975c6585f038d0fb81233ead9' }, t('Lcz_Occupancy', { fallback: 'Occupancy' })))), h("tbody", { key: '0502a9e43792859030b48d381079ecec258fe4c8' }, this.reports.length === 0 && (h("tr", { key: '6830531bbbf132024d6c0c98f5dce5c29a76eb89' }, h("td", { key: '88c588f5d06063e488fb3754754f13924e1c7119', colSpan: 7, class: "empty-row" }, h("ir-empty-state", { key: '4b956d441d6658a71c67208ca9a2f10e8f4566c7', message: t('Lcz_NoDataFound', { fallback: 'No data found' }) })))), this.reports.map(report => {
            const mainPercentage = formatPercent(parseFloat(report.occupancy_percent.toString()), { minimumFractionDigits: 2, maximumFractionDigits: 2 });
            const secondaryPercentage = report.last_year
                ? formatPercent(parseFloat(report.last_year.occupancy_percent.toString()), { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                : null;
            const reportDate = moment(report.day, 'YYYY-MM-DD');
            const isFutureDate = moment().isBefore(reportDate, 'dates');
            return (h("tr", { key: report.day, class: `ir-table-row ${isFutureDate ? 'future-report' : ''}` }, h("td", { class: "text-center" }, formatDate(report.day, { style: 'day-only' })), h("td", { class: "text-center" }, h("div", { class: "cell-stack" }, h("p", { class: report.last_year?.units_booked ? 'value--primary' : '' }, formatCount(report.units_booked)), report.last_year?.units_booked > 0 && h("p", { class: "value--previous" }, formatCount(report.last_year?.units_booked)))), h("td", { class: "text-center" }, h("div", { class: "cell-stack" }, h("p", { class: report.last_year?.total_guests ? 'value--primary' : '' }, formatCount(report.adults)), report.last_year?.total_guests > 0 && h("p", { class: "value--previous" }, formatCount(report.last_year?.adults)))), h("td", { class: "text-center" }, h("div", { class: "cell-stack" }, h("p", { class: report.last_year?.total_guests ? 'value--primary' : '' }, formatCount(report.children)), report.last_year?.total_guests > 0 && h("p", { class: "value--previous" }, formatCount(report.last_year?.children)))), h("td", { class: "ir-text-end" }, h("div", { class: "cell-stack" }, h("p", { class: report.last_year?.adr ? 'value--primary' : '' }, formatAmount(calendar_data.currency.symbol, report.adr)), report.last_year?.adr > 0 && h("p", { class: "value--previous" }, formatAmount(calendar_data.currency.symbol, report.last_year.adr)))), h("td", { class: "ir-text-end" }, h("div", { class: "cell-stack" }, h("p", { class: report.last_year?.rooms_revenue ? 'value--primary' : '' }, formatAmount(calendar_data.currency.symbol, report.rooms_revenue)), report.last_year?.rooms_revenue > 0 && h("p", { class: "value--previous" }, formatAmount(calendar_data.currency.symbol, report.last_year.rooms_revenue)))), h("td", null, h("div", { class: "cell-stack" }, h("div", { class: "occ-row" }, h("span", { class: "occ-label" }, mainPercentage), h("wa-progress-bar", { class: "occ-bar", value: parseFloat(report.occupancy_percent.toString()) })), report.last_year?.occupancy_percent > 0 && (h("div", { class: "occ-row" }, h("span", { class: "occ-label" }, secondaryPercentage), h("wa-progress-bar", { class: "occ-bar occ-bar--previous", value: parseFloat(report.last_year?.occupancy_percent?.toString()) })))))));
        })), h("tfoot", { key: '6c1c4d2f15ee6bd41d90fb8e8e6166ba05b36121' }, h("tr", { key: '28c00cc8131d5101043f5632a74b4bdc990b51da' }, h("td", { key: '691b1ed98f78c0da261f3a92b9946103afed4cc1', colSpan: 6 }), h("td", { key: '060821bf732a400d21ea3f30e75c605ede86bfc6', class: "legend-cell" }, h("div", { key: '0310aebe5e7cd3ca84794a7b215a5bb1b7df0b80', class: "legend-row" }, h("div", { key: 'ad5a272e82c0b09a6b25e7079e611e38e02766d7', class: "legend-item" }, h("div", { key: 'e0c3fc9340631da5611410aed569acb7af425fc4', class: "legend-dot legend-dot--current" }), h("p", { key: '4f9634814a5659c2787a43aaf5923674edf411d3' }, t('Lcz_SelectedPeriod', { fallback: 'Selected period' }))), h("div", { key: '5996e34ab1d187d3f587a1f6e63955103d7e39a3', class: "legend-item" }, h("div", { key: '5d28cc520a80dd4a2c563eb093300200422c3e57', class: "legend-dot legend-dot--previous" }), h("p", { key: '95be09915556954c148d7c1ad1fc8a63332664e3' }, t('Lcz_PreviousYear', { fallback: 'Previous year' })))))))))));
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
