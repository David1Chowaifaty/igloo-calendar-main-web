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
        return (h("wa-card", { key: '82ddd9a330a749f42aba8a29177a956c4bb2ecbd', class: "daily-occupancy-table__card" }, h("div", { key: '65f2f6075687cd03368cd56b42097143a778aa55', class: 'table--container' }, h("table", { key: '4a6ee9fa841111bff2515df9d99c05338953f916', class: "table data-table" }, h("thead", { key: '5e64c66e76b60267bd9c0d733256dc17660b1522', class: "table-header" }, h("tr", { key: '0d3f6c7e442028856299d0730193b21ba11d42a1' }, h("th", { key: 'f6597b2fedb2ce8806b27b5f6df85fe56bdd3ae4', class: "text-center" }, t('Lcz_DateLabel', { fallback: 'Date' })), h("th", { key: 'b1fa3c3535539ec1b6265778dff3738ae123adf2', class: "text-center" }, t('Lcz_UnitsBooked', { fallback: 'Units booked' })), h("th", { key: '0d4ef62ff8deaa539113b4cfe6604d8df5968051', class: "text-center text-capitalize" }, t('Lcz_Adults', { fallback: 'adults' })), h("th", { key: '45aab8fb631644c85aa97c995507702b5904fae2', class: "text-center" }, t('Lcz_Children', { fallback: 'Children' })), h("th", { key: '2efd37269d707bd38dcb2af303bb0e9a1eca8c44', class: "ir-text-end" }, h("ir-tooltip", { key: '4bae863584d593cbdc364d56e3b4972e8c3331b4', customSlot: true, message: t('Lcz_AverageDailyRate', { fallback: 'Average Daily Rate' }), alignment: "end" }, h("span", { key: '3d4d125118a75518fe62f7ecf18943e34702b410', slot: "tooltip-trigger" }, t('Lcz_Adr', { fallback: 'ADR' })))), h("th", { key: '8d70cc01b3c1ff640288ce5825d58ad7a0b83c8b', class: "ir-text-end" }, t('Lcz_RoomsRevenue', { fallback: 'Rooms revenue' })), h("th", { key: 'd69e4d0f8393c913c0d2008d415dced5c2dddc3c' }, t('Lcz_Occupancy', { fallback: 'Occupancy' })))), h("tbody", { key: '3b8d96aa40c9101ad7127dc757714345368df38f' }, this.reports.length === 0 && (h("tr", { key: '3f93f9b7dfbe74932777ed8abde52cd1e9419ddb' }, h("td", { key: '39a5a368ccc79bf2f9022a9de4319dc1c535f182', colSpan: 7, class: "empty-row" }, h("ir-empty-state", { key: '66520bf1bd307473816157771521741bc15557da', message: t('Lcz_NoDataFound', { fallback: 'No data found' }) })))), this.reports.map(report => {
            const mainPercentage = formatPercent(parseFloat(report.occupancy_percent.toString()), { minimumFractionDigits: 2, maximumFractionDigits: 2 });
            const secondaryPercentage = report.last_year
                ? formatPercent(parseFloat(report.last_year.occupancy_percent.toString()), { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                : null;
            const reportDate = moment(report.day, 'YYYY-MM-DD');
            const isFutureDate = moment().isBefore(reportDate, 'dates');
            return (h("tr", { key: report.day, class: `ir-table-row ${isFutureDate ? 'future-report' : ''}` }, h("td", { class: "text-center" }, formatDate(report.day, { style: 'day-only' })), h("td", { class: "text-center" }, h("div", { class: "cell-stack" }, h("p", { class: report.last_year?.units_booked ? 'value--primary' : '' }, formatCount(report.units_booked)), report.last_year?.units_booked > 0 && h("p", { class: "value--previous" }, formatCount(report.last_year?.units_booked)))), h("td", { class: "text-center" }, h("div", { class: "cell-stack" }, h("p", { class: report.last_year?.total_guests ? 'value--primary' : '' }, formatCount(report.adults)), report.last_year?.total_guests > 0 && h("p", { class: "value--previous" }, formatCount(report.last_year?.adults)))), h("td", { class: "text-center" }, h("div", { class: "cell-stack" }, h("p", { class: report.last_year?.total_guests ? 'value--primary' : '' }, formatCount(report.children)), report.last_year?.total_guests > 0 && h("p", { class: "value--previous" }, formatCount(report.last_year?.children)))), h("td", { class: "ir-text-end" }, h("div", { class: "cell-stack" }, h("p", { class: report.last_year?.adr ? 'value--primary' : '' }, formatAmount(calendar_data.currency.symbol, report.adr)), report.last_year?.adr > 0 && h("p", { class: "value--previous" }, formatAmount(calendar_data.currency.symbol, report.last_year.adr)))), h("td", { class: "ir-text-end" }, h("div", { class: "cell-stack" }, h("p", { class: report.last_year?.rooms_revenue ? 'value--primary' : '' }, formatAmount(calendar_data.currency.symbol, report.rooms_revenue)), report.last_year?.rooms_revenue > 0 && h("p", { class: "value--previous" }, formatAmount(calendar_data.currency.symbol, report.last_year.rooms_revenue)))), h("td", null, h("div", { class: "cell-stack" }, h("div", { class: "occ-row" }, h("span", { class: "occ-label" }, mainPercentage), h("wa-progress-bar", { class: "occ-bar", value: parseFloat(report.occupancy_percent.toString()) })), report.last_year?.occupancy_percent > 0 && (h("div", { class: "occ-row" }, h("span", { class: "occ-label" }, secondaryPercentage), h("wa-progress-bar", { class: "occ-bar occ-bar--previous", value: parseFloat(report.last_year?.occupancy_percent?.toString()) })))))));
        })), h("tfoot", { key: '6fe503510f18feeced4704dfd489ded5dd311b9f' }, h("tr", { key: '1996968e71be49dcc55204a7f3a9ba95b146fe64' }, h("td", { key: 'a40ec170f5166425458e4fef4d23c36abbcf026c', colSpan: 6 }), h("td", { key: 'c81674f5eec82e1e725acb96bdff8598501fe9a6', class: "legend-cell" }, h("div", { key: '7f1752f69249f989bd01a3f64378ee1475177efc', class: "legend-row" }, h("div", { key: 'e9f54bf146e783340b9f47e4da212153480645b8', class: "legend-item" }, h("div", { key: 'ebf58834fe89a73af0352defc4e4b486a3d26aba', class: "legend-dot legend-dot--current" }), h("p", { key: '62ab6c3b85cb76e36f7a5bb5f4facdcab546dcb8' }, t('Lcz_SelectedPeriod', { fallback: 'Selected period' }))), h("div", { key: 'f423c8f3fd1714ee3fd1fcb5a677953bf62bd6b0', class: "legend-item" }, h("div", { key: '63bef19fa62d55c500615f602883d1cd63a4080d', class: "legend-dot legend-dot--previous" }), h("p", { key: '524db2788a66bee34bd1c4ec7389dd552fcfc0c4' }, t('Lcz_PreviousYear', { fallback: 'Previous year' })))))))))));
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
