'use strict';

var index = require('./index-IDeZZwEK.js');
var ApiClient = require('./ApiClient-C1DB9gUb.js');
var authenticate_service = require('./authenticate.service-CUEKvxj9.js');
var irInterceptor_store = require('./ir-interceptor.store-GIfc0Pi9.js');
var locale_controller = require('./locale.controller-Mo17G5B6.js');
var t = require('./t-Bzpk4HGQ.js');
require('./axios-EresIryl.js');
require('./_commonjsHelpers-BJu3ubxk.js');
require('./language-injector-BAyhgjk2.js');
require('./locale-scope-Cch-vf1R.js');
require('./language-observer-DKp37LIu.js');
require('./index-CLqkDPTC.js');

const irLoginCss = () => `.sc-ir-login-h{height:100vh;display:grid;align-content:center;padding:2rem;box-sizing:border-box;background:url(https://x.igloorooms.com/bg.jpg);background-position:center;background-repeat:no-repeat;background-size:cover}p.sc-ir-login,input.sc-ir-login,button.sc-ir-login{margin:0}p.sc-ir-login,input.sc-ir-login,button.sc-ir-login,div.sc-ir-login,section.sc-ir-login,form.sc-ir-login{box-sizing:border-box}.form-container.sc-ir-login{padding:1rem;display:flex;flex-direction:column;height:100%;background:white;border-radius:0.25rem;gap:1rem;width:100%;max-width:38rem;margin-inline-start:auto;margin-inline-end:auto}.separator-container.sc-ir-login{display:flex;align-items:center;gap:0.5rem;padding-top:1.5rem;padding-bottom:1rem}.separator-container.sc-ir-login p.sc-ir-login{color:#6b6f82;font-size:1rem}.separator.sc-ir-login{flex:1 1 0%;height:1px;background:#dadada}.login-btn.sc-ir-login{margin-top:1rem}.logo.sc-ir-login{align-self:center}.app_links.sc-ir-login{display:flex;align-items:center;justify-content:center;gap:1rem;padding-block:0.5rem}.app_links.sc-ir-login a.sc-ir-login img.sc-ir-login{width:70%}.password_toggle.sc-ir-login{all:unset;position:absolute;top:2px;inset-inline-end:1rem}`;

