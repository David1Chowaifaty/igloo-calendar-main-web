'use strict';

var index = require('./index-DHtMR1k2.js');
var ApiClient = require('./ApiClient-C1DB9gUb.js');
var authenticate_service = require('./authenticate.service-CUEKvxj9.js');
var irInterceptor_store = require('./ir-interceptor.store-DuPh9ip8.js');
var locale_controller = require('./locale.controller-B7WCt55F.js');
var t = require('./t-DoQbzPaU.js');
require('./axios-EresIryl.js');
require('./_commonjsHelpers-BJu3ubxk.js');
require('./language-injector-BAyhgjk2.js');
require('./locales.store-CDGGdQYn.js');
require('./language-observer-DKp37LIu.js');
require('./index-CLqkDPTC.js');

const irLoginCss = () => `.sc-ir-login-h{height:100vh;display:grid;align-content:center;padding:2rem;box-sizing:border-box;background:url(https://x.igloorooms.com/bg.jpg);background-position:center;background-repeat:no-repeat;background-size:cover}p.sc-ir-login,input.sc-ir-login,button.sc-ir-login{margin:0}p.sc-ir-login,input.sc-ir-login,button.sc-ir-login,div.sc-ir-login,section.sc-ir-login,form.sc-ir-login{box-sizing:border-box}.form-container.sc-ir-login{padding:1rem;display:flex;flex-direction:column;height:100%;background:white;border-radius:0.25rem;gap:1rem;width:100%;max-width:38rem;margin-inline-start:auto;margin-inline-end:auto}.separator-container.sc-ir-login{display:flex;align-items:center;gap:0.5rem;padding-top:1.5rem;padding-bottom:1rem}.separator-container.sc-ir-login p.sc-ir-login{color:#6b6f82;font-size:1rem}.separator.sc-ir-login{flex:1 1 0%;height:1px;background:#dadada}.login-btn.sc-ir-login{margin-top:1rem}.logo.sc-ir-login{align-self:center}.app_links.sc-ir-login{display:flex;align-items:center;justify-content:center;gap:1rem;padding-block:0.5rem}.app_links.sc-ir-login a.sc-ir-login img.sc-ir-login{width:70%}.password_toggle.sc-ir-login{all:unset;position:absolute;top:2px;inset-inline-end:1rem}`;

