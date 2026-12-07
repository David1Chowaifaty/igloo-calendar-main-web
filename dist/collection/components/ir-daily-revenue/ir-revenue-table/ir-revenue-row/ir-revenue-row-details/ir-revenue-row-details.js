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
        return (h(Host, { key: '0b27b0f59054e72a9cf4e09a136e9a4a167e6795' }, h("div", { key: '9b9cf446c0b3aea976f1c0cd347a85fe4ca38e37', class: "ir-revenue-row-detail" }, h("div", { key: 'ea51d1120fffdc1f828c6f3b721f8e3eea8148c9', class: "ir-revenue-row-detail__info" }, h("div", { key: '8943f27af46aa4532ea958007ec38d17a1cd8168', class: "ir-revenue-row-detail__time" }, h("span", { key: 'cbe19315c1dbc4aaad29a37966fb6769472ca5f7', class: "ir-revenue-row-detail__label" }, formatDate(this.payment.date, 'MMM DD, YYYY')), h("span", { key: '008e5385e643bc9feb879b6dda6193f76a331711', class: "ir-revenue-row-detail__value" }, _formatTime(this.payment.hour.toString(), this.payment.minute.toString())), h("div", { key: 'a9290f922978f1c3b845c1ed82c53436bb0a73d7', class: "ir-revenue-row-detail__amount" }, formatAmount(calendar_data.currency.symbol, this.payment.amount))), h("div", { key: '140a41bf24a65d74f9127f5dc432a58b980b767b', class: "ir-revenue-row-detail__meta" }, h("div", { key: '2f89ad881e0061f42bd5b2e20603f0f1d3095070', class: "ir-revenue-row-detail__user" }, h("span", { key: 'e23a57ba676c24e787e1d07ea9d86a66a4c4f7ad', class: "ir-revenue-row-detail__label ir-revenue-row-detail__label--capitalize" }, t('Lcz_User', { fallback: 'user' }), ":"), h("span", { key: 'd6bf079b0240d41bf653caab6ebad9f44d614e56', class: "ir-revenue-row-detail__value" }, this.payment.user)), h("div", { key: 'b7c9bda7c1ca255826e34b9214efa182c267c87b', class: "ir-revenue-row-detail__booking" }, h("ir-custom-button", { key: 'b3c241f24736f1f52f1dde47636f0f12ba5ed233', link: true, style: { marginInlineStart: '1rem' }, onClickHandler: e => {
                e.stopImmediatePropagation();
                e.stopPropagation();
                this.revenueOpenSidebar.emit({
                    payload: {
                        bookingNumber: Number(this.payment.bookingNbr),
                    },
                    type: 'booking',
                });
            } }, formatBookingNumber(this.payment.bookingNbr))))), h("div", { key: '60e30cfc6dede9ff781aa0b485805a23668b1e57', class: "ir-revenue-row-detail__amount" }, formatAmount(calendar_data.currency.symbol, this.payment.amount)))));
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
