import { h } from "@stencil/core";
import moment from "moment";
import calendar_data from "../../../stores/calendar-data";
import { t } from "../../../services/locale/t";
export class IrFinancialTable {
    financialActionsOpenSidebar;
    render() {
        return (h("div", { key: 'e1b027ad9eea589255569f815435ebff8db47a5d', class: "table-container h-100 p-1 m-0 mb-2 table-responsive" }, h("table", { key: '93b3bcd78ae5edc7a6ab7eab71ef92201c54bb95', class: "table", "data-testid": "hk_tasks_table" }, h("thead", { key: '7d6fcc27fda0bf684a3ce6aa0862c7c759287ec9', class: "table-header" }, h("tr", { key: '20f042ec2667069677dd96f7d8482561c63b83fe' }, h("th", { key: '9e0618a378bd70cc14e7726518ae3462bb09d5a3', class: "text-center" }, t('Lcz_DateLabel', { fallback: 'Date' })), h("th", { key: 'f01ef387bccfc5a9c64e4f1754475bae4f0aa0dc', class: "text-center" }, t('Lcz_Booking', { fallback: 'Booking' })), h("th", { key: '56412bb30f7cb63d86bfb67279d4ea69c996f7d2', class: "text-center" }, t('Lcz_ByDirect', { fallback: 'By direct' })), h("th", { key: 'f940a8aba978614d0e5af3f4a6d9e21dbaebf8f8', class: "ir-text-end" }, t('Lcz_Amount', { fallback: 'Amount' })), h("th", { key: '63f072a47af05809408182bf2f4caf05fdfdce01', class: "text-center" }))), h("tbody", { key: '4387e14f00e5df89c8842bbbf3e56767aa16c4f0' }, h("tr", { key: 'd9ffaea177d96c94e1bec47bb86b963add541919', class: "ir-table-row" }, h("td", { key: '14b11310fca3c9c882fa28a1156208c07d4d5478', class: "text-center" }, "1"), h("td", { key: '04858297e44342cc1a8a25ceb0d5f89828147ef2', class: "text-center" }, h("ir-button", { key: '6608dac6eb70245e696229d9c3f81f792680d85c', btn_color: "link", size: "sm", text: "31203720277", onClickHandler: () => {
                this.financialActionsOpenSidebar.emit({
                    type: 'booking',
                    payload: {
                        bookingNumber: 31203720277,
                    },
                });
            } })), h("td", { key: '67c2157b932ca6fe58c4846bbe40be7666c21f01', class: "text-center" }, "1"), h("td", { key: 'a3bb8cd6c35622ebe5c36a3af5f3dcbb0494fd95', class: "ir-text-end" }, "1"), h("td", { key: '12d3577de9e280119943fc8acf26c33d190ba7fa' }, h("ir-button", { key: 'b22b7bac59f2b04b57a5526d934281b26b59c6d6', size: "sm", text: t('Lcz_Pay', { fallback: 'Pay' }), onClickHandler: () => {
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
