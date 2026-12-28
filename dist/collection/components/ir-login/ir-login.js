import ApiClient from "../../models/ApiClient";
import { AuthService } from "../../services/authenticate.service";
import { isRequestPending } from "../../stores/ir-interceptor.store";
import { Host, h } from "@stencil/core";
import { LocaleController } from "../../services/locale/locale.controller";
import { SCREEN_TABLES } from "../../services/locale/screen-tables";
import { t } from "../../services/locale/t";
export class IrLogin {
    language = 'en';
    username;
    password;
    showPassword = false;
    authFinish;
    authService = new AuthService();
    ApiClient = new ApiClient();
    componentWillLoad() {
        LocaleController.load({ language: this.language, tables: SCREEN_TABLES.login });
    }
    async handleSignIn(e) {
        e.preventDefault();
        try {
            const ApiClient = await this.authService.authenticate({
                password: this.password,
                username: this.username,
            });
            this.ApiClient.setApiClient(ApiClient);
            this.authFinish.emit({ ApiClient, code: 'succsess' });
        }
        catch (error) {
            console.log(error.message);
        }
    }
    render() {
        return (h(Host, { key: 'ea38060fac622a91bfcfba0857508ba12c6eba2d' }, h("ir-interceptor", { key: 'e5dd1a1e9d8f720576b5b983a13bb91327ab3466' }), h("ir-toast", { key: '2c7e42e12c63c197d54731c84942ab07b6dcfa32' }), h("form", { key: 'ec3d7c17cabd74d3c7b2789bb4a54f5e5de01bd9', onSubmit: this.handleSignIn.bind(this), class: "card form-container px-2" }, h("img", { key: '157f2accd04b742e1672c84d1ec88399eb18ac21', class: "logo", src: "https://x.igloorooms.com/app-assets/images/logo/logo-dark.png", alt: t('Lcz_LoginToIglooroomsExtranet', { fallback: 'Login to igloorooms extranet' }) }), h("div", { key: '547db22b728d95eaa75ae78f474f63edb4c69590', class: "separator-container" }, h("div", { key: '76a87728a0c84f132cc386e96d9e83ba85379fec', class: "separator" }), h("p", { key: 'e4d9e7177a87160a76306fdc7aba276d7199c85b' }, t('Lcz_SignInToManageYourProperty', { fallback: 'Sign in to manage your property' })), h("div", { key: '0f9a31c3372a1d92facb3f163dc10aa656e7d940', class: "separator" })), h("ir-input-text", { key: 'f2b01bde3c8742fea9cf8bba38965bab9ad47860', value: this.username, onTextChange: e => (this.username = e.detail), variant: "icon", label: "", placeholder: t('Lcz_Username', { fallback: 'Username' }) }, h("ir-icons", { key: 'ff3b78142a994854584412b51021b713830e9d55', name: "user", slot: "icon" })), h("div", { key: '4aa260cd845ed4e3dfeee1871b9fcdfe41d09c1d', class: 'position-relative' }, h("ir-input-text", { key: '1df5033739e5444b7291047a8b0795e5ba7925fa', value: this.password, onTextChange: e => (this.password = e.detail), variant: "icon", label: "", placeholder: t('Lcz_Password', { fallback: 'Password' }), type: this.showPassword ? 'text' : 'password' }, h("ir-icons", { key: 'deaf11ea021da11255857c037a6f3cf21391dcd7', name: "key", slot: "icon" })), h("button", { key: 'd65a0f0537cc6b6c5d059260177d52dff5bae508', type: "button", class: "password_toggle", onClick: () => (this.showPassword = !this.showPassword) }, h("ir-icons", { key: '3a0d832694ba02268c82c6031687f28bda950058', name: !this.showPassword ? 'open_eye' : 'closed_eye' }))), h("ir-button", { key: '42da8dc021af0b58423a9c855462e2abd979dc34', isLoading: isRequestPending('/Authenticate'), btn_type: "submit", iconPosition: "left", icon_name: "unlock", text: t('Lcz_Login', { fallback: 'Login' }), size: "md", class: "login-btn" }), h("div", { key: '5e2646d1c829904d9f2753760f067afc712fff44', class: "card-body text-center p-0 app_links" }, h("a", { key: '9df169d4d547c2466719d41ba7e136cdb1aedddc', href: "https://apps.apple.com/lb/app/igloorooms/id1607846173", target: "_new" }, h("img", { key: 'faca4dd8a86a3fa9d03cb13573b10a0053b69c84', src: "https://x.igloorooms.com/assets/images/svg/AppStore_ios.svg", alt: t('Lcz_InstallIglooroomsIosApp', { fallback: 'Install igloorooms iOS App' }) })), h("a", { key: 'f40a6169b4719e6013bc7f86e49e79e4b6b438b7', href: "https://play.google.com/store/apps/details?id=com.iglooroomsapp", target: "_new" }, h("img", { key: '00654e5c45d7f8fbd56c218084803a43421459c4', src: "https://x.igloorooms.com/assets/images/svg/AppStore_android.svg", alt: t('Lcz_InstallIglooroomsAndroidApp', { fallback: 'Install igloorooms Android App' }) }))), h("a", { key: '841211afe4574fd418027bba8237ebacecf30bf3', href: "https://info.igloorooms.com/signup", class: "btn btn-outline-danger btn-block btn-md mt-2", target: "_new" }, t('Lcz_NewToIgloorooms', { fallback: 'New to igloorooms?' })), h("p", { key: '1af0348fa613500905873e9d71237855df94fc60', class: 'font-small-3  my-1' }, t('Lcz_ByLoggingInYouAccept', { fallback: 'By logging in, you accept our' }), ' ', h("span", { key: 'ff8671a4644c8513e8975bbe1ea94e126140c8dc' }, h("a", { key: 'b83a0608646c341f7725c7bd71241091c2b2f7b8', href: "https://info.igloorooms.com/privacy/", target: "_new" }, t('Lcz_PrivacyAndCookiesPolicies', { fallback: 'Privacy and Cookies Policies' }))), ' ', t('Lcz_NeedHelpContactSupport', { fallback: 'Need help? support@igloorooms.com' })))));
    }
    static get is() { return "ir-login"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-login.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-login.css"]
        };
    }
    static get properties() {
        return {
            "language": {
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
                "reflect": false,
                "attribute": "language",
                "defaultValue": "'en'"
            }
        };
    }
    static get states() {
        return {
            "username": {},
            "password": {},
            "showPassword": {}
        };
    }
    static get events() {
        return [{
                "method": "authFinish",
                "name": "authFinish",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "complexType": {
                    "original": "{\n    ApiClient: string;\n    code: 'succsess' | 'error';\n  }",
                    "resolved": "{ ApiClient: string; code: \"error\" | \"succsess\"; }",
                    "references": {}
                }
            }];
    }
}
