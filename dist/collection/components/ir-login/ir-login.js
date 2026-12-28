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
        return (h(Host, { key: '4af1aa67f9e734f05fe8a073666dba5da9c9a8e1' }, h("ir-interceptor", { key: 'afba37b41c8920a72c73f64c6eae9f941fae9eb0' }), h("ir-toast", { key: '8604346ffb613fd88342f2f0ac0458842b8666f0' }), h("form", { key: '9d876a9a4e26bec26a1006282abe45c87ac18af4', onSubmit: this.handleSignIn.bind(this), class: "card form-container px-2" }, h("img", { key: '781fcd10696e2e2218d22e35e00be2b336820762', class: "logo", src: "https://x.igloorooms.com/app-assets/images/logo/logo-dark.png", alt: t('Lcz_LoginToIglooroomsExtranet', { fallback: 'Login to igloorooms extranet' }) }), h("div", { key: '17bf94a22cd715bd89422f5150f3f65467eca1c8', class: "separator-container" }, h("div", { key: '9d38219ed59e5c812b40846d34249b9648457dc4', class: "separator" }), h("p", { key: '618163649f7dbb9bfc050cf86fa0e53c49832bc0' }, t('Lcz_SignInToManageYourProperty', { fallback: 'Sign in to manage your property' })), h("div", { key: '03bbe6c02990512a4c84c40b3c033c0d83aba6ed', class: "separator" })), h("ir-input-text", { key: '1e3936eab1a5cbdb83ae791dd7a8596d55aaa3c7', value: this.username, onTextChange: e => (this.username = e.detail), variant: "icon", label: "", placeholder: t('Lcz_Username', { fallback: 'Username' }) }, h("ir-icons", { key: 'bc3285dfdde1808546ec4206f099e25604bc19ab', name: "user", slot: "icon" })), h("div", { key: '4b3ee7138288f87d94cd9406bbdd1648d2cbb672', class: 'position-relative' }, h("ir-input-text", { key: '4fe7785d83875e9f9f467c30ba196a329119e259', value: this.password, onTextChange: e => (this.password = e.detail), variant: "icon", label: "", placeholder: t('Lcz_Password', { fallback: 'Password' }), type: this.showPassword ? 'text' : 'password' }, h("ir-icons", { key: '8e3b8f1776318497506f604abcb43c77c859e030', name: "key", slot: "icon" })), h("button", { key: '84890b8c47e176b8f935b242942e6fa09652e457', type: "button", class: "password_toggle", onClick: () => (this.showPassword = !this.showPassword) }, h("ir-icons", { key: '674a12908bcbe7b75e59401c30830e8dd324a2f2', name: !this.showPassword ? 'open_eye' : 'closed_eye' }))), h("ir-button", { key: '5c229abf9b43ed6a982792950ddde0e1959aa1c9', isLoading: isRequestPending('/Authenticate'), btn_type: "submit", iconPosition: "left", icon_name: "unlock", text: t('Lcz_Login', { fallback: 'Login' }), size: "md", class: "login-btn" }), h("div", { key: 'e8c32969e05a3be2dff52740706fadbfd2eee92b', class: "card-body text-center p-0 app_links" }, h("a", { key: '071fdbb6f9279132586b2c81383cc5f56736d4c8', href: "https://apps.apple.com/lb/app/igloorooms/id1607846173", target: "_new" }, h("img", { key: '32db4d1a588173dbbaf1826b7ffff5de7feed3cc', src: "https://x.igloorooms.com/assets/images/svg/AppStore_ios.svg", alt: t('Lcz_InstallIglooroomsIosApp', { fallback: 'Install igloorooms iOS App' }) })), h("a", { key: 'cd57abf65adff2666158a3bf0e59e005c9eea63a', href: "https://play.google.com/store/apps/details?id=com.iglooroomsapp", target: "_new" }, h("img", { key: '525e991919421a1e115af56d5c3eb33c7bf8e795', src: "https://x.igloorooms.com/assets/images/svg/AppStore_android.svg", alt: t('Lcz_InstallIglooroomsAndroidApp', { fallback: 'Install igloorooms Android App' }) }))), h("a", { key: '40e9264edcc1ad16a4255115094c8363bebbb82a', href: "https://info.igloorooms.com/signup", class: "btn btn-outline-danger btn-block btn-md mt-2", target: "_new" }, t('Lcz_NewToIgloorooms', { fallback: 'New to igloorooms?' })), h("p", { key: '9ceb43a13dd94c17c8b0eae5a80722d573e268b8', class: 'font-small-3  my-1' }, t('Lcz_ByLoggingInYouAccept', { fallback: 'By logging in, you accept our' }), ' ', h("span", { key: '9e3c79b6d6b9ddf33f6430fecc57acad2fdbdb1a' }, h("a", { key: '236eccca58d73c853dec90029d51e6c4163bc1f8', href: "https://info.igloorooms.com/privacy/", target: "_new" }, t('Lcz_PrivacyAndCookiesPolicies', { fallback: 'Privacy and Cookies Policies' }))), ' ', t('Lcz_NeedHelpContactSupport', { fallback: 'Need help? support@igloorooms.com' })))));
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
