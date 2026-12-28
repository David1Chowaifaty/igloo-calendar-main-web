import { h } from "@stencil/core";
import moment from "moment";
import calendar_data from "../../../stores/calendar-data";
import { t } from "../../../services/locale/t";
export class IrFinancialTable {
    financialActionsOpenSidebar;
    render() {
        return (h("div", { key: '184cd65c7a76e404f13991862348a3662164c464', class: "table-container h-100 p-1 m-0 mb-2 table-responsive" }, h("table", { key: '98a488341510a39813971d55bfd844c40d19341c', class: "table", "data-testid": "hk_tasks_table" }, h("thead", { key: 'ee090fccaa9a47f5b8604a43f913a109c71219a9', class: "table-header" }, h("tr", { key: 'ff78c76d8c5ef09c6480aa48658c6ef6ebc084b3' }, h("th", { key: '468ab3a89fcf6c03aa28ce460b8a32a2f16a8d33', class: "text-center" }, t('Lcz_DateLabel', { fallback: 'Date' })), h("th", { key: 'a72107c24dbeec69983f65e03b80fb3158976502', class: "text-center" }, t('Lcz_Booking', { fallback: 'Booking' })), h("th", { key: '1339a22cc6b4b84c600a793c19fc6594c202f20a', class: "text-center" }, t('Lcz_ByDirect', { fallback: 'By direct' })), h("th", { key: '11adec23390596b2ab22986987cfed4c1171a87d', class: "ir-text-end" }, t('Lcz_Amount', { fallback: 'Amount' })), h("th", { key: '9d3431fdac0afb61a553b709700a997ffb47fdb4', class: "text-center" }))), h("tbody", { key: '0106f264db04732fdd20e2371b5eef998228a136' }, h("tr", { key: '38cd8291cfb4a19f2c00a984575c6bcd622587f4', class: "ir-table-row" }, h("td", { key: '1c48a77ef608b5d387f28ca5ab1f3ac4515fd7fa', class: "text-center" }, "1"), h("td", { key: 'a8d7e5918543fea24d3b4a1a9dc85dda1a982972', class: "text-center" }, h("ir-button", { key: '228e09e011d8533e75d476a7b5cc5fbac822cfc1', btn_color: "link", size: "sm", text: "31203720277", onClickHandler: () => {
                this.financialActionsOpenSidebar.emit({
                    type: 'booking',
                    payload: {
                        bookingNumber: 31203720277,
                    },
                });
            } })), h("td", { key: '9e534b957c0392a8a693b25b5604b78015e3dbe3', class: "text-center" }, "1"), h("td", { key: '2b6deb42087bf15dbf7eed77ec0a55ae7bf4318b', class: "ir-text-end" }, "1"), h("td", { key: 'f33d4dc9f18dabc59f4ee13012d203548e995afd' }, h("ir-button", { key: '155fc77bdeffca04958f170997dd1f73fdd3338b', size: "sm", text: t('Lcz_Pay', { fallback: 'Pay' }), onClickHandler: () => {
                this.financialActionsOpenSidebar.emit({
                    type: 'payment',
                    payload: {
                        payment: {
                            id: -1,
                            date: moment().format('YYYY-MM-DD'),
                            amount: 120,
                            currency: calendar_data.currency,
                            designation: '',
                            reference: '',
                        },
                        bookingNumber: 31203720277,
                        booking: null,
                    },
                });
            } })))))));
    }
    static get is() { return "ir-financial-table"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-financial-table.css", "../../../common/table.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-financial-table.css", "../../../common/table.css"]
        };
    }
    static get events() {
        return [{
                "method": "financialActionsOpenSidebar",
                "name": "financialActionsOpenSidebar",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "complexType": {
                    "original": "SidebarOpenEvent",
                    "resolved": "{ type: \"booking\"; payload: { bookingNumber: number; }; } | { type: \"payment\"; payload: { payment: Payment; bookingNumber: number; booking: Booking; }; }",
                    "references": {
                        "SidebarOpenEvent": {
                            "location": "import",
                            "path": "../types",
                            "id": "src/components/ir-financial-actions/types.ts::SidebarOpenEvent",
                            "referenceLocation": "SidebarOpenEvent"
                        }
                    }
                }
            }];
    }
}
