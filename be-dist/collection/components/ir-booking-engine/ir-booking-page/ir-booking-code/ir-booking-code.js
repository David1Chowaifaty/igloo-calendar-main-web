import app_store from "../../../../stores/app.store";
import booking_store from "../../../../stores/booking";
import localizedWords from "../../../../stores/localization.store";
import { validateAgentCode } from "../../../../utils/utils";
import { Host, h } from "@stencil/core";
export class IrBookingCode {
    handleSubmit(e) {
        e.preventDefault();
        if (app_store.app_data.isAgentMode) {
            return this.clearAgent();
        }
        this.validationMessage = null;
        if (!validateAgentCode(this.code)) {
            return (this.validationMessage = { error: true, message: localizedWords.entries.Lcz_InvalidAgentCode });
        }
        this.validationMessage = { error: false, message: this.code };
        this.code = '';
        this.closeDialog.emit(null);
        this.resetBooking.emit('partialReset');
    }
    async clearAgent() {
        if (!app_store.app_data.isAgentMode) {
            return;
        }
        app_store.app_data = Object.assign(Object.assign({}, app_store.app_data), { isAgentMode: false });
        booking_store.bookingAvailabilityParams = Object.assign(Object.assign({}, booking_store.bookingAvailabilityParams), { agent: null, agent_code: null });
        this.closeDialog.emit(null);
        this.resetBooking.emit('partialReset');
    }
    render() {
        var _a, _b;
        return (h(Host, { key: '155a5e01793bbfece93a2e462cd690be62143466' }, h("form", { key: 'ae3d6469c94c20a8c4ecb2199c41042731e39dca', onSubmit: this.handleSubmit.bind(this), class: "p-4 sm:p-6" }, h("h1", { key: 'e6480bffbceebb0c2b4ecd478d3dd87a0fd0eb7d', class: "title" }, localizedWords.entries.Lcz_HaveAgentorCoporate, " "), h("ir-input", { key: '7f96e1c5c4c30126b4aae6c0878cd60b6924b66b', value: this.code, error: (_a = this.validationMessage) === null || _a === void 0 ? void 0 : _a.error, onTextChanged: e => (this.code = e.detail), autofocus: true, inputId: "booking_code", placeholder: localizedWords.entries.Lcz_BookingCode, mode: "default" }), ((_b = this.validationMessage) === null || _b === void 0 ? void 0 : _b.error) && h("p", { key: '16c3c9c2b2cef1013bc53dac34db9abfcc54b534', class: "text-red-500" }, this.validationMessage.message), h("div", { key: '691bfeadaaa2b61362e74f35b7c50c2d58978890', class: "mt-8 flex w-full flex-col items-center gap-4 md:flex-row-reverse" }, h("ir-button", { key: 'b8305137a41c6f00f1a18810aea196a07c26bc8f', type: "submit", size: "md", label: localizedWords.entries.Lcz_Apply, class: "w-full md:w-fit" }), h("ir-button", { key: '389bb1adf03f0e04cb12fd6c4f98656a33a72eea', size: "md", onButtonClick: () => this.closeDialog.emit(null), variants: "outline", type: "button", label: localizedWords.entries.Lcz_Cancel, class: 'w-full md:w-fit' })))));
    }
    static get is() { return "ir-booking-code"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-booking-code.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-booking-code.css"]
        };
    }
    static get states() {
        return {
            "code": {},
            "validationMessage": {}
        };
    }
    static get events() {
        return [{
                "method": "closeDialog",
                "name": "closeDialog",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "complexType": {
                    "original": "null",
                    "resolved": "null",
                    "references": {}
                }
            }, {
                "method": "resetBooking",
                "name": "resetBooking",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                }
            }];
    }
    static get methods() {
        return {
            "clearAgent": {
                "complexType": {
                    "signature": "() => Promise<void>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "",
                    "tags": []
                }
            }
        };
    }
}
//# sourceMappingURL=ir-booking-code.js.map
