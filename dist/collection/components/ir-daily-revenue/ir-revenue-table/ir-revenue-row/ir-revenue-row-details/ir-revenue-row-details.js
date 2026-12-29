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
        return (h(Host, { key: '083fdfbf090291134fef4f9300f90ceaa8ca6b38' }, h("div", { key: 'c137878e01fe3b8bf313891d9a88ebc18d7061b9', class: "ir-revenue-row-detail" }, h("div", { key: 'e7e691855c5343343df30f80b853c6fcbbac6c4c', class: "ir-revenue-row-detail__info" }, h("div", { key: '8454467c970471c82e31520f00a91422b355ba35', class: "ir-revenue-row-detail__time" }, h("span", { key: 'f3b107e544ba05a328c51422f5ab087abbeedcc8', class: "ir-revenue-row-detail__label" }, formatDate(this.payment.date, 'MMM DD, YYYY')), h("span", { key: '7dad16b1f940711d59d1f3b5accb42679ce92afb', class: "ir-revenue-row-detail__value" }, _formatTime(this.payment.hour.toString(), this.payment.minute.toString())), h("div", { key: '79ed53da6c737e87fbf56f53cf6889106c9db3c0', class: "ir-revenue-row-detail__amount" }, formatAmount(calendar_data.currency.symbol, this.payment.amount))), h("div", { key: '335e365bb7e5a83f323809d5f6e724a6360e40ef', class: "ir-revenue-row-detail__meta" }, h("div", { key: '8cef7523ee18146d20e1fccce6ac689e3a8ce764', class: "ir-revenue-row-detail__user" }, h("span", { key: 'be2fb3a03734188b2c659742b503e77837a1269d', class: "ir-revenue-row-detail__label ir-revenue-row-detail__label--capitalize" }, t('Lcz_User', { fallback: 'user' }), ":"), h("span", { key: 'efc19dfb9b19dfb6f7274f8ff5ae43ee10359e8f', class: "ir-revenue-row-detail__value" }, this.payment.user)), h("div", { key: '6a748f74a249cc6e8aaf56b1d706528b4c4946bb', class: "ir-revenue-row-detail__booking" }, h("ir-custom-button", { key: 'd573037e2d93d81faa4ad7047cb08f7c0ac153ca', link: true, style: { marginInlineStart: '1rem' }, onClickHandler: e => {
                e.stopImmediatePropagation();
                e.stopPropagation();
                this.revenueOpenSidebar.emit({
                    payload: {
                        bookingNumber: Number(this.payment.bookingNbr),
                    },
                    type: 'booking',
                });
            } }, formatBookingNumber(this.payment.bookingNbr))))), h("div", { key: '2770a2a9ecda6cff3023701b53f6ce9081d2920d', class: "ir-revenue-row-detail__amount" }, formatAmount(calendar_data.currency.symbol, this.payment.amount)))));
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
