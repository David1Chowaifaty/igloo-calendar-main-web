import { h } from "@stencil/core";
import moment from "moment";
import calendar_data from "../../../stores/calendar-data";
import { t } from "../../../services/locale/t";
export class IrFinancialTable {
    financialActionsOpenSidebar;
    render() {
        return (h("div", { key: '13a26c17859441ff6730f1011ef811c02a749fa8', class: "table-container h-100 p-1 m-0 mb-2 table-responsive" }, h("table", { key: 'ea6526cfea52d10b2e1c22015b0536ca5deac315', class: "table", "data-testid": "hk_tasks_table" }, h("thead", { key: '759fc6c7cbe8d7ac3f0c503882d8034cbfe6f5e3', class: "table-header" }, h("tr", { key: 'bf2ecfee542047adaa88ea7cc41a7c34264277b0' }, h("th", { key: '24e6b071c5336ce501383d09983817e918a68683', class: "text-center" }, t('Lcz_DateLabel', { fallback: 'Date' })), h("th", { key: '0a5867975da8b2886b6d5a64bca26b9357c41fc5', class: "text-center" }, t('Lcz_Booking', { fallback: 'Booking' })), h("th", { key: '89c315e79c6b1048cc5101c6cc18bdebbd2c4c65', class: "text-center" }, t('Lcz_ByDirect', { fallback: 'By direct' })), h("th", { key: '91eb2cecf92d169183f1c340d374e253203fb72e', class: "ir-text-end" }, t('Lcz_Amount', { fallback: 'Amount' })), h("th", { key: 'bff3b35df77b4d22a993600b9c97d14304a04ffb', class: "text-center" }))), h("tbody", { key: '8d3d65da5218f3419cf29eadf01d37d2e8ca6a1b' }, h("tr", { key: 'e1c25226383e3f6fffe00b98c9e354dd9069489b', class: "ir-table-row" }, h("td", { key: 'fe7b0e7664a39020332597eb0e9c85aaebdb1091', class: "text-center" }, "1"), h("td", { key: '90935a93bd27c870aae2ad30c8df32699ac7cfe6', class: "text-center" }, h("ir-button", { key: 'c77144e902be829717616c1b20ab4c7fc7c724d4', btn_color: "link", size: "sm", text: "31203720277", onClickHandler: () => {
                this.financialActionsOpenSidebar.emit({
                    type: 'booking',
                    payload: {
                        bookingNumber: 31203720277,
                    },
                });
            } })), h("td", { key: '3e5b2971fc43ab721e7ec4b458f280b6f8bc43f9', class: "text-center" }, "1"), h("td", { key: 'c651d9c478cb9a677404510b8ac22767c86d70cd', class: "ir-text-end" }, "1"), h("td", { key: 'f080a2163026d5556746070f936922569102df0f' }, h("ir-button", { key: 'c032259bf57fa4505a23d231161973f9dd70607a', size: "sm", text: t('Lcz_Pay', { fallback: 'Pay' }), onClickHandler: () => {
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
