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
        return (h(Host, { key: '70f4d8f8fcd98a652429386408f66e81d2b9f0b8' }, h("ir-interceptor", { key: 'f87da93ab339779026c696c5564317d9c0407a72' }), h("ir-toast", { key: 'b6fa08ce46b246569a8ee5b1feaf6b65eddaee42' }), h("form", { key: '13ca3ada1c5356dd1c1dcee5e37bce5e69767801', onSubmit: this.handleSignIn.bind(this), class: "card form-container px-2" }, h("img", { key: '204fedc1457657e5dae35b654b8a493ebddc0aad', class: "logo", src: "https://x.igloorooms.com/app-assets/images/logo/logo-dark.png", alt: t('Lcz_LoginToIglooroomsExtranet', { fallback: 'Login to igloorooms extranet' }) }), h("div", { key: 'c14ec224ab7c99c9fd56b9535bf11c2acb95d046', class: "separator-container" }, h("div", { key: 'b48558fcb170b9363e47604a1c9b56f567801a7a', class: "separator" }), h("p", { key: '1a6f9b2fb2315f4aff09b6c343340b33b39d470d' }, t('Lcz_SignInToManageYourProperty', { fallback: 'Sign in to manage your property' })), h("div", { key: '97d3d76b7c7e769653ed06294a4815dc69a76c12', class: "separator" })), h("ir-input-text", { key: '053c3d1d5c12c21ef4849d85784dac99f03c3275', value: this.username, onTextChange: e => (this.username = e.detail), variant: "icon", label: "", placeholder: t('Lcz_Username', { fallback: 'Username' }) }, h("ir-icons", { key: 'e894c74c435c48769b6eb9c7adc37d36713422ae', name: "user", slot: "icon" })), h("div", { key: 'dfc0f87208619c348ebbf221ef4ab7b9bba862af', class: 'position-relative' }, h("ir-input-text", { key: 'ca9bddcc19dfb19d2a4cabb80eb5756ee2ff57bd', value: this.password, onTextChange: e => (this.password = e.detail), variant: "icon", label: "", placeholder: t('Lcz_Password', { fallback: 'Password' }), type: this.showPassword ? 'text' : 'password' }, h("ir-icons", { key: '05e42f7977683db672dbafcdfc3d61d3bb54da16', name: "key", slot: "icon" })), h("button", { key: '86a8e7e6ec6b3a6422717a2d0e35459ccebd791e', type: "button", class: "password_toggle", onClick: () => (this.showPassword = !this.showPassword) }, h("ir-icons", { key: '3fc0ac5e09ed4248dcb5e88e8d1ef3a5a84cdc75', name: !this.showPassword ? 'open_eye' : 'closed_eye' }))), h("ir-button", { key: '152e1595cf4bdcf506d2f6b5b9e0b49a4cf9fcbe', isLoading: isRequestPending('/Authenticate'), btn_type: "submit", iconPosition: "left", icon_name: "unlock", text: t('Lcz_Login', { fallback: 'Login' }), size: "md", class: "login-btn" }), h("div", { key: 'e86b50ce53c1c6f436097be11c344a67505476ea', class: "card-body text-center p-0 app_links" }, h("a", { key: '6196d2b61eec561b59d72b7f23cfeae51abb4b62', href: "https://apps.apple.com/lb/app/igloorooms/id1607846173", target: "_new" }, h("img", { key: 'f3a0d9f2e79c846fe82bbe4927ed83d42f63bef6', src: "https://x.igloorooms.com/assets/images/svg/AppStore_ios.svg", alt: t('Lcz_InstallIglooroomsIosApp', { fallback: 'Install igloorooms iOS App' }) })), h("a", { key: '8736d77f4ecc375a3e809de21b341df0579f2da7', href: "https://play.google.com/store/apps/details?id=com.iglooroomsapp", target: "_new" }, h("img", { key: 'a4a83f7a03a084bbebe7de78a598576cec5b597e', src: "https://x.igloorooms.com/assets/images/svg/AppStore_android.svg", alt: t('Lcz_InstallIglooroomsAndroidApp', { fallback: 'Install igloorooms Android App' }) }))), h("a", { key: '21a4c8a753ba2f57388b7045b4864359f0a59f1a', href: "https://info.igloorooms.com/signup", class: "btn btn-outline-danger btn-block btn-md mt-2", target: "_new" }, t('Lcz_NewToIgloorooms', { fallback: 'New to igloorooms?' })), h("p", { key: '7f66aa59da9da29b6bb0c661b0bbab74bc53e026', class: 'font-small-3  my-1' }, t('Lcz_ByLoggingInYouAccept', { fallback: 'By logging in, you accept our' }), ' ', h("span", { key: '6601e5195d0226ec19da1310ac62e90a69f6dd30' }, h("a", { key: 'fbb775e777b22a027521d044f9d5260a33335060', href: "https://info.igloorooms.com/privacy/", target: "_new" }, t('Lcz_PrivacyAndCookiesPolicies', { fallback: 'Privacy and Cookies Policies' }))), ' ', t('Lcz_NeedHelpContactSupport', { fallback: 'Need help? support@igloorooms.com' })))));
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