const IrLogin = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.authFinish = index.createEvent(this, "authFinish");
    }
    language = 'en';
    username;
    password;
    showPassword = false;
    authFinish;
    authService = new authenticate_service.AuthService();
    ApiClient = new ApiClient.ApiClient();
    componentWillLoad() {
        locale_controller.LocaleController.load({ language: this.language, tables: locale_controller.SCREEN_TABLES.login });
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
        return (index.h(index.Host, { key: '70f4d8f8fcd98a652429386408f66e81d2b9f0b8' }, index.h("ir-interceptor", { key: 'f87da93ab339779026c696c5564317d9c0407a72' }), index.h("ir-toast", { key: 'b6fa08ce46b246569a8ee5b1feaf6b65eddaee42' }), index.h("form", { key: '13ca3ada1c5356dd1c1dcee5e37bce5e69767801', onSubmit: this.handleSignIn.bind(this), class: "card form-container px-2" }, index.h("img", { key: '204fedc1457657e5dae35b654b8a493ebddc0aad', class: "logo", src: "https://x.igloorooms.com/app-assets/images/logo/logo-dark.png", alt: t.t('Lcz_LoginToIglooroomsExtranet', { fallback: 'Login to igloorooms extranet' }) }), index.h("div", { key: 'c14ec224ab7c99c9fd56b9535bf11c2acb95d046', class: "separator-container" }, index.h("div", { key: 'b48558fcb170b9363e47604a1c9b56f567801a7a', class: "separator" }), index.h("p", { key: '1a6f9b2fb2315f4aff09b6c343340b33b39d470d' }, t.t('Lcz_SignInToManageYourProperty', { fallback: 'Sign in to manage your property' })), index.h("div", { key: '97d3d76b7c7e769653ed06294a4815dc69a76c12', class: "separator" })), index.h("ir-input-text", { key: '053c3d1d5c12c21ef4849d85784dac99f03c3275', value: this.username, onTextChange: e => (this.username = e.detail), variant: "icon", label: "", placeholder: t.t('Lcz_Username', { fallback: 'Username' }) }, index.h("ir-icons", { key: 'e894c74c435c48769b6eb9c7adc37d36713422ae', name: "user", slot: "icon" })), index.h("div", { key: 'dfc0f87208619c348ebbf221ef4ab7b9bba862af', class: 'position-relative' }, index.h("ir-input-text", { key: 'ca9bddcc19dfb19d2a4cabb80eb5756ee2ff57bd', value: this.password, onTextChange: e => (this.password = e.detail), variant: "icon", label: "", placeholder: t.t('Lcz_Password', { fallback: 'Password' }), type: this.showPassword ? 'text' : 'password' }, index.h("ir-icons", { key: '05e42f7977683db672dbafcdfc3d61d3bb54da16', name: "key", slot: "icon" })), index.h("button", { key: '86a8e7e6ec6b3a6422717a2d0e35459ccebd791e', type: "button", class: "password_toggle", onClick: () => (this.showPassword = !this.showPassword) }, index.h("ir-icons", { key: '3fc0ac5e09ed4248dcb5e88e8d1ef3a5a84cdc75', name: !this.showPassword ? 'open_eye' : 'closed_eye' }))), index.h("ir-button", { key: '152e1595cf4bdcf506d2f6b5b9e0b49a4cf9fcbe', isLoading: irInterceptor_store.isRequestPending('/Authenticate'), btn_type: "submit", iconPosition: "left", icon_name: "unlock", text: t.t('Lcz_Login', { fallback: 'Login' }), size: "md", class: "login-btn" }), index.h("div", { key: 'e86b50ce53c1c6f436097be11c344a67505476ea', class: "card-body text-center p-0 app_links" }, index.h("a", { key: '6196d2b61eec561b59d72b7f23cfeae51abb4b62', href: "https://apps.apple.com/lb/app/igloorooms/id1607846173", target: "_new" }, index.h("img", { key: 'f3a0d9f2e79c846fe82bbe4927ed83d42f63bef6', src: "https://x.igloorooms.com/assets/images/svg/AppStore_ios.svg", alt: t.t('Lcz_InstallIglooroomsIosApp', { fallback: 'Install igloorooms iOS App' }) })), index.h("a", { key: '8736d77f4ecc375a3e809de21b341df0579f2da7', href: "https://play.google.com/store/apps/details?id=com.iglooroomsapp", target: "_new" }, index.h("img", { key: 'a4a83f7a03a084bbebe7de78a598576cec5b597e', src: "https://x.igloorooms.com/assets/images/svg/AppStore_android.svg", alt: t.t('Lcz_InstallIglooroomsAndroidApp', { fallback: 'Install igloorooms Android App' }) }))), index.h("a", { key: '21a4c8a753ba2f57388b7045b4864359f0a59f1a', href: "https://info.igloorooms.com/signup", class: "btn btn-outline-danger btn-block btn-md mt-2", target: "_new" }, t.t('Lcz_NewToIgloorooms', { fallback: 'New to igloorooms?' })), index.h("p", { key: '7f66aa59da9da29b6bb0c661b0bbab74bc53e026', class: 'font-small-3  my-1' }, t.t('Lcz_ByLoggingInYouAccept', { fallback: 'By logging in, you accept our' }), ' ', index.h("span", { key: '6601e5195d0226ec19da1310ac62e90a69f6dd30' }, index.h("a", { key: 'fbb775e777b22a027521d044f9d5260a33335060', href: "https://info.igloorooms.com/privacy/", target: "_new" }, t.t('Lcz_PrivacyAndCookiesPolicies', { fallback: 'Privacy and Cookies Policies' }))), ' ', t.t('Lcz_NeedHelpContactSupport', { fallback: 'Need help? support@igloorooms.com' })))));
    }
};
IrLogin.style = irLoginCss();

exports.ir_login = IrLogin;
