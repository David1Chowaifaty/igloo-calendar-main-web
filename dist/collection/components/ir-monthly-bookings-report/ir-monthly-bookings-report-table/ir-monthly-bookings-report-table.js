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
        return (h("wa-card", { key: '418850efaf3aed20aee6883a520c3895b5285297', class: "daily-occupancy-table__card" }, h("div", { key: 'af92a8ff9e33046beceb658763fe8f393cab1763', class: 'table--container' }, h("table", { key: '614f9576e968f72f77d938772351dab51ee4500b', class: "table data-table" }, h("thead", { key: '36355257cfeb4354889174df9fa73ab2ef8957ca', class: "table-header" }, h("tr", { key: '48539d5d366b405983b599ec80c5c5657e254eb0' }, h("th", { key: '125ac87c216bdf60377d700b57ded5af88d8325b', class: "text-center" }, t('Lcz_DateLabel', { fallback: 'Date' })), h("th", { key: '32066027bb66d21d41d82b3358e4b9f6decb2384', class: "text-center" }, t('Lcz_UnitsBooked', { fallback: 'Units booked' })), h("th", { key: 'd0d4d3b9e73c3973770cd761d246fa820df15318', class: "text-center text-capitalize" }, t('Lcz_Adults', { fallback: 'adults' })), h("th", { key: 'ceda684405241b4761e12db0b01af974c4ff04c2', class: "text-center" }, t('Lcz_Children', { fallback: 'Children' })), h("th", { key: '7bf7a4a5a99829182677c271e0d272288e1f1934', class: "ir-text-end" }, h("ir-tooltip", { key: 'f8cbc55bc71380de847df89c1a07b9f31a3fb51a', customSlot: true, message: t('Lcz_AverageDailyRate', { fallback: 'Average Daily Rate' }), alignment: "end" }, h("span", { key: '94d592956a9425cad0d5c2187130eb5f1576ddef', slot: "tooltip-trigger" }, t('Lcz_Adr', { fallback: 'ADR' })))), h("th", { key: '20b7e00a7cc482583423c67bfc6057fec82c8c49', class: "ir-text-end" }, t('Lcz_RoomsRevenue', { fallback: 'Rooms revenue' })), h("th", { key: '7b4c979f272d425d11467b4ebca2fb5480ffe51f' }, t('Lcz_Occupancy', { fallback: 'Occupancy' })))), h("tbody", { key: '714bc3a6d245c7355cc4e8809650b7414b5e376d' }, this.reports.length === 0 && (h("tr", { key: '8d9865d0e3194471fc5528897fa3ec74ddcce92a' }, h("td", { key: 'c954eac6337beed09ebcd925d5e3220d3e6cdace', colSpan: 7, class: "empty-row" }, h("ir-empty-state", { key: 'a115c322db4e9fefec0326eb1ba6c51c5de38e0b', message: t('Lcz_NoDataFound', { fallback: 'No data found' }) })))), this.reports.map(report => {
            const mainPercentage = formatPercent(parseFloat(report.occupancy_percent.toString()), { minimumFractionDigits: 2, maximumFractionDigits: 2 });
            const secondaryPercentage = report.last_year
                ? formatPercent(parseFloat(report.last_year.occupancy_percent.toString()), { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                : null;
            const reportDate = moment(report.day, 'YYYY-MM-DD');
            const isFutureDate = moment().isBefore(reportDate, 'dates');
            return (h("tr", { key: report.day, class: `ir-table-row ${isFutureDate ? 'future-report' : ''}` }, h("td", { class: "text-center" }, formatDate(report.day, { style: 'day-only' })), h("td", { class: "text-center" }, h("div", { class: "cell-stack" }, h("p", { class: report.last_year?.units_booked ? 'value--primary' : '' }, formatCount(report.units_booked)), report.last_year?.units_booked > 0 && h("p", { class: "value--previous" }, formatCount(report.last_year?.units_booked)))), h("td", { class: "text-center" }, h("div", { class: "cell-stack" }, h("p", { class: report.last_year?.total_guests ? 'value--primary' : '' }, formatCount(report.adults)), report.last_year?.total_guests > 0 && h("p", { class: "value--previous" }, formatCount(report.last_year?.adults)))), h("td", { class: "text-center" }, h("div", { class: "cell-stack" }, h("p", { class: report.last_year?.total_guests ? 'value--primary' : '' }, formatCount(report.children)), report.last_year?.total_guests > 0 && h("p", { class: "value--previous" }, formatCount(report.last_year?.children)))), h("td", { class: "ir-text-end" }, h("div", { class: "cell-stack" }, h("p", { class: report.last_year?.adr ? 'value--primary' : '' }, formatAmount(calendar_data.currency.symbol, report.adr)), report.last_year?.adr > 0 && h("p", { class: "value--previous" }, formatAmount(calendar_data.currency.symbol, report.last_year.adr)))), h("td", { class: "ir-text-end" }, h("div", { class: "cell-stack" }, h("p", { class: report.last_year?.rooms_revenue ? 'value--primary' : '' }, formatAmount(calendar_data.currency.symbol, report.rooms_revenue)), report.last_year?.rooms_revenue > 0 && h("p", { class: "value--previous" }, formatAmount(calendar_data.currency.symbol, report.last_year.rooms_revenue)))), h("td", null, h("div", { class: "cell-stack" }, h("div", { class: "occ-row" }, h("span", { class: "occ-label" }, mainPercentage), h("wa-progress-bar", { class: "occ-bar", value: parseFloat(report.occupancy_percent.toString()) })), report.last_year?.occupancy_percent > 0 && (h("div", { class: "occ-row" }, h("span", { class: "occ-label" }, secondaryPercentage), h("wa-progress-bar", { class: "occ-bar occ-bar--previous", value: parseFloat(report.last_year?.occupancy_percent?.toString()) })))))));
        })), h("tfoot", { key: '6487d3cc2d3dc1dc0af9a2805a028bbc4b75f18c' }, h("tr", { key: 'a181df665638bd88ce7e386bce50aa3cb58a707f' }, h("td", { key: '847eb0ada4f4ad02f7207fd867ce95dacca2be00', colSpan: 6 }), h("td", { key: '5087001599e0fc758159699ca8c06d81020ddd40', class: "legend-cell" }, h("div", { key: '0090a49437c7cac9dcfb2f091acd3522dd8a043c', class: "legend-row" }, h("div", { key: '149ad9e046b2113cfac7f0a1bb47e6e9d1ecdf4b', class: "legend-item" }, h("div", { key: 'ef6c4df16e8dc3f5506d70d56dda0acbf29b593c', class: "legend-dot legend-dot--current" }), h("p", { key: '11ae70042f10dc612c204d98e9c49dbb99bb20e5' }, t('Lcz_SelectedPeriod', { fallback: 'Selected period' }))), h("div", { key: 'e07c3cb93bf6475d0890691635e6274085045aff', class: "legend-item" }, h("div", { key: 'e9b00deb5c0d1144a1a9b27104ec932215c34384', class: "legend-dot legend-dot--previous" }), h("p", { key: 'ecceb2eeec63f4141b2653fb7dfd264b81169f54' }, t('Lcz_PreviousYear', { fallback: 'Previous year' })))))))))));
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