const IrLogin = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.authFinish = index.createEvent(this, "authFinish", 7);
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
        return (index.h(index.Host, { key: '4af1aa67f9e734f05fe8a073666dba5da9c9a8e1' }, index.h("ir-interceptor", { key: 'afba37b41c8920a72c73f64c6eae9f941fae9eb0' }), index.h("ir-toast", { key: '8604346ffb613fd88342f2f0ac0458842b8666f0' }), index.h("form", { key: '9d876a9a4e26bec26a1006282abe45c87ac18af4', onSubmit: this.handleSignIn.bind(this), class: "card form-container px-2" }, index.h("img", { key: '781fcd10696e2e2218d22e35e00be2b336820762', class: "logo", src: "https://x.igloorooms.com/app-assets/images/logo/logo-dark.png", alt: t.t('Lcz_LoginToIglooroomsExtranet', { fallback: 'Login to igloorooms extranet' }) }), index.h("div", { key: '17bf94a22cd715bd89422f5150f3f65467eca1c8', class: "separator-container" }, index.h("div", { key: '9d38219ed59e5c812b40846d34249b9648457dc4', class: "separator" }), index.h("p", { key: '618163649f7dbb9bfc050cf86fa0e53c49832bc0' }, t.t('Lcz_SignInToManageYourProperty', { fallback: 'Sign in to manage your property' })), index.h("div", { key: '03bbe6c02990512a4c84c40b3c033c0d83aba6ed', class: "separator" })), index.h("ir-input-text", { key: '1e3936eab1a5cbdb83ae791dd7a8596d55aaa3c7', value: this.username, onTextChange: e => (this.username = e.detail), variant: "icon", label: "", placeholder: t.t('Lcz_Username', { fallback: 'Username' }) }, index.h("ir-icons", { key: 'bc3285dfdde1808546ec4206f099e25604bc19ab', name: "user", slot: "icon" })), index.h("div", { key: '4b3ee7138288f87d94cd9406bbdd1648d2cbb672', class: 'position-relative' }, index.h("ir-input-text", { key: '4fe7785d83875e9f9f467c30ba196a329119e259', value: this.password, onTextChange: e => (this.password = e.detail), variant: "icon", label: "", placeholder: t.t('Lcz_Password', { fallback: 'Password' }), type: this.showPassword ? 'text' : 'password' }, index.h("ir-icons", { key: '8e3b8f1776318497506f604abcb43c77c859e030', name: "key", slot: "icon" })), index.h("button", { key: '84890b8c47e176b8f935b242942e6fa09652e457', type: "button", class: "password_toggle", onClick: () => (this.showPassword = !this.showPassword) }, index.h("ir-icons", { key: '674a12908bcbe7b75e59401c30830e8dd324a2f2', name: !this.showPassword ? 'open_eye' : 'closed_eye' }))), index.h("ir-button", { key: '5c229abf9b43ed6a982792950ddde0e1959aa1c9', isLoading: irInterceptor_store.isRequestPending('/Authenticate'), btn_type: "submit", iconPosition: "left", icon_name: "unlock", text: t.t('Lcz_Login', { fallback: 'Login' }), size: "md", class: "login-btn" }), index.h("div", { key: 'e8c32969e05a3be2dff52740706fadbfd2eee92b', class: "card-body text-center p-0 app_links" }, index.h("a", { key: '071fdbb6f9279132586b2c81383cc5f56736d4c8', href: "https://apps.apple.com/lb/app/igloorooms/id1607846173", target: "_new" }, index.h("img", { key: '32db4d1a588173dbbaf1826b7ffff5de7feed3cc', src: "https://x.igloorooms.com/assets/images/svg/AppStore_ios.svg", alt: t.t('Lcz_InstallIglooroomsIosApp', { fallback: 'Install igloorooms iOS App' }) })), index.h("a", { key: 'cd57abf65adff2666158a3bf0e59e005c9eea63a', href: "https://play.google.com/store/apps/details?id=com.iglooroomsapp", target: "_new" }, index.h("img", { key: '525e991919421a1e115af56d5c3eb33c7bf8e795', src: "https://x.igloorooms.com/assets/images/svg/AppStore_android.svg", alt: t.t('Lcz_InstallIglooroomsAndroidApp', { fallback: 'Install igloorooms Android App' }) }))), index.h("a", { key: '40e9264edcc1ad16a4255115094c8363bebbb82a', href: "https://info.igloorooms.com/signup", class: "btn btn-outline-danger btn-block btn-md mt-2", target: "_new" }, t.t('Lcz_NewToIgloorooms', { fallback: 'New to igloorooms?' })), index.h("p", { key: '9ceb43a13dd94c17c8b0eae5a80722d573e268b8', class: 'font-small-3  my-1' }, t.t('Lcz_ByLoggingInYouAccept', { fallback: 'By logging in, you accept our' }), ' ', index.h("span", { key: '9e3c79b6d6b9ddf33f6430fecc57acad2fdbdb1a' }, index.h("a", { key: '236eccca58d73c853dec90029d51e6c4163bc1f8', href: "https://info.igloorooms.com/privacy/", target: "_new" }, t.t('Lcz_PrivacyAndCookiesPolicies', { fallback: 'Privacy and Cookies Policies' }))), ' ', t.t('Lcz_NeedHelpContactSupport', { fallback: 'Need help? support@igloorooms.com' })))));
    }
};
IrLogin.style = irLoginCss();

exports.ir_login = IrLogin;
