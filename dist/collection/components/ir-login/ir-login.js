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
        return (h(Host, { key: '5dbf2a43f734c403db8ae937525ec2e6b76c307d' }, h("ir-interceptor", { key: '043b2b86d54e2942be7fc0f89c894e8747548bb0' }), h("ir-toast", { key: '6b60fa4e9e7314e39c406810ccedfda14c1f1d75' }), h("form", { key: '8fe5a2c1f1130af95cdc1d8bd350d16db44ded23', onSubmit: this.handleSignIn.bind(this), class: "card form-container px-2" }, h("img", { key: 'f15604e4dd90cd10eacf96e873e0c68d0824cc91', class: "logo", src: "https://x.igloorooms.com/app-assets/images/logo/logo-dark.png", alt: t('Lcz_LoginToIglooroomsExtranet', { fallback: 'Login to igloorooms extranet' }) }), h("div", { key: 'd9ad8993423c4c5ca9ca3d74140dd11e8ee2823d', class: "separator-container" }, h("div", { key: 'e63fd72e1b14bceecfe9f6394faba6610a06f7d7', class: "separator" }), h("p", { key: '4e6e88b3daa0ffa6f0b048706257f95b902246d4' }, t('Lcz_SignInToManageYourProperty', { fallback: 'Sign in to manage your property' })), h("div", { key: 'abc9c17e3ca2e9b0d20f7b56fd94fb58f5a7260a', class: "separator" })), h("ir-input-text", { key: '72405345c3e0a9d2f95ad57ad792f07a90c74871', value: this.username, onTextChange: e => (this.username = e.detail), variant: "icon", label: "", placeholder: t('Lcz_Username', { fallback: 'Username' }) }, h("ir-icons", { key: '6b6b62d0b0befefee1651ce59bcc4aa32c16f473', name: "user", slot: "icon" })), h("div", { key: '4ce0dbfe1fb8f666e62b774e0c7e8f2fd703f96f', class: 'position-relative' }, h("ir-input-text", { key: '8d56e5800d094028e6d6c0eda39fef614060a1ab', value: this.password, onTextChange: e => (this.password = e.detail), variant: "icon", label: "", placeholder: t('Lcz_Password', { fallback: 'Password' }), type: this.showPassword ? 'text' : 'password' }, h("ir-icons", { key: '2730f6c1e90c8daae0f047e940f6bd0e6910b5b7', name: "key", slot: "icon" })), h("button", { key: 'fc58f94753b6611c61cdc4b4adcc6e4e6246e6ff', type: "button", class: "password_toggle", onClick: () => (this.showPassword = !this.showPassword) }, h("ir-icons", { key: '88a5b9dc2b1b51fbfaed1adcd0f84dd9b6f3c006', name: !this.showPassword ? 'open_eye' : 'closed_eye' }))), h("ir-button", { key: 'ec9c029b11822bf2a04e66f04d638470bbce0ac2', isLoading: isRequestPending('/Authenticate'), btn_type: "submit", iconPosition: "left", icon_name: "unlock", text: t('Lcz_Login', { fallback: 'Login' }), size: "md", class: "login-btn" }), h("div", { key: '1bfe042206886b5946944176479c6dce13d8fca0', class: "card-body text-center p-0 app_links" }, h("a", { key: '59b2bfa6e0841edd9a9a2f85113292c25e4071d2', href: "https://apps.apple.com/lb/app/igloorooms/id1607846173", target: "_new" }, h("img", { key: '36d046262de86047725630b40a935b8ac10be73d', src: "https://x.igloorooms.com/assets/images/svg/AppStore_ios.svg", alt: t('Lcz_InstallIglooroomsIosApp', { fallback: 'Install igloorooms iOS App' }) })), h("a", { key: '1b1327227994aed6847e3f395fe133ceda1856e7', href: "https://play.google.com/store/apps/details?id=com.iglooroomsapp", target: "_new" }, h("img", { key: 'da2ed097398213e1e2b93b83b14c87df28237ea6', src: "https://x.igloorooms.com/assets/images/svg/AppStore_android.svg", alt: t('Lcz_InstallIglooroomsAndroidApp', { fallback: 'Install igloorooms Android App' }) }))), h("a", { key: 'b78760d5ca0abf749cf804f90e8cd955b9b5b737', href: "https://info.igloorooms.com/signup", class: "btn btn-outline-danger btn-block btn-md mt-2", target: "_new" }, t('Lcz_NewToIgloorooms', { fallback: 'New to igloorooms?' })), h("p", { key: '673ce2df07bf510515df041f6cbb9460af507dee', class: 'font-small-3  my-1' }, t('Lcz_ByLoggingInYouAccept', { fallback: 'By logging in, you accept our' }), ' ', h("span", { key: 'ae8131c3fbdab661d7f5c430a2b09b8bc19c1fd3' }, h("a", { key: '04904c260c557aaf08634af520d8954588f333a2', href: "https://info.igloorooms.com/privacy/", target: "_new" }, t('Lcz_PrivacyAndCookiesPolicies', { fallback: 'Privacy and Cookies Policies' }))), ' ', t('Lcz_NeedHelpContactSupport', { fallback: 'Need help? support@igloorooms.com' })))));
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
