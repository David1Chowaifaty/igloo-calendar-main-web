import { h } from "@stencil/core";
import moment from "moment";
import calendar_data from "../../../stores/calendar-data";
import { t } from "../../../services/locale/t";
export class IrFinancialTable {
    financialActionsOpenSidebar;
    render() {
        return (h("div", { key: '82e2606fa712ca2a41390cabdd250d4fba83a54a', class: "table-container h-100 p-1 m-0 mb-2 table-responsive" }, h("table", { key: 'd1aedfdede796ea0e5b9473da2c03659918ace2d', class: "table", "data-testid": "hk_tasks_table" }, h("thead", { key: '8cc0b0111894bfbf2ce6a6062fbfe8cdfafefbe8', class: "table-header" }, h("tr", { key: 'd80eda8bbd40b783baf257d60d402445de18c53c' }, h("th", { key: '54ba22451567f4ea824ed7a88e885fef4deb1a9a', class: "text-center" }, t('Lcz_DateLabel', { fallback: 'Date' })), h("th", { key: '9705a255b338b285e258c1599bbf311263d63a8e', class: "text-center" }, t('Lcz_Booking', { fallback: 'Booking' })), h("th", { key: 'ac3cc5947486f000cc18fb5dd82bbcb6e0097dff', class: "text-center" }, t('Lcz_ByDirect', { fallback: 'By direct' })), h("th", { key: 'a0b65d1a289f667c836a9ddfeb34f457abdf2991', class: "ir-text-end" }, t('Lcz_Amount', { fallback: 'Amount' })), h("th", { key: '61f39a2d871cbbd16d7ecc5a23b602fca0400579', class: "text-center" }))), h("tbody", { key: '70aa349e9ec09c9ce62b9c459e9172a7accce90c' }, h("tr", { key: '3e3ccf86e7ab78b007f949e925709618eb8c630e', class: "ir-table-row" }, h("td", { key: '88215b057fe57ca00334256113519eef36e17fcb', class: "text-center" }, "1"), h("td", { key: 'a67262540f1400c3881b3dc4ff7d8d934d9e9236', class: "text-center" }, h("ir-button", { key: '8fbc78ef9c827e5a80e7837f8e39ac1c855f568c', btn_color: "link", size: "sm", text: "31203720277", onClickHandler: () => {
                this.financialActionsOpenSidebar.emit({
                    type: 'booking',
                    payload: {
                        bookingNumber: 31203720277,
                    },
                });
            } })), h("td", { key: 'e04db815fe473052d9befe724e2747288a174fdb', class: "text-center" }, "1"), h("td", { key: '862821ca91a8734fcab4dd1949bbbb8bbf33c7ee', class: "ir-text-end" }, "1"), h("td", { key: '7021c107db6e53a37d4ce8290877c461a8db6132' }, h("ir-button", { key: '09dc9a0ef2119418781a2afb14b82a881aa29207', size: "sm", text: t('Lcz_Pay', { fallback: 'Pay' }), onClickHandler: () => {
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
