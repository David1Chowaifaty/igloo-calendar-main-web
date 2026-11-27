import BeLogoFooter from "../../../assets/be_logo_footer";
import app_store from "../../../stores/app.store";
import localizedWords from "../../../stores/localization.store";
import { renderPropertyLocation } from "../../../utils/utils";
import { h } from "@stencil/core";
export class IrFooter {
    constructor() {
        this.socials = {
            '006': 'whatsapp',
            '002': 'instagram',
            '001': 'facebook',
            '005': 'skype',
            '004': 'youtube',
            '003': 'twitter',
        };
    }
    renderLocationField(field, withComma = true) {
        if (!field) {
            return '';
        }
        return withComma ? `, ${field}` : field;
    }
    renderPropertyEmail() {
        var _a, _b;
        let { email } = (_b = (_a = app_store.property) === null || _a === void 0 ? void 0 : _a.contacts) === null || _b === void 0 ? void 0 : _b.find(c => c.type === 'booking');
        if (!email) {
            return null;
        }
        if (app_store.app_data.affiliate) {
            email = app_store.app_data.affiliate.email;
        }
        return (h("div", { class: "contact-info" }, h("label", null, localizedWords.entries.Lcz_EmailAddress, ":"), h("a", { href: `mailto:${email}`, class: "contact-link" }, email)));
    }
    getPhoneNumber() {
        var _a, _b, _c;
        let country_prefix = ((_b = (_a = app_store.property) === null || _a === void 0 ? void 0 : _a.country) === null || _b === void 0 ? void 0 : _b.phone_prefix) || '';
        let mobile = (_c = app_store.property) === null || _c === void 0 ? void 0 : _c.phone;
        if (app_store.app_data.affiliate) {
            country_prefix = app_store.app_data.affiliate.country.phone_prefix;
            mobile = app_store.app_data.affiliate.phone;
        }
        return [country_prefix, mobile];
    }
    render() {
        var _a, _b;
        return (h("footer", { key: 'e4d7511f57096938f2a0f3c0825dae25261934ea', class: "footer" }, h("ul", { key: 'aedcfd3732239a733eba1760ff87d52b2da8be49', class: "footer-list" }, h("li", { key: 'd7720aeb9ca31d3629d48e23f8325f8cf1d44728', class: "footer-item" }, h("p", { key: 'c1c91bdf3959fdbc387ba4311476b80860149ffe', class: "footer-text" }, app_store.app_data.affiliate ? app_store.app_data.affiliate.name : (_a = app_store.property) === null || _a === void 0 ? void 0 : _a.name), h("span", { key: '9fcb38419bcb6b281d18d75f43b6784cb9554231' }, "-"), h("ir-button", { key: '677a7516c36d551a291e544bafbce044a64603f9', onButtonClick: () => this.contactDialog.openModal(), buttonStyles: { padding: '0' }, variants: "link", label: localizedWords.entries.Lcz_Contact }), h("span", { key: '273bb9f434482ce40efb141379ca071323684082' }, "-"), h("ir-button", { key: '1036c676c8a44e3bfea1eff2030aca7ecc779bef', label: localizedWords.entries.Lcz_PrivacyPolicy, buttonStyles: { padding: '0', background: 'transparent' }, variants: "link", onButtonClick: () => this.openPrivacyPolicy.emit(null) })), h("li", { key: 'bf8427bb4e6097b5e8b0c53afc54609733b50e3b', class: "social-media" }, (_b = app_store.property) === null || _b === void 0 ? void 0 : _b.social_media.map(media => {
            if (media.link === '') {
                return null;
            }
            const href = media.code === '006' ? `https://api.whatsapp.com/send/?phone=${media.link}` : media.link;
            if (!this.socials[media.code]) {
                return null;
            }
            return (h("a", { target: "_blank", href: href, title: media === null || media === void 0 ? void 0 : media.name, class: "social-link" }, h("ir-icons", { name: this.socials[media.code] })));
        })), h("li", { key: 'becf2458cf09b06ea54fdf5a2f24c5460cc1dedb' }, h("p", { key: '0dda8559e416c4a8e434cc0df6981c1de9cf1c12', class: "text-end text-xs text-gray-400" }, "V", this.version, " - Powered by"), h("a", { key: 'c60c2248daa1e3a0815b7e07bd64058220ae5d79', href: "https://info.igloorooms.com/", target: "_blank", title: "igloorooms cloud booking solutions for hotels" }, h(BeLogoFooter, { key: '699f60e3522727f4727ecf9f457fc1260fd72b7d', width: 110, height: 'auto' })))), h("ir-dialog", { key: '04aa5372fd4ab0ba25d601cd30b7bf0b99278abe', closeButton: true, ref: el => (this.contactDialog = el), style: { '--ir-dialog-max-width': '25rem' } }, h("div", { key: 'c58783588c122c0aa2805b6085218ccf22a04673', class: "dialog-body", slot: "modal-body" }, h("h1", { key: 'b01d80d140ebc4b1b41969358d71c26e34990fd2', class: "dialog-title" }, localizedWords.entries.Lcz_ContactInformation), h("div", { key: '04f12e52a6b69a4bb8c2f5652fd3c602c6e47510', class: "contact-info" }, h("span", { key: 'e8d210ef48dc64f8e2eae179514217038402fd35' }, h("label", { key: '5da641f9bfe63bb72b2b12bee44be3df8acafa32' }, localizedWords.entries.Lcz_Address, ":")), h("div", { key: '3aec461ec4433f1bee22a20e9d4e9b855e924973' }, renderPropertyLocation())), h("div", { key: '6ac34f8b0212dd35f801fe50328f3390b3778bb8', class: "contact-info" }, h("span", { key: 'e54c1bb74f360cd0f67b7662235108139d06acc1' }, h("label", { key: 'e891c363b41a7493ca66d79692564ac278b22fc8' }, localizedWords.entries.Lcz_Phone)), h("a", { key: '9115dd02d4c90952b2c65997d2264054ac56241d', class: "contact-link", href: `tel:${this.getPhoneNumber().join('')}` }, this.getPhoneNumber().join(' '))), this.renderPropertyEmail()))));
    }
    static get is() { return "ir-footer"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-footer.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-footer.css"]
        };
    }
    static get properties() {
        return {
            "version": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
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
                "attribute": "version",
                "reflect": false
            }
        };
    }
    static get events() {
        return [{
                "method": "openPrivacyPolicy",
                "name": "openPrivacyPolicy",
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
            }];
    }
}
//# sourceMappingURL=ir-footer.js.map
