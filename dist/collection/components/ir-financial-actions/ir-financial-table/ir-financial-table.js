import { h } from "@stencil/core";
import moment from "moment";
import calendar_data from "../../../stores/calendar-data";
import { t } from "../../../services/locale/t";
export class IrFinancialTable {
    financialActionsOpenSidebar;
    render() {
        return (h("div", { key: '72b61226ca38b3a7f0090abb4a2e6b4c5b5c57b7', class: "table-container h-100 p-1 m-0 mb-2 table-responsive" }, h("table", { key: 'f211aade2d18aeb2a8c460e9ab98fe2353b035d3', class: "table", "data-testid": "hk_tasks_table" }, h("thead", { key: '683634c7d736610f6a0e8fe16c9a476b2847be2e', class: "table-header" }, h("tr", { key: '8cb78d1f4b0ec6fee5b7f9979628e3d431515a9c' }, h("th", { key: '40d122336c7c924b2ad022ad11d9062d145ffe95', class: "text-center" }, t('Lcz_DateLabel', { fallback: 'Date' })), h("th", { key: 'a5c234146b795e08b956de60036aafb932cf01ee', class: "text-center" }, t('Lcz_Booking', { fallback: 'Booking' })), h("th", { key: '8ca0e1cda1d10095bb4167edea2b8f1007e29046', class: "text-center" }, t('Lcz_ByDirect', { fallback: 'By direct' })), h("th", { key: '128cdda25a31c38a4ef520276a2556da8ef13e81', class: "ir-text-end" }, t('Lcz_Amount', { fallback: 'Amount' })), h("th", { key: 'f7290adb63c70b1e96948632d10c7fcc8e95c4a9', class: "text-center" }))), h("tbody", { key: '08b9b839191e1b263edb608ff5feed201aea4f3c' }, h("tr", { key: '8163b47000d214f2683e3672afb2ed42847cb737', class: "ir-table-row" }, h("td", { key: '3e7146760e7620ec3bbdcf7fec72a2119d65f0b7', class: "text-center" }, "1"), h("td", { key: '0b32c143939feb0da726890b1ff3f1c86dd68fa1', class: "text-center" }, h("ir-button", { key: '84aedfa230426f78132ed0bb17b0ea4999ddafa0', btn_color: "link", size: "sm", text: "31203720277", onClickHandler: () => {
                this.financialActionsOpenSidebar.emit({
                    type: 'booking',
                    payload: {
                        bookingNumber: 31203720277,
                    },
                });
            } })), h("td", { key: '6cdb705701952bccb158f85cc8f7af1c9dc64a39', class: "text-center" }, "1"), h("td", { key: 'b09467113006ebf9f351bded7f491f552e862ae5', class: "ir-text-end" }, "1"), h("td", { key: '541deee755e5f615503c3cc09acc8ce204df67f0' }, h("ir-button", { key: 'ebed88bf1fcec9963b216a573d46108ef2e2a3ba', size: "sm", text: t('Lcz_Pay', { fallback: 'Pay' }), onClickHandler: () => {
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
