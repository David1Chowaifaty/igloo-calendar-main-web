import { BookingListingAppService } from "../../../../services/app/booking-listing.service";
import localizedWords from "../../../../stores/localization.store";
import { formatAmount, formatFullLocation } from "../../../../utils/utils";
import { h } from "@stencil/core";
import moment from "moment/min/moment-with-locales";
export class IrBookingCard {
    constructor() {
        this.aff = false;
        this.bookingListingAppService = new BookingListingAppService();
    }
    componentWillLoad() {
        if (!this.booking) {
            return;
        }
        this.init();
    }
    handleBookingChange(newValue) {
        if (newValue) {
            this.init();
        }
    }
    getBadgeVariant(booking) {
        const { code } = booking.status;
        if (booking.is_requested_to_cancel || code === '003') {
            return 'error';
        }
        if (code === '001') {
            return 'pending';
        }
        else if (code === '002') {
            return 'success';
        }
        return 'error';
    }
    init() {
        this.totalNights = moment(this.booking.to_date).diff(moment(this.booking.from_date), 'days');
    }
    render() {
        var _a;
        const { cancel, payment, view } = this.bookingListingAppService.getBookingActions(this.booking);
        return (h("div", { class: "relative flex flex-col space-y-1.5 rounded-xl  bg-gray-100 p-6 text-sm ", key: this.booking.booking_nbr }, this.aff && (h("div", { key: '440d28438f82594316291a99f3203ed0cb0d9815', class: "" }, h("span", { key: '88c3c093f51d8c2c28547ecbc1dc0c50fa4ad825', class: "font-medium" }, this.booking.property.name), h("span", { key: 'c142a340892618a1f6a64c3847530b54096da2be', class: "mx-2 text-xs text-gray-700" }, formatFullLocation(this.booking.property)))), h("div", { key: 'b004715583a8e161c2e3a12fd6a6e942a0c0a4f0', class: "flex items-center justify-between text-base" }, h("h3", { key: '60973c82f4f0d1db42541d31e32cc59c0a5ce662', class: " font-semibold leading-none tracking-tight" }, localizedWords.entries.Lcz_BookingReference, ": ", this.booking.booking_nbr), h("p", { key: 'd302aeec0ebfa6ab8f86a9228c501bbe5773a5b4', class: 'font-semibold' }, formatAmount(this.booking.total, this.booking.currency.code))), h("p", { key: '49d6ab5e8f67de53bfcf8749de57645f61dc15da' }, h("span", { key: '3c6a9ad460818b3307bc9569494d6a37180fee36', class: "font-medium" }, localizedWords.entries.Lcz_BookedOn, ": "), moment(this.booking.booked_on.date, 'YYYY-MM-DD').format('DD-MMM-YYYY')), h("p", { key: '2bd6ceaca91d6baadcd403af2e9a81f9eb958e54' }, h("span", { key: '5a7e4356fa7c601bd3c76f2f65f767b60db97ab4', class: "font-medium" }, localizedWords.entries.Lcz_CheckIn, ": "), moment(this.booking.from_date, 'YYYY-MM-DD').format('ddd, DD MMM YYYY')), h("p", { key: '2ce9afc8a0915089aabcff7a3aec1db8b09c801f' }, h("span", { key: '6460f5bc657604c5498f25a8506697acddb07a70', class: "font-medium lowercase" }, localizedWords.entries.Lcz_Duration, ": "), this.totalNights, " ", this.totalNights > 1 ? localizedWords.entries.Lcz_Nights : localizedWords.entries.Lcz_night), h("p", { key: 'f2c0ee48d2824c02f16e1e4837ad18998454d230', class: "flex items-center" }, h("ir-badge", { key: '3edf66821fc6a3c3aca7d1591db919e4ff047b14', backgroundShown: false, label: ((_a = this.booking) === null || _a === void 0 ? void 0 : _a.is_requested_to_cancel) ? localizedWords.entries.Lcz_Cancellation_Requested : this.booking.status.description, variant: this.getBadgeVariant(this.booking) })), (view.show || payment.show || cancel.show) && (h("div", { key: '2db44be2bd74e6effd643fd12c849f0ed28e0490', class: "mt-2.5 flex flex-col items-center justify-end gap-2.5 pt-2" }, payment.show && h("ir-button", { key: 'ffb409ee40cbdf7e23fb028f91ca635316cfb24e', class: 'w-full', label: payment.label, onButtonClick: () => this.optionClicked.emit({ tag: 'pay', id: 2 }) }), cancel.show && h("ir-button", { key: 'a88e42ed88293e1b91595687bc819a74fab342ee', class: "w-full", variants: "outline", label: cancel.label, onButtonClick: () => this.optionClicked.emit({ tag: 'cancel', id: 3 }) }), view.show && h("ir-button", { key: '18b1864d0c753237380ebc196f7f0d0007f106f7', class: "w-full", variants: "outline", label: view.label, onButtonClick: () => this.optionClicked.emit({ tag: 'view', id: 1 }) })))));
    }
    static get is() { return "ir-booking-card"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-booking-card.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-booking-card.css"]
        };
    }
    static get properties() {
        return {
            "booking": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "Booking",
                    "resolved": "Booking",
                    "references": {
                        "Booking": {
                            "location": "import",
                            "path": "@/models/booking.dto",
                            "id": "src/models/booking.dto.ts::Booking"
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
            },
            "aff": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "attribute": "aff",
                "reflect": false,
                "defaultValue": "false"
            }
        };
    }
    static get events() {
        return [{
                "method": "optionClicked",
                "name": "optionClicked",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "complexType": {
                    "original": "{ tag: string; id: number }",
                    "resolved": "{ tag: string; id: number; }",
                    "references": {}
                }
            }];
    }
    static get watchers() {
        return [{
                "propName": "booking",
                "methodName": "handleBookingChange"
            }];
    }
}
//# sourceMappingURL=ir-booking-card.js.map
