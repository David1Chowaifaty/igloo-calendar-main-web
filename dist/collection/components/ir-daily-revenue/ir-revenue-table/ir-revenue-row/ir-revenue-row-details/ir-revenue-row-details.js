import { Host, h } from "@stencil/core";
import { formatAmount, formatBookingNumber } from "../../../../../utils/number";
import { formatDate } from "../../../../../utils/date/index";
import calendar_data from "../../../../../stores/calendar-data";
import { _formatTime } from "../../../../ir-booking-details/functions";
import { t } from "../../../../../services/locale/t";
export class IrRevenueRowDetails {
    payment;
    revenueOpenSidebar;
    render() {
        return (h(Host, { key: '157ed13cab1a9b70442be99496dec61a81196736' }, h("div", { key: 'b297be0e391a4e398fa423a8e2f32a91a8eea132', class: "ir-revenue-row-detail" }, h("div", { key: '3bffe6c1c6b51c6a1701f2412d6ac8b53c5f2606', class: "ir-revenue-row-detail__info" }, h("div", { key: '6d1d90f6e6991f86179353aff6ad3d4026b1604a', class: "ir-revenue-row-detail__time" }, h("span", { key: 'd52434a6452b222ca23707231a616723182e87a1', class: "ir-revenue-row-detail__label" }, formatDate(this.payment.date, 'MMM DD, YYYY')), h("span", { key: '216527be61743a674a4b79ff38319d2e58da5bfb', class: "ir-revenue-row-detail__value" }, _formatTime(this.payment.hour.toString(), this.payment.minute.toString())), h("div", { key: 'bbc8b7993e9b6f3c6d72c00fee0b345613e5de21', class: "ir-revenue-row-detail__amount" }, formatAmount(calendar_data.currency.symbol, this.payment.amount))), h("div", { key: '7ddae3367caf57dd30ee95c131d28d19bcd5a871', class: "ir-revenue-row-detail__meta" }, h("div", { key: 'a932811f1750b7c42c0a02a54c7091cba4fd545c', class: "ir-revenue-row-detail__user" }, h("span", { key: '860e6fbfb12b3484ab04b25b0815b5d751218b68', class: "ir-revenue-row-detail__label ir-revenue-row-detail__label--capitalize" }, t('Lcz_User', { fallback: 'user' }), ":"), h("span", { key: 'd5513e2b2285e5aeb4ddef4c5555f148b08a37f6', class: "ir-revenue-row-detail__value" }, this.payment.user)), h("div", { key: 'efd0e7ea4e91f0f2c796cb3b0331f5f69e51a75f', class: "ir-revenue-row-detail__booking" }, h("ir-custom-button", { key: 'ddeefecec512579a0912970385410fefc436f258', link: true, style: { marginInlineStart: '1rem' }, onClickHandler: e => {
                e.stopImmediatePropagation();
                e.stopPropagation();
                this.revenueOpenSidebar.emit({
                    payload: {
                        bookingNumber: Number(this.payment.bookingNbr),
                    },
                    type: 'booking',
                });
            } }, formatBookingNumber(this.payment.bookingNbr))))), h("div", { key: '3a118aca6f4e6794c06b597425ce38c43ca8203b', class: "ir-revenue-row-detail__amount" }, formatAmount(calendar_data.currency.symbol, this.payment.amount)))));
    }
    static get is() { return "ir-revenue-row-details"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-revenue-row-details.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-revenue-row-details.css"]
        };
    }
    static get properties() {
        return {
            "payment": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "FolioPayment",
                    "resolved": "FolioPayment",
                    "references": {
                        "FolioPayment": {
                            "location": "import",
                            "path": "@/components",
                            "id": "src/components.d.ts::FolioPayment",
                            "referenceLocation": "FolioPayment"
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
                "setter": false
            }
        };
    }
    static get events() {
        return [{
                "method": "revenueOpenSidebar",
                "name": "revenueOpenSidebar",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "complexType": {
                    "original": "SidebarOpenEvent",
                    "resolved": "{ type: \"booking\"; payload: { bookingNumber: number; }; }",
                    "references": {
                        "SidebarOpenEvent": {
                            "location": "import",
                            "path": "@/components/ir-daily-revenue/types",
                            "id": "src/components/ir-daily-revenue/types.ts::SidebarOpenEvent",
                            "referenceLocation": "SidebarOpenEvent"
                        }
                    }
                }
            }];
    }
}
