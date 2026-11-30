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
        return (h("footer", { key: 'fdaa90910528c433e3d07c20dc72fd8ef50b749a', class: "footer" }, h("ul", { key: '57b2558654576297499968f3bdb4273866f0926e', class: "footer-list" }, h("li", { key: '52fb48eb40f64a0d4ad5a0b39c5f49fc3d94fd37', class: "footer-item" }, h("p", { key: '8e6699ddd567e294fdc3f0016216fdeebdb863d7', class: "footer-text" }, app_store.app_data.affiliate ? app_store.app_data.affiliate.name : (_a = app_store.property) === null || _a === void 0 ? void 0 : _a.name), h("span", { key: 'a1e6de38dc893e43361b60b810e85032b71fcc55' }, "-"), h("ir-button", { key: '5f7f03301cef6913dc091c5edd3cbc842b0374c3', onButtonClick: () => this.contactDialog.openModal(), buttonStyles: { padding: '0' }, variants: "link", label: localizedWords.entries.Lcz_Contact }), h("span", { key: '9c875b3d6b23c4ac9993e5fd57c103ec000f1ef5' }, "-"), h("ir-button", { key: '625f48296c028d0c8515e756c9cddf221298ae41', label: localizedWords.entries.Lcz_PrivacyPolicy, buttonStyles: { padding: '0', background: 'transparent' }, variants: "link", onButtonClick: () => this.openPrivacyPolicy.emit(null) })), h("li", { key: 'd27e34629421b13f9e99f1e9c19957945f7d0181', class: "social-media" }, (_b = app_store.property) === null || _b === void 0 ? void 0 : _b.social_media.map(media => {
            if (media.link === '') {
                return null;
            }
            const href = media.code === '006' ? `https://api.whatsapp.com/send/?phone=${media.link}` : media.link;
            if (!this.socials[media.code]) {
                return null;
            }
            return (h("a", { target: "_blank", href: href, title: media === null || media === void 0 ? void 0 : media.name, class: "social-link" }, h("ir-icons", { name: this.socials[media.code] })));
        })), h("li", { key: '24701812adf1ba32350e62f5664f43d278ced1bb' }, h("p", { key: 'db1e936927cc101b89fff04650de52afdf092afc', class: "text-end text-xs text-gray-400" }, "V", this.version, " - Powered by"), h("a", { key: 'a889711620410ef459cb78a509d5807b165e9186', href: "https://info.igloorooms.com/", target: "_blank", title: "igloorooms cloud booking solutions for hotels" }, h(BeLogoFooter, { key: '1ccfefe8a411f9871b16d5478bd8afde818579ab', width: 110, height: 'auto' })))), h("ir-dialog", { key: '1949f0eba864e072d0d554c476a1936c612a34af', closeButton: true, ref: el => (this.contactDialog = el), style: { '--ir-dialog-max-width': '25rem' } }, h("div", { key: 'bd1f37dd499e9f35c53527e6d3775e331eb39242', class: "dialog-body", slot: "modal-body" }, h("h1", { key: 'de9771234b39aadd002ac737bf21613ae4ab599e', class: "dialog-title" }, localizedWords.entries.Lcz_ContactInformation), h("div", { key: '64988c4757f10935a89b5dd5c0d3e2cd9e74333b', class: "contact-info" }, h("span", { key: '58b6281244d87fde7e8a6ba664a393360b4c5019' }, h("label", { key: 'cfd1822d4e3fa7445d82482e61ea859df3fe98dd' }, localizedWords.entries.Lcz_Address, ":")), h("div", { key: 'fb3fed54cac60e8adfa9ad9da9ac82a0fb5bbdad' }, renderPropertyLocation())), h("div", { key: '7978cac67c8d5154c8acde90704190c278e903d7', class: "contact-info" }, h("span", { key: 'ef93a4cdeb83e1063891c1aceba2a01e3cfcaf71' }, h("label", { key: 'cd001a5ff4c0db5b2d11d8622b36057ae8d63894' }, localizedWords.entries.Lcz_Phone)), h("a", { key: '6c3c5a02491658f95c8a8c040705405edbc6651c', class: "contact-link", href: `tel:${this.getPhoneNumber().join('')}` }, this.getPhoneNumber().join(' '))), this.renderPropertyEmail()))));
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
