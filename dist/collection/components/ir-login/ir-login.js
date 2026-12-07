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
        return (h(Host, { key: 'e6ad1fd892e1dba2b568bc8523d2985623fb7b28' }, h("ir-interceptor", { key: 'e224bba66200e4d8cb9ece56dce04ed8c6fd5833' }), h("ir-toast", { key: 'cc5e8044bf77f5e3041ae6e9335c84dd985040a4' }), h("form", { key: '3b690633b378851507365e99473620d3154aac7f', onSubmit: this.handleSignIn.bind(this), class: "card form-container px-2" }, h("img", { key: 'b91f3e1415e9d0630eee364627cc9e40b1bdcb4f', class: "logo", src: "https://x.igloorooms.com/app-assets/images/logo/logo-dark.png", alt: t('Lcz_LoginToIglooroomsExtranet', { fallback: 'Login to igloorooms extranet' }) }), h("div", { key: '10696d4e1a994182677ce0c301afefda9be08c63', class: "separator-container" }, h("div", { key: '1f053f76152e71108a968c20787ff58534258273', class: "separator" }), h("p", { key: '94ebae1a06b479f78de543a533a86cce6447b1b5' }, t('Lcz_SignInToManageYourProperty', { fallback: 'Sign in to manage your property' })), h("div", { key: '4440619369a9048726dea607aef6650f4ac02aaa', class: "separator" })), h("ir-input-text", { key: '15782e080ca6dd598ae5eb0613a45b5626a8304b', value: this.username, onTextChange: e => (this.username = e.detail), variant: "icon", label: "", placeholder: t('Lcz_Username', { fallback: 'Username' }) }, h("ir-icons", { key: '037c7c720e8cbe466bf175102ad02c0aa86699ca', name: "user", slot: "icon" })), h("div", { key: '559e766b81d13cb6fcc448ec8882c3c65b82e794', class: 'position-relative' }, h("ir-input-text", { key: '04bd1ced92e5a265e4dd0bffbd2c5b9289997ba3', value: this.password, onTextChange: e => (this.password = e.detail), variant: "icon", label: "", placeholder: t('Lcz_Password', { fallback: 'Password' }), type: this.showPassword ? 'text' : 'password' }, h("ir-icons", { key: 'a3984183e9931b14669d71d0b69836beb4431260', name: "key", slot: "icon" })), h("button", { key: '8afef5bdae1338c2d9ea60b0b68ff676c613d23c', type: "button", class: "password_toggle", onClick: () => (this.showPassword = !this.showPassword) }, h("ir-icons", { key: '1cf4b6fc693cd79f687c25296a15beb70b8286cc', name: !this.showPassword ? 'open_eye' : 'closed_eye' }))), h("ir-button", { key: '0cff0672a35c06b6e45ca7ce0f4690f19259d7ca', isLoading: isRequestPending('/Authenticate'), btn_type: "submit", iconPosition: "left", icon_name: "unlock", text: t('Lcz_Login', { fallback: 'Login' }), size: "md", class: "login-btn" }), h("div", { key: '68b0f2a0e39ddf0539695465156b213bc56e5e58', class: "card-body text-center p-0 app_links" }, h("a", { key: '2bd7f18bad664d6529f8c41ca93820e70c3f36a8', href: "https://apps.apple.com/lb/app/igloorooms/id1607846173", target: "_new" }, h("img", { key: 'c8e247e05cebd3fa66c2730e121b0920bdd04666', src: "https://x.igloorooms.com/assets/images/svg/AppStore_ios.svg", alt: t('Lcz_InstallIglooroomsIosApp', { fallback: 'Install igloorooms iOS App' }) })), h("a", { key: '914cf33309b58f9bf3effbd5149e05caeec66496', href: "https://play.google.com/store/apps/details?id=com.iglooroomsapp", target: "_new" }, h("img", { key: 'cedd174fa64e0355f4306c4edf10cb0d7125659f', src: "https://x.igloorooms.com/assets/images/svg/AppStore_android.svg", alt: t('Lcz_InstallIglooroomsAndroidApp', { fallback: 'Install igloorooms Android App' }) }))), h("a", { key: '324dea4b6a92b1464fb67f3c2df347dfdbfd71c1', href: "https://info.igloorooms.com/signup", class: "btn btn-outline-danger btn-block btn-md mt-2", target: "_new" }, t('Lcz_NewToIgloorooms', { fallback: 'New to igloorooms?' })), h("p", { key: '9ae493e307a599813f6ae3313af8f2ec223f257a', class: 'font-small-3  my-1' }, t('Lcz_ByLoggingInYouAccept', { fallback: 'By logging in, you accept our' }), ' ', h("span", { key: '2ec7a8362b886b47bf3aebd55ce4d28c7a556ae5' }, h("a", { key: '2d3d2b5cdfe495fde4541841e757d3f9c8a35c7f', href: "https://info.igloorooms.com/privacy/", target: "_new" }, t('Lcz_PrivacyAndCookiesPolicies', { fallback: 'Privacy and Cookies Policies' }))), ' ', t('Lcz_NeedHelpContactSupport', { fallback: 'Need help? support@igloorooms.com' })))));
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
