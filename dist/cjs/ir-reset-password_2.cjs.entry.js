'use strict';

var index = require('./index-DHtMR1k2.js');
var ApiClient = require('./ApiClient-C1DB9gUb.js');
var authenticate_service = require('./authenticate.service-CUEKvxj9.js');
var index$1 = require('./index-0ujfnNkk.js');
var constants = require('./constants-BLID23LD.js');
var index$2 = require('./index-CLqkDPTC.js');
var locale_controller = require('./locale.controller-GX52Bkc5.js');
var t = require('./t-DoQbzPaU.js');
var user_service = require('./user.service-WdWp0egC.js');
var calendarData = require('./calendar-data-CSznH-WR.js');
var functions = require('./functions-Ee24GcSd.js');
var irDate = require('./ir-date-DcgU6GRB.js');
require('./moment-CdViwxPQ.js');
require('./axios-EresIryl.js');
require('./_commonjsHelpers-BJu3ubxk.js');
require('./language-injector-BAyhgjk2.js');
require('./commonSchemas-CiDP0A_z.js');
require('./locales.store-CDGGdQYn.js');
require('./language-observer-DKp37LIu.js');
require('./utils-3PF0V9Qb.js');
require('./booking.dto-CoE7ybFw.js');
require('./type-CGs9vIqN.js');
require('./calendar-dates-BxDGM1ix.js');

const irResetPasswordCss = () => `.base-host.sc-ir-reset-password{height:100vh;display:grid;align-content:center;padding:2rem;box-sizing:border-box;background-position:center;background-repeat:no-repeat;background-size:cover;background:white}p.sc-ir-reset-password,input.sc-ir-reset-password,button.sc-ir-reset-password{margin:0}p.sc-ir-reset-password,input.sc-ir-reset-password,button.sc-ir-reset-password,div.sc-ir-reset-password,section.sc-ir-reset-password,form.sc-ir-reset-password{box-sizing:border-box}.lock-icon.sc-ir-reset-password{align-self:center}.form-container.sc-ir-reset-password{padding:1rem;display:flex;flex-direction:column;height:100%;background:white;border-radius:0.25rem;gap:1rem;width:100%;max-width:38rem;margin-inline-start:auto;margin-inline-end:auto}.separator-container.sc-ir-reset-password{display:flex;align-items:center;gap:0.5rem;padding-top:1.5rem;padding-bottom:1rem}.separator-container.sc-ir-reset-password p.sc-ir-reset-password{color:#6b6f82;font-size:1rem}.separator.sc-ir-reset-password{flex:1 1 0%;height:1px;background:#dadada}.login-btn.sc-ir-reset-password{margin-top:1rem}.logo.sc-ir-reset-password{align-self:center}.app_links.sc-ir-reset-password{display:flex;align-items:center;justify-content:center;gap:1rem;padding-block:0.5rem}.app_links.sc-ir-reset-password a.sc-ir-reset-password img.sc-ir-reset-password{width:70%}.password_toggle.sc-ir-reset-password{all:unset;position:absolute;top:2px;inset-inline-end:1rem}`;

const sheetCss$1 = () => `.sc-ir-reset-password-h{height:100%}.sheet-container.sc-ir-reset-password{display:flex !important;flex-direction:column !important;background:white;height:100vh;gap:1rem;z-index:1000}.sheet-container.sc-ir-reset-password{height:-webkit-fill-available;height:100vh;height:100dvh}.sheet-footer.sc-ir-reset-password{position:sticky;bottom:0;z-index:20;background:white;border-top:1px solid #e4e5ec;display:flex;flex-direction:column;padding:1rem;gap:0.5rem}.sheet-header.sc-ir-reset-password{position:sticky;top:0;z-index:10;background:white}.sheet-body.sc-ir-reset-password{flex:1 1 0%}@media (min-width: 768px){.sheet-footer.sc-ir-reset-password{flex-direction:row;align-items:center}}`;

const IrResetPassword = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.closeSideBar = index.createEvent(this, "closeSideBar", 7);
    }
    get el() { return index.getElement(this); }
    username;
    old_pwd;
    ticket;
    skip2Fa;
    language = 'en';
    confirmPassword;
    password;
    showValidator = false;
    autoValidate = false;
    error = {};
    submitted = false;
    isLoading = false;
    isFetching = false;
    closeSideBar;
    ApiClient = new ApiClient.ApiClient();
    authService = new authenticate_service.AuthService();
    systemService = new index$1.SystemService();
    initialized = false;
    componentWillLoad() {
        if (this.ticket) {
            this.ApiClient.setApiClient(this.ticket);
        }
    }
    componentDidLoad() {
        this.init();
    }
    handleTicketChange(oldValue, newValue) {
        if (oldValue !== newValue) {
            this.ApiClient.setApiClient(this.ticket);
            this.init();
        }
    }
    async init() {
        if (!this.ticket || this.initialized) {
            return;
        }
        await Promise.all([
            locale_controller.LocaleController.load({ language: this.language, tables: locale_controller.SCREEN_TABLES.resetPassword }),
            this.systemService.checkOTPNecessity({
                METHOD_NAME: 'Change_User_Pwd',
            }),
        ]);
        this.initialized = false;
    }
    ResetPasswordSchema = index$2.libExports.z.object({
        password: index$2.libExports.z.string().regex(constants.CONSTANTS.PASSWORD),
        confirm_password: index$2.libExports.z
            .string()
            .nullable()
            .refine(password => {
            if (!constants.CONSTANTS.PASSWORD.test(password)) {
                return false;
            }
            return password === this.password;
        }, { message: t.t('Lcz_PasswordMinLength', { fallback: 'Password must be at least 8 characters long.' }) }),
    });
    async handleChangePassword(e) {
        e.preventDefault();
        try {
            this.error = {};
            this.isLoading = true;
            this.autoValidate = true;
            this.ResetPasswordSchema.parse({
                password: this.password,
                confirm_password: this.confirmPassword,
            });
            await this.authService.changeUserPwd({
                username: this.username,
                new_pwd: this.password,
                old_pwd: this.old_pwd,
            });
            if (!this.skip2Fa) {
                // this.submitted = true;
                window.history.back();
            }
            if (this.el.slot === 'sidebar-body') {
                this.closeSideBar.emit();
            }
        }
        catch (error) {
            if (error instanceof index$2.libExports.ZodError) {
                let validationErrors = {};
                error.issues.map(issue => {
                    const path = issue.path[0];
                    console.log(path, issue);
                    if (path === 'password') {
                        this.showValidator = true;
                    }
                    validationErrors[path] = true;
                });
                this.error = validationErrors;
            }
        }
        finally {
            this.isLoading = false;
        }
    }
    handleOtpFinished(e) {
        if (e.detail.type === 'success') {
            return;
        }
        if (this.el.slot !== 'sidebar-body') {
            window.history.back();
        }
        else {
            this.closeSideBar.emit();
        }
    }
    render() {
        const insideSidebar = this.el.slot === 'sidebar-body';
        // if (!locales.entries && !insideSidebar) {
        //   return <ir-loading-screen></ir-loading-screen>;
        // }
        return (index.h("div", { key: '60cbb4f0099db3b59414436dbc64738d979a8c6c', class: { 'base-host': !insideSidebar, 'h-100': insideSidebar } }, index.h(index.Fragment, { key: 'b2ef8afe54b75e8135bab6baef721f5c5ddd7448' }, !insideSidebar && (index.h(index.Fragment, { key: '4cb84152afa190301e3739efd7f5a5a638164306' }, index.h("ir-interceptor", { key: '1660a566e7f9abc8a407a2ee2da153ea2582ac5d', suppressToastEndpoints: ['/Change_User_Pwd'] }), index.h("ir-toast", { key: '15247294a044b135e500862707928b2c8aa82e06' }))), index.h("form", { key: '4cdb8debbc6540ef369e3c4da5c787d439d409cc', onSubmit: this.handleChangePassword.bind(this), class: { 'sheet-container': insideSidebar } }, insideSidebar && index.h("ir-title", { key: '92da58d475cf21d7e11a048161c026144aa5f038', class: "px-1 sheet-header", displayContext: "sidebar", label: t.t('Lcz_ChangePassword', { fallback: 'Change Password' }) }), index.h("div", { key: '4345387d825d10a91cff60e7dfe61fa437227508', class: { 'form-container': true, 'sheet-body px-1': insideSidebar, 'px-2': !insideSidebar } }, index.h("svg", { key: '35aa3dd80a6af39baa631e08f4e28762286f1c35', class: "lock-icon", xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 448 512", height: 24, width: 24 }, index.h("path", { key: '2deeaa7fb0ca252e6e85d1d3f316b9338d3b5d4f', fill: "currentColor", d: "M144 144l0 48 160 0 0-48c0-44.2-35.8-80-80-80s-80 35.8-80 80zM80 192l0-48C80 64.5 144.5 0 224 0s144 64.5 144 144l0 48 16 0c35.3 0 64 28.7 64 64l0 192c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 256c0-35.3 28.7-64 64-64l16 0z" })), index.h("div", { key: 'f9de395a4231e115d07d88b35bd3d391c4e272d8', class: "text-center mb-2" }, index.h("h4", { key: 'de98cb51b5b7ae6c6c748ad303607fe0a2127cd4', class: "mb-1" }, t.t('Lcz_SetNewPassword')), this.submitted ? (index.h("p", null, t.t('Lcz_EmailSentConfirmPasswordChange', { fallback: 'An email has been sent to your address. Please check your inbox to confirm the password change.' }))) : (index.h("p", null, t.t('Lcz_NewPasswordMustBeDifferent', { fallback: 'Your new password must be different to previously used password' })))), !this.submitted && (index.h("section", { key: 'baa70f469a2828942b938a8a2c57f6dab82948b7' }, index.h("div", { key: '91a7086a8ac3c4d2ed8195d7b4b963851d4bbfa8', class: 'mb-2 d-flex flex-column', style: { gap: '1rem' } }, index.h("div", { key: '215896937c3a3cd7849f4a1e70c1aa248a0ca7f9', class: "m-0 p-0" }, index.h("div", { key: '27b8dc4a6cd1e0ff7881d797806f33a69ccc9ecc', class: 'position-relative' }, index.h("ir-validator", { key: 'c011a782cc4417dc1b697e831eb4345850c8e08c', schema: this.ResetPasswordSchema.shape.password, value: this.password }, index.h("ir-input", { key: 'edefc24c2f8bd199cdfacb6fe39a89e8167fdd36', type: "password", passwordToggle: true, "onText-change": e => (this.password = e.detail), onInputFocus: () => (this.showValidator = true), placeholder: t.t('Lcz_NewPassword', { fallback: 'New password' }), value: this.password }))), this.showValidator && index.h("ir-password-validator", { key: '0c225bea81aefbfeeb62c5dfab3be534edd62219', class: "mb-1", password: this.password })), index.h("div", { key: 'fcddbd2eec1404aededbe71675f95781ed234974', class: 'position-relative' }, index.h("ir-validator", { key: 'b6be9acd83b805303f894c23a9745652cba03846', schema: this.ResetPasswordSchema.shape.confirm_password, value: this.confirmPassword }, index.h("ir-input", { key: 'f692d25dde2580b9d774d0315726341eabbdaaf7', type: "password", passwordToggle: true, "onText-change": e => (this.confirmPassword = e.detail), placeholder: t.t('Lcz_ConfirmPassword', { fallback: 'Confirm password' }), value: this.confirmPassword })))), !insideSidebar && (index.h("div", { key: '0cb9a26dbe2e6b442ebc4845c79cbbdd2dbc45fb', class: "d-flex flex-column mt-2 flex-sm-row align-items-sm-center", style: { gap: '0.5rem' } }, index.h("ir-custom-button", { key: 'e87dc5a8bc8c8425411fee3208a3c0510860e0bb',
            // btn_styles={'flex-fill'}
            onClickHandler: () => window.history.back(), class: "flex-fill",
            // text={t('Lcz_Cancel', { fallback: 'Cancel' })}
            size: "m", appearance: "filled", variant: "neutral" }, t.t('Lcz_Cancel', { fallback: 'Cancel' })), index.h("ir-custom-button", { key: '37af130cb9446eb57cdb82ca16b9481996360193',
            // btn_styles={'flex-fill'}
            class: "flex-fill", loading: this.isLoading, type: "submit", size: "m", variant: "brand" }, t.t('Lcz_ChangePassword', { fallback: 'Change Password' }))))))), insideSidebar && (index.h("div", { key: 'afcc1aedd6e071ba2b1052e375689c14b2f2a51e', class: 'sheet-footer w-full' }, index.h("ir-custom-button", { key: '671fd493b5a667ef676261e74f390fa6b8c8a90b', onClickHandler: () => this.closeSideBar.emit(null), class: "flex-fill", appearance: "filled", variant: "neutral", size: "m" }, t.t('Lcz_Cancel', { fallback: 'Cancel' })), index.h("ir-custom-button", { key: '210cc52db1d1431649e1a776f2fdd65794ab2e0e', variant: "brand", loading: this.isLoading, class: "flex-fill", type: "submit", size: "m" }, t.t('Lcz_ChangePassword', { fallback: 'Change Password' }))))))));
    }
    static get watchers() { return {
        "ticket": [{
                "handleTicketChange": 0
            }]
    }; }
};
IrResetPassword.style = irResetPasswordCss() + sheetCss$1();

var uaParser$1 = {exports: {}};

var uaParser = uaParser$1.exports;

var hasRequiredUaParser;

function requireUaParser () {
	if (hasRequiredUaParser) return uaParser$1.exports;
	hasRequiredUaParser = 1;
	(function (module, exports) {
		/////////////////////////////////////////////////////////////////////////////////
		/* UAParser.js v2.0.3
		   Copyright © 2012-2025 Faisal Salman <f@faisalman.com>
		   AGPLv3 License *//*
		   Detect Browser, Engine, OS, CPU, and Device type/model from User-Agent data.
		   Supports browser & node.js environment. 
		   Demo   : https://uaparser.dev
		   Source : https://github.com/faisalman/ua-parser-js */
		/////////////////////////////////////////////////////////////////////////////////

		/* jshint esversion: 3 */ 
		/* globals window */

		(function (window, undefined$1) {
		    
		    //////////////
		    // Constants
		    /////////////

		    var LIBVERSION  = '2.0.3',
		        UA_MAX_LENGTH = 500,
		        USER_AGENT  = 'user-agent',
		        EMPTY       = '',
		        UNKNOWN     = '?',

		        // typeof
		        FUNC_TYPE   = 'function',
		        UNDEF_TYPE  = 'undefined',
		        OBJ_TYPE    = 'object',
		        STR_TYPE    = 'string',

		        // properties
		        UA_BROWSER  = 'browser',
		        UA_CPU      = 'cpu',
		        UA_DEVICE   = 'device',
		        UA_ENGINE   = 'engine',
		        UA_OS       = 'os',
		        UA_RESULT   = 'result',
		        
		        NAME        = 'name',
		        TYPE        = 'type',
		        VENDOR      = 'vendor',
		        VERSION     = 'version',
		        ARCHITECTURE= 'architecture',
		        MAJOR       = 'major',
		        MODEL       = 'model',

		        // device types
		        CONSOLE     = 'console',
		        MOBILE      = 'mobile',
		        TABLET      = 'tablet',
		        SMARTTV     = 'smarttv',
		        WEARABLE    = 'wearable',
		        XR          = 'xr',
		        EMBEDDED    = 'embedded',

		        // browser types
		        INAPP       = 'inapp',

		        // client hints
		        BRANDS      = 'brands',
		        FORMFACTORS = 'formFactors',
		        FULLVERLIST = 'fullVersionList',
		        PLATFORM    = 'platform',
		        PLATFORMVER = 'platformVersion',
		        BITNESS     = 'bitness',
		        CH_HEADER   = 'sec-ch-ua',
		        CH_HEADER_FULL_VER_LIST = CH_HEADER + '-full-version-list',
		        CH_HEADER_ARCH      = CH_HEADER + '-arch',
		        CH_HEADER_BITNESS   = CH_HEADER + '-' + BITNESS,
		        CH_HEADER_FORM_FACTORS = CH_HEADER + '-form-factors',
		        CH_HEADER_MOBILE    = CH_HEADER + '-' + MOBILE,
		        CH_HEADER_MODEL     = CH_HEADER + '-' + MODEL,
		        CH_HEADER_PLATFORM  = CH_HEADER + '-' + PLATFORM,
		        CH_HEADER_PLATFORM_VER = CH_HEADER_PLATFORM + '-version',
		        CH_ALL_VALUES       = [BRANDS, FULLVERLIST, MOBILE, MODEL, PLATFORM, PLATFORMVER, ARCHITECTURE, FORMFACTORS, BITNESS],

		        // device vendors
		        AMAZON      = 'Amazon',
		        APPLE       = 'Apple',
		        ASUS        = 'ASUS',
		        BLACKBERRY  = 'BlackBerry',
		        GOOGLE      = 'Google',
		        HUAWEI      = 'Huawei',
		        LENOVO      = 'Lenovo',
		        HONOR       = 'Honor',
		        LG          = 'LG',
		        MICROSOFT   = 'Microsoft',
		        MOTOROLA    = 'Motorola',
		        NVIDIA      = 'Nvidia',
		        ONEPLUS     = 'OnePlus',
		        OPPO        = 'OPPO',
		        SAMSUNG     = 'Samsung',
		        SHARP       = 'Sharp',
		        SONY        = 'Sony',
		        XIAOMI      = 'Xiaomi',
		        ZEBRA       = 'Zebra',

		        // browsers
		        CHROME      = 'Chrome',
		        CHROMIUM    = 'Chromium',
		        CHROMECAST  = 'Chromecast',
		        EDGE        = 'Edge',
		        FIREFOX     = 'Firefox',
		        OPERA       = 'Opera',
		        FACEBOOK    = 'Facebook',
		        SOGOU       = 'Sogou',

		        PREFIX_MOBILE  = 'Mobile ',
		        SUFFIX_BROWSER = ' Browser',

		        // os
		        WINDOWS     = 'Windows';
		   
		    var isWindow            = typeof window !== UNDEF_TYPE,
		        NAVIGATOR           = (isWindow && window.navigator) ? 
		                                window.navigator : 
		                                undefined$1,
		        NAVIGATOR_UADATA    = (NAVIGATOR && NAVIGATOR.userAgentData) ? 
		                                NAVIGATOR.userAgentData : 
		                                undefined$1;

		    ///////////
		    // Helper
		    //////////

		    var extend = function (defaultRgx, extensions) {
		            var mergedRgx = {};
		            var extraRgx = extensions;
		            if (!isExtensions(extensions)) {
		                extraRgx = {};
		                for (var i in extensions) {
		                    for (var j in extensions[i]) {
		                        extraRgx[j] = extensions[i][j].concat(extraRgx[j] ? extraRgx[j] : []);
		                    }
		                }
		            }
		            for (var k in defaultRgx) {
		                mergedRgx[k] = extraRgx[k] && extraRgx[k].length % 2 === 0 ? extraRgx[k].concat(defaultRgx[k]) : defaultRgx[k];
		            }
		            return mergedRgx;
		        },
		        enumerize = function (arr) {
		            var enums = {};
		            for (var i=0; i<arr.length; i++) {
		                enums[arr[i].toUpperCase()] = arr[i];
		            }
		            return enums;
		        },
		        has = function (str1, str2) {
		            if (typeof str1 === OBJ_TYPE && str1.length > 0) {
		                for (var i in str1) {
		                    if (lowerize(str1[i]) == lowerize(str2)) return true;
		                }
		                return false;
		            }
		            return isString(str1) ? lowerize(str2).indexOf(lowerize(str1)) !== -1 : false;
		        },
		        isExtensions = function (obj, deep) {
		            for (var prop in obj) {
		                return /^(browser|cpu|device|engine|os)$/.test(prop) || (deep ? isExtensions(obj[prop]) : false);
		            }
		        },
		        isString = function (val) {
		            return typeof val === STR_TYPE;
		        },
		        itemListToArray = function (header) {
		            if (!header) return undefined$1;
		            var arr = [];
		            var tokens = strip(/\\?\"/g, header).split(',');
		            for (var i = 0; i < tokens.length; i++) {
		                if (tokens[i].indexOf(';') > -1) {
		                    var token = trim(tokens[i]).split(';v=');
		                    arr[i] = { brand : token[0], version : token[1] };
		                } else {
		                    arr[i] = trim(tokens[i]);
		                }
		            }
		            return arr;
		        },
		        lowerize = function (str) {
		            return isString(str) ? str.toLowerCase() : str;
		        },
		        majorize = function (version) {
		            return isString(version) ? strip(/[^\d\.]/g, version).split('.')[0] : undefined$1;
		        },
		        setProps = function (arr) {
		            for (var i in arr) {
		                var propName = arr[i];
		                if (typeof propName == OBJ_TYPE && propName.length == 2) {
		                    this[propName[0]] = propName[1];
		                } else {
		                    this[propName] = undefined$1;
		                }
		            }
		            return this;
		        },
		        strip = function (pattern, str) {
		            return isString(str) ? str.replace(pattern, EMPTY) : str;
		        },
		        stripQuotes = function (str) {
		            return strip(/\\?\"/g, str); 
		        },
		        trim = function (str, len) {
		            if (isString(str)) {
		                str = strip(/^\s\s*/, str);
		                return typeof len === UNDEF_TYPE ? str : str.substring(0, UA_MAX_LENGTH);
		            }
		    };

		    ///////////////
		    // Map helper
		    //////////////

		    var rgxMapper = function (ua, arrays) {

		            if(!ua || !arrays) return;

		            var i = 0, j, k, p, q, matches, match;

		            // loop through all regexes maps
		            while (i < arrays.length && !matches) {

		                var regex = arrays[i],       // even sequence (0,2,4,..)
		                    props = arrays[i + 1];   // odd sequence (1,3,5,..)
		                j = k = 0;

		                // try matching uastring with regexes
		                while (j < regex.length && !matches) {

		                    if (!regex[j]) { break; }
		                    matches = regex[j++].exec(ua);

		                    if (!!matches) {
		                        for (p = 0; p < props.length; p++) {
		                            match = matches[++k];
		                            q = props[p];
		                            // check if given property is actually array
		                            if (typeof q === OBJ_TYPE && q.length > 0) {
		                                if (q.length === 2) {
		                                    if (typeof q[1] == FUNC_TYPE) {
		                                        // assign modified match
		                                        this[q[0]] = q[1].call(this, match);
		                                    } else {
		                                        // assign given value, ignore regex match
		                                        this[q[0]] = q[1];
		                                    }
		                                } else if (q.length === 3) {
		                                    // check whether function or regex
		                                    if (typeof q[1] === FUNC_TYPE && !(q[1].exec && q[1].test)) {
		                                        // call function (usually string mapper)
		                                        this[q[0]] = match ? q[1].call(this, match, q[2]) : undefined$1;
		                                    } else {
		                                        // sanitize match using given regex
		                                        this[q[0]] = match ? match.replace(q[1], q[2]) : undefined$1;
		                                    }
		                                } else if (q.length === 4) {
		                                        this[q[0]] = match ? q[3].call(this, match.replace(q[1], q[2])) : undefined$1;
		                                }
		                            } else {
		                                this[q] = match ? match : undefined$1;
		                            }
		                        }
		                    }
		                }
		                i += 2;
		            }
		        },

		        strMapper = function (str, map) {

		            for (var i in map) {
		                // check if current value is array
		                if (typeof map[i] === OBJ_TYPE && map[i].length > 0) {
		                    for (var j = 0; j < map[i].length; j++) {
		                        if (has(map[i][j], str)) {
		                            return (i === UNKNOWN) ? undefined$1 : i;
		                        }
		                    }
		                } else if (has(map[i], str)) {
		                    return (i === UNKNOWN) ? undefined$1 : i;
		                }
		            }
		            return map.hasOwnProperty('*') ? map['*'] : str;
		    };

		    ///////////////
		    // String map
		    //////////////

		    var windowsVersionMap = {
		            'ME'        : '4.90',
		            'NT 3.11'   : 'NT3.51',
		            'NT 4.0'    : 'NT4.0',
		            '2000'      : 'NT 5.0',
		            'XP'        : ['NT 5.1', 'NT 5.2'],
		            'Vista'     : 'NT 6.0',
		            '7'         : 'NT 6.1',
		            '8'         : 'NT 6.2',
		            '8.1'       : 'NT 6.3',
		            '10'        : ['NT 6.4', 'NT 10.0'],
		            'RT'        : 'ARM'
		        },
		        
		        formFactorsMap = {
		            'embedded'  : 'Automotive',
		            'mobile'    : 'Mobile',
		            'tablet'    : ['Tablet', 'EInk'],
		            'smarttv'   : 'TV',
		            'wearable'  : 'Watch',
		            'xr'        : ['VR', 'XR'],
		            '?'         : ['Desktop', 'Unknown'],
		            '*'         : undefined$1
		    };

		    //////////////
		    // Regex map
		    /////////////

		    var defaultRegexes = {

		        browser : [[

		            // Most common regardless engine
		            /\b(?:crmo|crios)\/([\w\.]+)/i                                      // Chrome for Android/iOS
		            ], [VERSION, [NAME, PREFIX_MOBILE + 'Chrome']], [
		            /edg(?:e|ios|a)?\/([\w\.]+)/i                                       // Microsoft Edge
		            ], [VERSION, [NAME, 'Edge']], [

		            // Presto based
		            /(opera mini)\/([-\w\.]+)/i,                                        // Opera Mini
		            /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i,                 // Opera Mobi/Tablet
		            /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i                           // Opera
		            ], [NAME, VERSION], [
		            /opios[\/ ]+([\w\.]+)/i                                             // Opera mini on iphone >= 8.0
		            ], [VERSION, [NAME, OPERA+' Mini']], [
		            /\bop(?:rg)?x\/([\w\.]+)/i                                          // Opera GX
		            ], [VERSION, [NAME, OPERA+' GX']], [
		            /\bopr\/([\w\.]+)/i                                                 // Opera Webkit
		            ], [VERSION, [NAME, OPERA]], [

		            // Mixed
		            /\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i            // Baidu
		            ], [VERSION, [NAME, 'Baidu']], [
		            /\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i                       // Maxthon
		            ], [VERSION, [NAME, 'Maxthon']], [
		            /(kindle)\/([\w\.]+)/i,                                             // Kindle
		            /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i,      
		                                                                                // Lunascape/Maxthon/Netfront/Jasmine/Blazer/Sleipnir
		            // Trident based
		            /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i,        // Avant/IEMobile/SlimBrowser/SlimBoat/Slimjet
		            /(?:ms|\()(ie) ([\w\.]+)/i,                                         // Internet Explorer

		            // Blink/Webkit/KHTML based                                         // Flock/RockMelt/Midori/Epiphany/Silk/Skyfire/Bolt/Iron/Iridium/PhantomJS/Bowser/QupZilla/Falkon/LG Browser/Otter/qutebrowser/Dooble
		            /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon|otter|dooble|(?:lg |qute)browser)\/([-\w\.]+)/i,
		                                                                                // Rekonq/Puffin/Brave/Whale/QQBrowserLite/QQ//Vivaldi/DuckDuckGo/Klar/Helio/Dragon
		            /(heytap|ovi|115|surf)browser\/([\d\.]+)/i,                         // HeyTap/Ovi/115/Surf
		            /(ecosia|weibo)(?:__| \w+@)([\d\.]+)/i                              // Ecosia/Weibo
		            ], [NAME, VERSION], [
		            /quark(?:pc)?\/([-\w\.]+)/i                                         // Quark
		            ], [VERSION, [NAME, 'Quark']], [
		            /\bddg\/([\w\.]+)/i                                                 // DuckDuckGo
		            ], [VERSION, [NAME, 'DuckDuckGo']], [
		            /(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i                 // UCBrowser
		            ], [VERSION, [NAME, 'UCBrowser']], [
		            /microm.+\bqbcore\/([\w\.]+)/i,                                     // WeChat Desktop for Windows Built-in Browser
		            /\bqbcore\/([\w\.]+).+microm/i,
		            /micromessenger\/([\w\.]+)/i                                        // WeChat
		            ], [VERSION, [NAME, 'WeChat']], [
		            /konqueror\/([\w\.]+)/i                                             // Konqueror
		            ], [VERSION, [NAME, 'Konqueror']], [
		            /trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i                       // IE11
		            ], [VERSION, [NAME, 'IE']], [
		            /ya(?:search)?browser\/([\w\.]+)/i                                  // Yandex
		            ], [VERSION, [NAME, 'Yandex']], [
		            /slbrowser\/([\w\.]+)/i                                             // Smart Lenovo Browser
		            ], [VERSION, [NAME, 'Smart ' + LENOVO + SUFFIX_BROWSER]], [
		            /(avast|avg)\/([\w\.]+)/i                                           // Avast/AVG Secure Browser
		            ], [[NAME, /(.+)/, '$1 Secure' + SUFFIX_BROWSER], VERSION], [
		            /\bfocus\/([\w\.]+)/i                                               // Firefox Focus
		            ], [VERSION, [NAME, FIREFOX+' Focus']], [
		            /\bopt\/([\w\.]+)/i                                                 // Opera Touch
		            ], [VERSION, [NAME, OPERA+' Touch']], [
		            /coc_coc\w+\/([\w\.]+)/i                                            // Coc Coc Browser
		            ], [VERSION, [NAME, 'Coc Coc']], [
		            /dolfin\/([\w\.]+)/i                                                // Dolphin
		            ], [VERSION, [NAME, 'Dolphin']], [
		            /coast\/([\w\.]+)/i                                                 // Opera Coast
		            ], [VERSION, [NAME, OPERA+' Coast']], [
		            /miuibrowser\/([\w\.]+)/i                                           // MIUI Browser
		            ], [VERSION, [NAME, 'MIUI' + SUFFIX_BROWSER]], [
		            /fxios\/([\w\.-]+)/i                                                // Firefox for iOS
		            ], [VERSION, [NAME, PREFIX_MOBILE + FIREFOX]], [
		            /\bqihoobrowser\/?([\w\.]*)/i                                       // 360
		            ], [VERSION, [NAME, '360']], [
		            /\b(qq)\/([\w\.]+)/i                                                // QQ
		            ], [[NAME, /(.+)/, '$1Browser'], VERSION], [
		            /(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i
		            ], [[NAME, /(.+)/, '$1' + SUFFIX_BROWSER], VERSION], [              // Oculus/Sailfish/HuaweiBrowser/VivoBrowser/PicoBrowser
		            /samsungbrowser\/([\w\.]+)/i                                        // Samsung Internet
		            ], [VERSION, [NAME, SAMSUNG + ' Internet']], [
		            /metasr[\/ ]?([\d\.]+)/i                                            // Sogou Explorer
		            ], [VERSION, [NAME, SOGOU + ' Explorer']], [
		            /(sogou)mo\w+\/([\d\.]+)/i                                          // Sogou Mobile
		            ], [[NAME, SOGOU + ' Mobile'], VERSION], [
		            /(electron)\/([\w\.]+) safari/i,                                    // Electron-based App
		            /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i,                   // Tesla
		            /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i   // QQ/2345
		            ], [NAME, VERSION], [
		            /(lbbrowser|rekonq)/i                                               // LieBao Browser/Rekonq
		            ], [NAME], [
		            /ome\/([\w\.]+) \w* ?(iron) saf/i,                                  // Iron
		            /ome\/([\w\.]+).+qihu (360)[es]e/i                                  // 360
		            ], [VERSION, NAME], [

		            // WebView
		            /((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i       // Facebook App for iOS & Android
		            ], [[NAME, FACEBOOK], VERSION, [TYPE, INAPP]], [
		            /(Klarna)\/([\w\.]+)/i,                                             // Klarna Shopping Browser for iOS & Android
		            /(kakao(?:talk|story))[\/ ]([\w\.]+)/i,                             // Kakao App
		            /(naver)\(.*?(\d+\.[\w\.]+).*\)/i,                                  // Naver InApp
		            /(daum)apps[\/ ]([\w\.]+)/i,                                        // Daum App
		            /safari (line)\/([\w\.]+)/i,                                        // Line App for iOS
		            /\b(line)\/([\w\.]+)\/iab/i,                                        // Line App for Android
		            /(alipay)client\/([\w\.]+)/i,                                       // Alipay
		            /(twitter)(?:and| f.+e\/([\w\.]+))/i,                               // Twitter
		            /(instagram|snapchat)[\/ ]([-\w\.]+)/i                              // Instagram/Snapchat
		            ], [NAME, VERSION, [TYPE, INAPP]], [
		            /\bgsa\/([\w\.]+) .*safari\//i                                      // Google Search Appliance on iOS
		            ], [VERSION, [NAME, 'GSA'], [TYPE, INAPP]], [
		            /musical_ly(?:.+app_?version\/|_)([\w\.]+)/i                        // TikTok
		            ], [VERSION, [NAME, 'TikTok'], [TYPE, INAPP]], [
		            /\[(linkedin)app\]/i                                                // LinkedIn App for iOS & Android
		            ], [NAME, [TYPE, INAPP]], [

		            /(chromium)[\/ ]([-\w\.]+)/i                                        // Chromium
		            ], [NAME, VERSION], [

		            /headlesschrome(?:\/([\w\.]+)| )/i                                  // Chrome Headless
		            ], [VERSION, [NAME, CHROME+' Headless']], [

		            / wv\).+(chrome)\/([\w\.]+)/i                                       // Chrome WebView
		            ], [[NAME, CHROME+' WebView'], VERSION], [

		            /droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i           // Android Browser
		            ], [VERSION, [NAME, 'Android' + SUFFIX_BROWSER]], [

		            /chrome\/([\w\.]+) mobile/i                                         // Chrome Mobile
		            ], [VERSION, [NAME, PREFIX_MOBILE + 'Chrome']], [

		            /(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i       // Chrome/OmniWeb/Arora/Tizen/Nokia
		            ], [NAME, VERSION], [

		            /version\/([\w\.\,]+) .*mobile(?:\/\w+ | ?)safari/i                 // Safari Mobile
		            ], [VERSION, [NAME, PREFIX_MOBILE + 'Safari']], [
		            /iphone .*mobile(?:\/\w+ | ?)safari/i
		            ], [[NAME, PREFIX_MOBILE + 'Safari']], [
		            /version\/([\w\.\,]+) .*(safari)/i                                  // Safari
		            ], [VERSION, NAME], [
		            /webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i                      // Safari < 3.0
		            ], [NAME, [VERSION, '1']], [

		            /(webkit|khtml)\/([\w\.]+)/i
		            ], [NAME, VERSION], [

		            // Gecko based
		            /(?:mobile|tablet);.*(firefox)\/([\w\.-]+)/i                        // Firefox Mobile
		            ], [[NAME, PREFIX_MOBILE + FIREFOX], VERSION], [
		            /(navigator|netscape\d?)\/([-\w\.]+)/i                              // Netscape
		            ], [[NAME, 'Netscape'], VERSION], [
		            /(wolvic|librewolf)\/([\w\.]+)/i                                    // Wolvic/LibreWolf
		            ], [NAME, VERSION], [
		            /mobile vr; rv:([\w\.]+)\).+firefox/i                               // Firefox Reality
		            ], [VERSION, [NAME, FIREFOX+' Reality']], [
		            /ekiohf.+(flow)\/([\w\.]+)/i,                                       // Flow
		            /(swiftfox)/i,                                                      // Swiftfox
		            /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i,
		                                                                                // IceDragon/Iceweasel/Camino/Chimera/Fennec/Maemo/Minimo/Conkeror
		            /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i,
		                                                                                // Firefox/SeaMonkey/K-Meleon/IceCat/IceApe/Firebird/Phoenix
		            /(firefox)\/([\w\.]+)/i,                                            // Other Firefox-based
		            /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i,                         // Mozilla

		            // Other
		            /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i,
		                                                                                // Polaris/Lynx/Dillo/iCab/Doris/Amaya/w3m/NetSurf/Obigo/Mosaic/Go/ICE/UP.Browser/Ladybird
		            /\b(links) \(([\w\.]+)/i                                            // Links
		            ], [NAME, [VERSION, /_/g, '.']], [
		            
		            /(cobalt)\/([\w\.]+)/i                                              // Cobalt
		            ], [NAME, [VERSION, /[^\d\.]+./, EMPTY]]
		        ],

		        cpu : [[

		            /\b((amd|x|x86[-_]?|wow|win)64)\b/i                                 // AMD64 (x64)
		            ], [[ARCHITECTURE, 'amd64']], [

		            /(ia32(?=;))/i,                                                     // IA32 (quicktime)
		            /\b((i[346]|x)86)(pc)?\b/i                                          // IA32 (x86)
		            ], [[ARCHITECTURE, 'ia32']], [

		            /\b(aarch64|arm(v?[89]e?l?|_?64))\b/i                               // ARM64
		            ], [[ARCHITECTURE, 'arm64']], [

		            /\b(arm(v[67])?ht?n?[fl]p?)\b/i                                     // ARMHF
		            ], [[ARCHITECTURE, 'armhf']], [

		            // PocketPC mistakenly identified as PowerPC
		            /( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i
		            ], [[ARCHITECTURE, 'arm']], [

		            /((ppc|powerpc)(64)?)( mac|;|\))/i                                  // PowerPC
		            ], [[ARCHITECTURE, /ower/, EMPTY, lowerize]], [

		            / sun4\w[;\)]/i                                                     // SPARC
		            ], [[ARCHITECTURE, 'sparc']], [

		            /\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i
		                                                                                // IA64, 68K, ARM/64, AVR/32, IRIX/64, MIPS/64, SPARC/64, PA-RISC
		            ], [[ARCHITECTURE, lowerize]]
		        ],

		        device : [[

		            //////////////////////////
		            // MOBILES & TABLETS
		            /////////////////////////

		            // Samsung
		            /\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i
		            ], [MODEL, [VENDOR, SAMSUNG], [TYPE, TABLET]], [
		            /\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i,
		            /samsung[- ]((?!sm-[lr])[-\w]+)/i,
		            /sec-(sgh\w+)/i
		            ], [MODEL, [VENDOR, SAMSUNG], [TYPE, MOBILE]], [

		            // Apple
		            /(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i                          // iPod/iPhone
		            ], [MODEL, [VENDOR, APPLE], [TYPE, MOBILE]], [
		            /\((ipad);[-\w\),; ]+apple/i,                                       // iPad
		            /applecoremedia\/[\w\.]+ \((ipad)/i,
		            /\b(ipad)\d\d?,\d\d?[;\]].+ios/i
		            ], [MODEL, [VENDOR, APPLE], [TYPE, TABLET]], [
		            /(macintosh);/i
		            ], [MODEL, [VENDOR, APPLE]], [

		            // Sharp
		            /\b(sh-?[altvz]?\d\d[a-ekm]?)/i
		            ], [MODEL, [VENDOR, SHARP], [TYPE, MOBILE]], [

		            // Honor
		            /\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i
		            ], [MODEL, [VENDOR, HONOR], [TYPE, TABLET]], [
		            /honor([-\w ]+)[;\)]/i
		            ], [MODEL, [VENDOR, HONOR], [TYPE, MOBILE]], [

		            // Huawei
		            /\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i
		            ], [MODEL, [VENDOR, HUAWEI], [TYPE, TABLET]], [
		            /(?:huawei)([-\w ]+)[;\)]/i,
		            /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i
		            ], [MODEL, [VENDOR, HUAWEI], [TYPE, MOBILE]], [

		            // Xiaomi
		            /oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i,
		            /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i                                // Mi Pad tablets
		            ],[[MODEL, /_/g, ' '], [VENDOR, XIAOMI], [TYPE, TABLET]], [

		            /\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i,                  // Xiaomi POCO
		            /\b; (\w+) build\/hm\1/i,                                           // Xiaomi Hongmi 'numeric' models
		            /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i,                             // Xiaomi Hongmi
		            /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i,                   // Xiaomi Redmi
		            /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i,        // Xiaomi Redmi 'numeric' models
		            /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, // Xiaomi Mi
		            / ([\w ]+) miui\/v?\d/i
		            ], [[MODEL, /_/g, ' '], [VENDOR, XIAOMI], [TYPE, MOBILE]], [

		            // OPPO
		            /; (\w+) bui.+ oppo/i,
		            /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i
		            ], [MODEL, [VENDOR, OPPO], [TYPE, MOBILE]], [
		            /\b(opd2(\d{3}a?))(?: bui|\))/i
		            ], [MODEL, [VENDOR, strMapper, { 'OnePlus' : ['304', '403', '203'], '*' : OPPO }], [TYPE, TABLET]], [

		            // BLU Vivo Series
		            /(vivo (5r?|6|8l?|go|one|s|x[il]?[2-4]?)[\w\+ ]*)(?: bui|\))/i
		            ], [MODEL, [VENDOR, 'BLU'], [TYPE, MOBILE]], [            
		            // Vivo
		            /; vivo (\w+)(?: bui|\))/i,
		            /\b(v[12]\d{3}\w?[at])(?: bui|;)/i
		            ], [MODEL, [VENDOR, 'Vivo'], [TYPE, MOBILE]], [

		            // Realme
		            /\b(rmx[1-3]\d{3})(?: bui|;|\))/i
		            ], [MODEL, [VENDOR, 'Realme'], [TYPE, MOBILE]], [

		            // Motorola
		            /\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i,
		            /\bmot(?:orola)?[- ](\w*)/i,
		            /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i
		            ], [MODEL, [VENDOR, MOTOROLA], [TYPE, MOBILE]], [
		            /\b(mz60\d|xoom[2 ]{0,2}) build\//i
		            ], [MODEL, [VENDOR, MOTOROLA], [TYPE, TABLET]], [

		            // LG
		            /((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i
		            ], [MODEL, [VENDOR, LG], [TYPE, TABLET]], [
		            /(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i,
		            /\blg[-e;\/ ]+(?!.*(?:browser|netcast|android tv|watch))(\w+)/i,
		            /\blg-?([\d\w]+) bui/i
		            ], [MODEL, [VENDOR, LG], [TYPE, MOBILE]], [

		            // Lenovo
		            /(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i,
		            /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i
		            ], [MODEL, [VENDOR, LENOVO], [TYPE, TABLET]], [

		            // Nokia
		            /(nokia) (t[12][01])/i
		            ], [VENDOR, MODEL, [TYPE, TABLET]], [
		            /(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i,
		            /nokia[-_ ]?(([-\w\. ]*))/i
		            ], [[MODEL, /_/g, ' '], [TYPE, MOBILE], [VENDOR, 'Nokia']], [

		            // Google
		            /(pixel (c|tablet))\b/i                                             // Google Pixel C/Tablet
		            ], [MODEL, [VENDOR, GOOGLE], [TYPE, TABLET]], [
		            /droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i                         // Google Pixel
		            ], [MODEL, [VENDOR, GOOGLE], [TYPE, MOBILE]], [

		            // Sony
		            /droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i
		            ], [MODEL, [VENDOR, SONY], [TYPE, MOBILE]], [
		            /sony tablet [ps]/i,
		            /\b(?:sony)?sgp\w+(?: bui|\))/i
		            ], [[MODEL, 'Xperia Tablet'], [VENDOR, SONY], [TYPE, TABLET]], [

		            // OnePlus
		            / (kb2005|in20[12]5|be20[12][59])\b/i,
		            /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i
		            ], [MODEL, [VENDOR, ONEPLUS], [TYPE, MOBILE]], [

		            // Amazon
		            /(alexa)webm/i,
		            /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i,                           // Kindle Fire without Silk / Echo Show
		            /(kf[a-z]+)( bui|\)).+silk\//i                                      // Kindle Fire HD
		            ], [MODEL, [VENDOR, AMAZON], [TYPE, TABLET]], [
		            /((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i                     // Fire Phone
		            ], [[MODEL, /(.+)/g, 'Fire Phone $1'], [VENDOR, AMAZON], [TYPE, MOBILE]], [

		            // BlackBerry
		            /(playbook);[-\w\),; ]+(rim)/i                                      // BlackBerry PlayBook
		            ], [MODEL, VENDOR, [TYPE, TABLET]], [
		            /\b((?:bb[a-f]|st[hv])100-\d)/i,
		            /\(bb10; (\w+)/i                                                    // BlackBerry 10
		            ], [MODEL, [VENDOR, BLACKBERRY], [TYPE, MOBILE]], [

		            // Asus
		            /(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i
		            ], [MODEL, [VENDOR, ASUS], [TYPE, TABLET]], [
		            / (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i
		            ], [MODEL, [VENDOR, ASUS], [TYPE, MOBILE]], [

		            // HTC
		            /(nexus 9)/i                                                        // HTC Nexus 9
		            ], [MODEL, [VENDOR, 'HTC'], [TYPE, TABLET]], [
		            /(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i,                         // HTC

		            // ZTE
		            /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i,
		            /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i         // Alcatel/GeeksPhone/Nexian/Panasonic/Sony
		            ], [VENDOR, [MODEL, /_/g, ' '], [TYPE, MOBILE]], [

		            // TCL
		            /tcl (xess p17aa)/i,
		            /droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])(_\w(\w|\w\w))?(\)| bui)/i
		            ], [MODEL, [VENDOR, 'TCL'], [TYPE, TABLET]], [
		            /droid [\w\.]+; (418(?:7d|8v)|5087z|5102l|61(?:02[dh]|25[adfh]|27[ai]|56[dh]|59k|65[ah])|a509dl|t(?:43(?:0w|1[adepqu])|50(?:6d|7[adju])|6(?:09dl|10k|12b|71[efho]|76[hjk])|7(?:66[ahju]|67[hw]|7[045][bh]|71[hk]|73o|76[ho]|79w|81[hks]?|82h|90[bhsy]|99b)|810[hs]))(_\w(\w|\w\w))?(\)| bui)/i
		            ], [MODEL, [VENDOR, 'TCL'], [TYPE, MOBILE]], [

		            // itel
		            /(itel) ((\w+))/i
		            ], [[VENDOR, lowerize], MODEL, [TYPE, strMapper, { 'tablet' : ['p10001l', 'w7001'], '*' : 'mobile' }]], [

		            // Acer
		            /droid.+; ([ab][1-7]-?[0178a]\d\d?)/i
		            ], [MODEL, [VENDOR, 'Acer'], [TYPE, TABLET]], [

		            // Meizu
		            /droid.+; (m[1-5] note) bui/i,
		            /\bmz-([-\w]{2,})/i
		            ], [MODEL, [VENDOR, 'Meizu'], [TYPE, MOBILE]], [
		                
		            // Ulefone
		            /; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i
		            ], [MODEL, [VENDOR, 'Ulefone'], [TYPE, MOBILE]], [

		            // Energizer
		            /; (energy ?\w+)(?: bui|\))/i,
		            /; energizer ([\w ]+)(?: bui|\))/i
		            ], [MODEL, [VENDOR, 'Energizer'], [TYPE, MOBILE]], [

		            // Cat
		            /; cat (b35);/i,
		            /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i
		            ], [MODEL, [VENDOR, 'Cat'], [TYPE, MOBILE]], [

		            // Smartfren
		            /((?:new )?andromax[\w- ]+)(?: bui|\))/i
		            ], [MODEL, [VENDOR, 'Smartfren'], [TYPE, MOBILE]], [

		            // Nothing
		            /droid.+; (a(?:015|06[35]|142p?))/i
		            ], [MODEL, [VENDOR, 'Nothing'], [TYPE, MOBILE]], [

		            // Archos
		            /; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i,
		            /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i
		            ], [MODEL, [VENDOR, 'Archos'], [TYPE, TABLET]], [
		            /archos ([\w ]+)( b|\))/i,
		            /; (ac[3-6]\d\w{2,8})( b|\))/i 
		            ], [MODEL, [VENDOR, 'Archos'], [TYPE, MOBILE]], [

		            // MIXED
		            /(imo) (tab \w+)/i,                                                 // IMO
		            /(infinix) (x1101b?)/i                                              // Infinix XPad
		            ], [VENDOR, MODEL, [TYPE, TABLET]], [

		            /(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i,
		                                                                                // BlackBerry/BenQ/Palm/Sony-Ericsson/Acer/Asus/Dell/Meizu/Motorola/Polytron/Infinix/Tecno/Micromax/Advan
		            /; (blu|hmd|imo|tcl)[_ ]([\w\+ ]+?)(?: bui|\)|; r)/i,               // BLU/HMD/IMO/TCL
		            /(hp) ([\w ]+\w)/i,                                                 // HP iPAQ
		            /(microsoft); (lumia[\w ]+)/i,                                      // Microsoft Lumia
		            /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i,                          // Lenovo
		            /(oppo) ?([\w ]+) bui/i                                             // OPPO
		            ], [VENDOR, MODEL, [TYPE, MOBILE]], [

		            /(kobo)\s(ereader|touch)/i,                                         // Kobo
		            /(hp).+(touchpad(?!.+tablet)|tablet)/i,                             // HP TouchPad
		            /(kindle)\/([\w\.]+)/i                                              // Kindle
		            ], [VENDOR, MODEL, [TYPE, TABLET]], [

		            /(surface duo)/i                                                    // Surface Duo
		            ], [MODEL, [VENDOR, MICROSOFT], [TYPE, TABLET]], [
		            /droid [\d\.]+; (fp\du?)(?: b|\))/i                                 // Fairphone
		            ], [MODEL, [VENDOR, 'Fairphone'], [TYPE, MOBILE]], [
		            /((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i              // Nvidia Tablets
		            ], [MODEL, [VENDOR, NVIDIA], [TYPE, TABLET]], [
		            /(sprint) (\w+)/i                                                   // Sprint Phones
		            ], [VENDOR, MODEL, [TYPE, MOBILE]], [
		            /(kin\.[onetw]{3})/i                                                // Microsoft Kin
		            ], [[MODEL, /\./g, ' '], [VENDOR, MICROSOFT], [TYPE, MOBILE]], [
		            /droid.+; ([c6]+|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i               // Zebra
		            ], [MODEL, [VENDOR, ZEBRA], [TYPE, TABLET]], [
		            /droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i
		            ], [MODEL, [VENDOR, ZEBRA], [TYPE, MOBILE]], [

		            ///////////////////
		            // SMARTTVS
		            ///////////////////

		            /smart-tv.+(samsung)/i                                              // Samsung
		            ], [VENDOR, [TYPE, SMARTTV]], [
		            /hbbtv.+maple;(\d+)/i
		            ], [[MODEL, /^/, 'SmartTV'], [VENDOR, SAMSUNG], [TYPE, SMARTTV]], [
		            /tcast.+(lg)e?. ([-\w]+)/i                                          // LG SmartTV
		            ], [VENDOR, MODEL, [TYPE, SMARTTV]], [
		            /(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i
		            ], [[VENDOR, LG], [TYPE, SMARTTV]], [
		            /(apple) ?tv/i                                                      // Apple TV
		            ], [VENDOR, [MODEL, APPLE+' TV'], [TYPE, SMARTTV]], [
		            /crkey.*devicetype\/chromecast/i                                    // Google Chromecast Third Generation
		            ], [[MODEL, CHROMECAST+' Third Generation'], [VENDOR, GOOGLE], [TYPE, SMARTTV]], [
		            /crkey.*devicetype\/([^/]*)/i                                       // Google Chromecast with specific device type
		            ], [[MODEL, /^/, 'Chromecast '], [VENDOR, GOOGLE], [TYPE, SMARTTV]], [
		            /fuchsia.*crkey/i                                                   // Google Chromecast Nest Hub
		            ], [[MODEL, CHROMECAST+' Nest Hub'], [VENDOR, GOOGLE], [TYPE, SMARTTV]], [
		            /crkey/i                                                            // Google Chromecast, Linux-based or unknown
		            ], [[MODEL, CHROMECAST], [VENDOR, GOOGLE], [TYPE, SMARTTV]], [
		            /(portaltv)/i                                                       // Facebook Portal TV
		            ], [MODEL, [VENDOR, FACEBOOK], [TYPE, SMARTTV]], [
		            /droid.+aft(\w+)( bui|\))/i                                         // Fire TV
		            ], [MODEL, [VENDOR, AMAZON], [TYPE, SMARTTV]], [
		            /(shield \w+ tv)/i                                                  // Nvidia Shield TV
		            ], [MODEL, [VENDOR, NVIDIA], [TYPE, SMARTTV]], [
		            /\(dtv[\);].+(aquos)/i,
		            /(aquos-tv[\w ]+)\)/i                                               // Sharp
		            ], [MODEL, [VENDOR, SHARP], [TYPE, SMARTTV]],[
		            /(bravia[\w ]+)( bui|\))/i                                          // Sony
		            ], [MODEL, [VENDOR, SONY], [TYPE, SMARTTV]], [
		            /(mi(tv|box)-?\w+) bui/i                                            // Xiaomi
		            ], [MODEL, [VENDOR, XIAOMI], [TYPE, SMARTTV]], [
		            /Hbbtv.*(technisat) (.*);/i                                         // TechniSAT
		            ], [VENDOR, MODEL, [TYPE, SMARTTV]], [
		            /\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i,                          // Roku
		            /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i         // HbbTV devices
		            ], [[VENDOR, trim], [MODEL, trim], [TYPE, SMARTTV]], [
		                                                                                // SmartTV from Unidentified Vendors
		            /droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i
		            ], [MODEL, [TYPE, SMARTTV]], [
		            /\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i
		            ], [[TYPE, SMARTTV]], [

		            ///////////////////
		            // CONSOLES
		            ///////////////////

		            /(ouya)/i,                                                          // Ouya
		            /(nintendo) (\w+)/i                                                 // Nintendo
		            ], [VENDOR, MODEL, [TYPE, CONSOLE]], [
		            /droid.+; (shield)( bui|\))/i                                       // Nvidia Portable
		            ], [MODEL, [VENDOR, NVIDIA], [TYPE, CONSOLE]], [
		            /(playstation \w+)/i                                                // Playstation
		            ], [MODEL, [VENDOR, SONY], [TYPE, CONSOLE]], [
		            /\b(xbox(?: one)?(?!; xbox))[\); ]/i                                // Microsoft Xbox
		            ], [MODEL, [VENDOR, MICROSOFT], [TYPE, CONSOLE]], [

		            ///////////////////
		            // WEARABLES
		            ///////////////////

		            /\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i                       // Samsung Galaxy Watch
		            ], [MODEL, [VENDOR, SAMSUNG], [TYPE, WEARABLE]], [
		            /((pebble))app/i,                                                   // Pebble
		            /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i        // Asus ZenWatch / LG Watch / Pixel Watch
		            ], [VENDOR, MODEL, [TYPE, WEARABLE]], [
		            /(ow(?:19|20)?we?[1-3]{1,3})/i                                      // Oppo Watch
		            ], [MODEL, [VENDOR, OPPO], [TYPE, WEARABLE]], [
		            /(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i                              // Apple Watch
		            ], [MODEL, [VENDOR, APPLE], [TYPE, WEARABLE]], [
		            /(opwwe\d{3})/i                                                     // OnePlus Watch
		            ], [MODEL, [VENDOR, ONEPLUS], [TYPE, WEARABLE]], [
		            /(moto 360)/i                                                       // Motorola 360
		            ], [MODEL, [VENDOR, MOTOROLA], [TYPE, WEARABLE]], [
		            /(smartwatch 3)/i                                                   // Sony SmartWatch
		            ], [MODEL, [VENDOR, SONY], [TYPE, WEARABLE]], [
		            /(g watch r)/i                                                      // LG G Watch R
		            ], [MODEL, [VENDOR, LG], [TYPE, WEARABLE]], [
		            /droid.+; (wt63?0{2,3})\)/i
		            ], [MODEL, [VENDOR, ZEBRA], [TYPE, WEARABLE]], [

		            ///////////////////
		            // XR
		            ///////////////////

		            /droid.+; (glass) \d/i                                              // Google Glass
		            ], [MODEL, [VENDOR, GOOGLE], [TYPE, XR]], [
		            /(pico) (4|neo3(?: link|pro)?)/i                                    // Pico
		            ], [VENDOR, MODEL, [TYPE, XR]], [
		            /(quest( \d| pro)?s?).+vr/i                                         // Meta Quest
		            ], [MODEL, [VENDOR, FACEBOOK], [TYPE, XR]], [

		            ///////////////////
		            // EMBEDDED
		            ///////////////////

		            /(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i                              // Tesla
		            ], [VENDOR, [TYPE, EMBEDDED]], [
		            /(aeobc)\b/i                                                        // Echo Dot
		            ], [MODEL, [VENDOR, AMAZON], [TYPE, EMBEDDED]], [
		            /(homepod).+mac os/i                                                // Apple HomePod
		            ], [MODEL, [VENDOR, APPLE], [TYPE, EMBEDDED]], [
		            /windows iot/i
		            ], [[TYPE, EMBEDDED]], [

		            ////////////////////
		            // MIXED (GENERIC)
		            ///////////////////

		            /droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+?(mobile|vr|\d) safari/i
		            ], [MODEL, [TYPE, strMapper, { 'mobile' : 'Mobile', 'xr' : 'VR', '*' : TABLET }]], [
		            /\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i                      // Unidentifiable Tablet
		            ], [[TYPE, TABLET]], [
		            /(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i    // Unidentifiable Mobile
		            ], [[TYPE, MOBILE]], [
		            /droid .+?; ([\w\. -]+)( bui|\))/i                                  // Generic Android Device
		            ], [MODEL, [VENDOR, 'Generic']]
		        ],

		        engine : [[

		            /windows.+ edge\/([\w\.]+)/i                                       // EdgeHTML
		            ], [VERSION, [NAME, EDGE+'HTML']], [

		            /(arkweb)\/([\w\.]+)/i                                              // ArkWeb
		            ], [NAME, VERSION], [

		            /webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i                         // Blink
		            ], [VERSION, [NAME, 'Blink']], [

		            /(presto)\/([\w\.]+)/i,                                             // Presto
		            /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, // WebKit/Trident/NetFront/NetSurf/Amaya/Lynx/w3m/Goanna/Servo
		            /ekioh(flow)\/([\w\.]+)/i,                                          // Flow
		            /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i,                           // KHTML/Tasman/Links
		            /(icab)[\/ ]([23]\.[\d\.]+)/i,                                      // iCab

		            /\b(libweb)/i                                                       // LibWeb
		            ], [NAME, VERSION], [
		            /ladybird\//i
		            ], [[NAME, 'LibWeb']], [

		            /rv\:([\w\.]{1,9})\b.+(gecko)/i                                     // Gecko
		            ], [VERSION, NAME]
		        ],

		        os : [[

		            // Windows
		            /microsoft (windows) (vista|xp)/i                                   // Windows (iTunes)
		            ], [NAME, VERSION], [
		            /(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i         // Windows Phone
		            ], [NAME, [VERSION, strMapper, windowsVersionMap]], [
		            /windows nt 6\.2; (arm)/i,                                          // Windows RT
		            /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i,
		            /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i
		            ], [[VERSION, strMapper, windowsVersionMap], [NAME, WINDOWS]], [

		            // iOS/macOS
		            /[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i,             // iOS
		            /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i,
		            /cfnetwork\/.+darwin/i
		            ], [[VERSION, /_/g, '.'], [NAME, 'iOS']], [
		            /(mac os x) ?([\w\. ]*)/i,
		            /(macintosh|mac_powerpc\b)(?!.+haiku)/i                             // Mac OS
		            ], [[NAME, 'macOS'], [VERSION, /_/g, '.']], [

		            // Google Chromecast
		            /android ([\d\.]+).*crkey/i                                         // Google Chromecast, Android-based
		            ], [VERSION, [NAME, CHROMECAST + ' Android']], [
		            /fuchsia.*crkey\/([\d\.]+)/i                                        // Google Chromecast, Fuchsia-based
		            ], [VERSION, [NAME, CHROMECAST + ' Fuchsia']], [
		            /crkey\/([\d\.]+).*devicetype\/smartspeaker/i                       // Google Chromecast, Linux-based Smart Speaker
		            ], [VERSION, [NAME, CHROMECAST + ' SmartSpeaker']], [
		            /linux.*crkey\/([\d\.]+)/i                                          // Google Chromecast, Legacy Linux-based
		            ], [VERSION, [NAME, CHROMECAST + ' Linux']], [
		            /crkey\/([\d\.]+)/i                                                 // Google Chromecast, unknown
		            ], [VERSION, [NAME, CHROMECAST]], [

		            // Mobile OSes
		            /droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i                    // Android-x86/HarmonyOS
		            ], [VERSION, NAME], [                                               
		            /(ubuntu) ([\w\.]+) like android/i                                  // Ubuntu Touch
		            ], [[NAME, /(.+)/, '$1 Touch'], VERSION], [
		                                                                                // Android/Blackberry/WebOS/QNX/Bada/RIM/KaiOS/Maemo/MeeGo/S40/Sailfish OS/OpenHarmony/Tizen
		            /(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/\.; ]?([\d\.]*)/i
		            ], [NAME, VERSION], [
		            /\(bb(10);/i                                                        // BlackBerry 10
		            ], [VERSION, [NAME, BLACKBERRY]], [
		            /(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i       // Symbian
		            ], [VERSION, [NAME, 'Symbian']], [
		            /mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i // Firefox OS
		            ], [VERSION, [NAME, FIREFOX+' OS']], [
		            /web0s;.+rt(tv)/i,
		            /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i                              // WebOS
		            ], [VERSION, [NAME, 'webOS']], [
		            /watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i                              // watchOS
		            ], [VERSION, [NAME, 'watchOS']], [

		            // Google ChromeOS
		            /(cros) [\w]+(?:\)| ([\w\.]+)\b)/i                                  // Chromium OS
		            ], [[NAME, "Chrome OS"], VERSION],[

		            // Smart TVs
		            /panasonic;(viera)/i,                                               // Panasonic Viera
		            /(netrange)mmh/i,                                                   // Netrange
		            /(nettv)\/(\d+\.[\w\.]+)/i,                                         // NetTV

		            // Console
		            /(nintendo|playstation) (\w+)/i,                                    // Nintendo/Playstation
		            /(xbox); +xbox ([^\);]+)/i,                                         // Microsoft Xbox (360, One, X, S, Series X, Series S)
		            /(pico) .+os([\w\.]+)/i,                                            // Pico

		            // Other
		            /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i,                            // Joli/Palm
		            /(mint)[\/\(\) ]?(\w*)/i,                                           // Mint
		            /(mageia|vectorlinux)[; ]/i,                                        // Mageia/VectorLinux
		            /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i,
		                                                                                // Ubuntu/Debian/SUSE/Gentoo/Arch/Slackware/Fedora/Mandriva/CentOS/PCLinuxOS/RedHat/Zenwalk/Linpus/Raspbian/Plan9/Minix/RISCOS/Contiki/Deepin/Manjaro/elementary/Sabayon/Linspire
		            /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i,                     // Hurd/Linux
		            /(gnu) ?([\w\.]*)/i,                                                // GNU
		            /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, // FreeBSD/NetBSD/OpenBSD/PC-BSD/GhostBSD/DragonFly
		            /(haiku) (\w+)/i                                                    // Haiku
		            ], [NAME, VERSION], [
		            /(sunos) ?([\w\.\d]*)/i                                             // Solaris
		            ], [[NAME, 'Solaris'], VERSION], [
		            /((?:open)?solaris)[-\/ ]?([\w\.]*)/i,                              // Solaris
		            /(aix) ((\d)(?=\.|\)| )[\w\.])*/i,                                  // AIX
		            /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, // BeOS/OS2/AmigaOS/MorphOS/OpenVMS/Fuchsia/HP-UX/SerenityOS
		            /(unix) ?([\w\.]*)/i                                                // UNIX
		            ], [NAME, VERSION]
		        ]
		    };

		    /////////////////
		    // Factories
		    ////////////////

		    var defaultProps = (function () {
		            var props = { init : {}, isIgnore : {}, isIgnoreRgx : {}, toString : {}};
		            setProps.call(props.init, [
		                [UA_BROWSER, [NAME, VERSION, MAJOR, TYPE]],
		                [UA_CPU, [ARCHITECTURE]],
		                [UA_DEVICE, [TYPE, MODEL, VENDOR]],
		                [UA_ENGINE, [NAME, VERSION]],
		                [UA_OS, [NAME, VERSION]]
		            ]);
		            setProps.call(props.isIgnore, [
		                [UA_BROWSER, [VERSION, MAJOR]],
		                [UA_ENGINE, [VERSION]],
		                [UA_OS, [VERSION]]
		            ]);
		            setProps.call(props.isIgnoreRgx, [
		                [UA_BROWSER, / ?browser$/i],
		                [UA_OS, / ?os$/i]
		            ]);
		            setProps.call(props.toString, [
		                [UA_BROWSER, [NAME, VERSION]],
		                [UA_CPU, [ARCHITECTURE]],
		                [UA_DEVICE, [VENDOR, MODEL]],
		                [UA_ENGINE, [NAME, VERSION]],
		                [UA_OS, [NAME, VERSION]]
		            ]);
		            return props;
		    })();

		    var createIData = function (item, itemType) {

		        var init_props = defaultProps.init[itemType],
		            is_ignoreProps = defaultProps.isIgnore[itemType] || 0,
		            is_ignoreRgx = defaultProps.isIgnoreRgx[itemType] || 0,
		            toString_props = defaultProps.toString[itemType] || 0;

		        function IData () {
		            setProps.call(this, init_props);
		        }

		        IData.prototype.getItem = function () {
		            return item;
		        };

		        IData.prototype.withClientHints = function () {

		            // nodejs / non-client-hints browsers
		            if (!NAVIGATOR_UADATA) {
		                return item
		                        .parseCH()
		                        .get();
		            }

		            // browsers based on chromium 85+
		            return NAVIGATOR_UADATA
		                    .getHighEntropyValues(CH_ALL_VALUES)
		                    .then(function (res) {
		                        return item
		                                .setCH(new UACHData(res, false))
		                                .parseCH()
		                                .get();
		            });
		        };

		        IData.prototype.withFeatureCheck = function () {
		            return item.detectFeature().get();
		        };

		        if (itemType != UA_RESULT) {
		            IData.prototype.is = function (strToCheck) {
		                var is = false;
		                for (var i in this) {
		                    if (this.hasOwnProperty(i) && !has(is_ignoreProps, i) && lowerize(is_ignoreRgx ? strip(is_ignoreRgx, this[i]) : this[i]) == lowerize(is_ignoreRgx ? strip(is_ignoreRgx, strToCheck) : strToCheck)) {
		                        is = true;
		                        if (strToCheck != UNDEF_TYPE) break;
		                    } else if (strToCheck == UNDEF_TYPE && is) {
		                        is = !is;
		                        break;
		                    }
		                }
		                return is;
		            };
		            IData.prototype.toString = function () {
		                var str = EMPTY;
		                for (var i in toString_props) {
		                    if (typeof(this[toString_props[i]]) !== UNDEF_TYPE) {
		                        str += (str ? ' ' : EMPTY) + this[toString_props[i]];
		                    }
		                }
		                return str || UNDEF_TYPE;
		            };
		        }

		        if (!NAVIGATOR_UADATA) {
		            IData.prototype.then = function (cb) { 
		                var that = this;
		                var IDataResolve = function () {
		                    for (var prop in that) {
		                        if (that.hasOwnProperty(prop)) {
		                            this[prop] = that[prop];
		                        }
		                    }
		                };
		                IDataResolve.prototype = {
		                    is : IData.prototype.is,
		                    toString : IData.prototype.toString
		                };
		                var resolveData = new IDataResolve();
		                cb(resolveData);
		                return resolveData;
		            };
		        }

		        return new IData();
		    };

		    /////////////////
		    // Constructor
		    ////////////////

		    function UACHData (uach, isHttpUACH) {
		        uach = uach || {};
		        setProps.call(this, CH_ALL_VALUES);
		        if (isHttpUACH) {
		            setProps.call(this, [
		                [BRANDS, itemListToArray(uach[CH_HEADER])],
		                [FULLVERLIST, itemListToArray(uach[CH_HEADER_FULL_VER_LIST])],
		                [MOBILE, /\?1/.test(uach[CH_HEADER_MOBILE])],
		                [MODEL, stripQuotes(uach[CH_HEADER_MODEL])],
		                [PLATFORM, stripQuotes(uach[CH_HEADER_PLATFORM])],
		                [PLATFORMVER, stripQuotes(uach[CH_HEADER_PLATFORM_VER])],
		                [ARCHITECTURE, stripQuotes(uach[CH_HEADER_ARCH])],
		                [FORMFACTORS, itemListToArray(uach[CH_HEADER_FORM_FACTORS])],
		                [BITNESS, stripQuotes(uach[CH_HEADER_BITNESS])]
		            ]);
		        } else {
		            for (var prop in uach) {
		                if(this.hasOwnProperty(prop) && typeof uach[prop] !== UNDEF_TYPE) this[prop] = uach[prop];
		            }
		        }
		    }

		    function UAItem (itemType, ua, rgxMap, uaCH) {

		        this.get = function (prop) {
		            if (!prop) return this.data;
		            return this.data.hasOwnProperty(prop) ? this.data[prop] : undefined$1;
		        };

		        this.set = function (prop, val) {
		            this.data[prop] = val;
		            return this;
		        };

		        this.setCH = function (ch) {
		            this.uaCH = ch;
		            return this;
		        };

		        this.detectFeature = function () {
		            if (NAVIGATOR && NAVIGATOR.userAgent == this.ua) {
		                switch (this.itemType) {
		                    case UA_BROWSER:
		                        // Brave-specific detection
		                        if (NAVIGATOR.brave && typeof NAVIGATOR.brave.isBrave == FUNC_TYPE) {
		                            this.set(NAME, 'Brave');
		                        }
		                        break;
		                    case UA_DEVICE:
		                        // Chrome-specific detection: check for 'mobile' value of navigator.userAgentData
		                        if (!this.get(TYPE) && NAVIGATOR_UADATA && NAVIGATOR_UADATA[MOBILE]) {
		                            this.set(TYPE, MOBILE);
		                        }
		                        // iPadOS-specific detection: identified as Mac, but has some iOS-only properties
		                        if (this.get(MODEL) == 'Macintosh' && NAVIGATOR && typeof NAVIGATOR.standalone !== UNDEF_TYPE && NAVIGATOR.maxTouchPoints && NAVIGATOR.maxTouchPoints > 2) {
		                            this.set(MODEL, 'iPad')
		                                .set(TYPE, TABLET);
		                        }
		                        break;
		                    case UA_OS:
		                        // Chrome-specific detection: check for 'platform' value of navigator.userAgentData
		                        if (!this.get(NAME) && NAVIGATOR_UADATA && NAVIGATOR_UADATA[PLATFORM]) {
		                            this.set(NAME, NAVIGATOR_UADATA[PLATFORM]);
		                        }
		                        break;
		                    case UA_RESULT:
		                        var data = this.data;
		                        var detect = function (itemType) {
		                            return data[itemType]
		                                    .getItem()
		                                    .detectFeature()
		                                    .get();
		                        };
		                        this.set(UA_BROWSER, detect(UA_BROWSER))
		                            .set(UA_CPU, detect(UA_CPU))
		                            .set(UA_DEVICE, detect(UA_DEVICE))
		                            .set(UA_ENGINE, detect(UA_ENGINE))
		                            .set(UA_OS, detect(UA_OS));
		                }
		            }
		            return this;
		        };

		        this.parseUA = function () {
		            if (this.itemType != UA_RESULT) {
		                rgxMapper.call(this.data, this.ua, this.rgxMap);
		            }
		            if (this.itemType == UA_BROWSER) {
		                this.set(MAJOR, majorize(this.get(VERSION)));
		            }
		            return this;
		        };

		        this.parseCH = function () {
		            var uaCH = this.uaCH,
		                rgxMap = this.rgxMap;
		    
		            switch (this.itemType) {
		                case UA_BROWSER:
		                case UA_ENGINE:
		                    var brands = uaCH[FULLVERLIST] || uaCH[BRANDS], prevName;
		                    if (brands) {
		                        for (var i in brands) {
		                            var brandName = brands[i].brand || brands[i],
		                                brandVersion = brands[i].version;
		                            if (this.itemType == UA_BROWSER && !/not.a.brand/i.test(brandName) && (!prevName || (/chrom/i.test(prevName) && brandName != CHROMIUM))) {
		                                brandName = strMapper(brandName, {
		                                    'Chrome' : 'Google Chrome',
		                                    'Edge' : 'Microsoft Edge',
		                                    'Chrome WebView' : 'Android WebView',
		                                    'Chrome Headless' : 'HeadlessChrome',
		                                    'Huawei Browser' : 'HuaweiBrowser',
		                                    'MIUI Browser' : 'Miui Browser',
		                                    'Opera Mobi' : 'OperaMobile',
		                                    'Yandex' : 'YaBrowser'
		                                });
		                                this.set(NAME, brandName)
		                                    .set(VERSION, brandVersion)
		                                    .set(MAJOR, majorize(brandVersion));
		                                prevName = brandName;
		                            }
		                            if (this.itemType == UA_ENGINE && brandName == CHROMIUM) {
		                                this.set(VERSION, brandVersion);
		                            }
		                        }
		                    }
		                    break;
		                case UA_CPU:
		                    var archName = uaCH[ARCHITECTURE];
		                    if (archName) {
		                        if (archName && uaCH[BITNESS] == '64') archName += '64';
		                        rgxMapper.call(this.data, archName + ';', rgxMap);
		                    }
		                    break;
		                case UA_DEVICE:
		                    if (uaCH[MOBILE]) {
		                        this.set(TYPE, MOBILE);
		                    }
		                    if (uaCH[MODEL]) {
		                        this.set(MODEL, uaCH[MODEL]);
		                        if (!this.get(TYPE) || !this.get(VENDOR)) {
		                            var reParse = {};
		                            rgxMapper.call(reParse, 'droid 9; ' + uaCH[MODEL] + ')', rgxMap);
		                            if (!this.get(TYPE) && !!reParse.type) {
		                                this.set(TYPE, reParse.type);
		                            }
		                            if (!this.get(VENDOR) && !!reParse.vendor) {
		                                this.set(VENDOR, reParse.vendor);
		                            }
		                        }
		                    }
		                    if (uaCH[FORMFACTORS]) {
		                        var ff;
		                        if (typeof uaCH[FORMFACTORS] !== 'string') {
		                            var idx = 0;
		                            while (!ff && idx < uaCH[FORMFACTORS].length) {
		                                ff = strMapper(uaCH[FORMFACTORS][idx++], formFactorsMap);
		                            }
		                        } else {
		                            ff = strMapper(uaCH[FORMFACTORS], formFactorsMap);
		                        }
		                        this.set(TYPE, ff);
		                    }
		                    break;
		                case UA_OS:
		                    var osName = uaCH[PLATFORM];
		                    if(osName) {
		                        var osVersion = uaCH[PLATFORMVER];
		                        if (osName == WINDOWS) osVersion = (parseInt(majorize(osVersion), 10) >= 13 ? '11' : '10');
		                        this.set(NAME, osName)
		                            .set(VERSION, osVersion);
		                    }
		                    // Xbox-Specific Detection
		                    if (this.get(NAME) == WINDOWS && uaCH[MODEL] == 'Xbox') {
		                        this.set(NAME, 'Xbox')
		                            .set(VERSION, undefined$1);
		                    }           
		                    break;
		                case UA_RESULT:
		                    var data = this.data;
		                    var parse = function (itemType) {
		                        return data[itemType]
		                                .getItem()
		                                .setCH(uaCH)
		                                .parseCH()
		                                .get();
		                    };
		                    this.set(UA_BROWSER, parse(UA_BROWSER))
		                        .set(UA_CPU, parse(UA_CPU))
		                        .set(UA_DEVICE, parse(UA_DEVICE))
		                        .set(UA_ENGINE, parse(UA_ENGINE))
		                        .set(UA_OS, parse(UA_OS));
		            }
		            return this;
		        };

		        setProps.call(this, [
		            ['itemType', itemType],
		            ['ua', ua],
		            ['uaCH', uaCH],
		            ['rgxMap', rgxMap],
		            ['data', createIData(this, itemType)]
		        ]);

		        return this;
		    }

		    function UAParser (ua, extensions, headers) {

		        if (typeof ua === OBJ_TYPE) {
		            if (isExtensions(ua, true)) {
		                if (typeof extensions === OBJ_TYPE) {
		                    headers = extensions;               // case UAParser(extensions, headers)           
		                }
		                extensions = ua;                        // case UAParser(extensions)
		            } else {
		                headers = ua;                           // case UAParser(headers)
		                extensions = undefined$1;
		            }
		            ua = undefined$1;
		        } else if (typeof ua === STR_TYPE && !isExtensions(extensions, true)) {
		            headers = extensions;                       // case UAParser(ua, headers)
		            extensions = undefined$1;
		        }

		        // Convert Headers object into a plain object
		        if (headers && typeof headers.append === FUNC_TYPE) {
		            var kv = {};
		            headers.forEach(function (v, k) { kv[k] = v; });
		            headers = kv;
		        }
		        
		        if (!(this instanceof UAParser)) {
		            return new UAParser(ua, extensions, headers).getResult();
		        }

		        var userAgent = typeof ua === STR_TYPE ? ua :                                       // Passed user-agent string
		                                (headers && headers[USER_AGENT] ? headers[USER_AGENT] :     // User-Agent from passed headers
		                                ((NAVIGATOR && NAVIGATOR.userAgent) ? NAVIGATOR.userAgent : // navigator.userAgent
		                                    EMPTY)),                                                // empty string

		            httpUACH = new UACHData(headers, true),
		            regexMap = extensions ? 
		                        extend(defaultRegexes, extensions) : 
		                        defaultRegexes,

		            createItemFunc = function (itemType) {
		                if (itemType == UA_RESULT) {
		                    return function () {
		                        return new UAItem(itemType, userAgent, regexMap, httpUACH)
		                                    .set('ua', userAgent)
		                                    .set(UA_BROWSER, this.getBrowser())
		                                    .set(UA_CPU, this.getCPU())
		                                    .set(UA_DEVICE, this.getDevice())
		                                    .set(UA_ENGINE, this.getEngine())
		                                    .set(UA_OS, this.getOS())
		                                    .get();
		                    };
		                } else {
		                    return function () {
		                        return new UAItem(itemType, userAgent, regexMap[itemType], httpUACH)
		                                    .parseUA()
		                                    .get();
		                    };
		                }
		            };
		            
		        // public methods
		        setProps.call(this, [
		            ['getBrowser', createItemFunc(UA_BROWSER)],
		            ['getCPU', createItemFunc(UA_CPU)],
		            ['getDevice', createItemFunc(UA_DEVICE)],
		            ['getEngine', createItemFunc(UA_ENGINE)],
		            ['getOS', createItemFunc(UA_OS)],
		            ['getResult', createItemFunc(UA_RESULT)],
		            ['getUA', function () { return userAgent; }],
		            ['setUA', function (ua) {
		                if (isString(ua))
		                    userAgent = ua.length > UA_MAX_LENGTH ? trim(ua, UA_MAX_LENGTH) : ua;
		                return this;
		            }]
		        ])
		        .setUA(userAgent);

		        return this;
		    }

		    UAParser.VERSION = LIBVERSION;
		    UAParser.BROWSER =  enumerize([NAME, VERSION, MAJOR, TYPE]);
		    UAParser.CPU = enumerize([ARCHITECTURE]);
		    UAParser.DEVICE = enumerize([MODEL, VENDOR, TYPE, CONSOLE, MOBILE, SMARTTV, TABLET, WEARABLE, EMBEDDED]);
		    UAParser.ENGINE = UAParser.OS = enumerize([NAME, VERSION]);

		    ///////////
		    // Export
		    //////////

		    // check js environment
		    {
		        // nodejs env
		        if (module.exports) {
		            exports = module.exports = UAParser;
		        }
		        exports.UAParser = UAParser;
		    }

		    // jQuery/Zepto specific (optional)
		    // Note:
		    //   In AMD env the global scope should be kept clean, but jQuery is an exception.
		    //   jQuery always exports to global scope, unless jQuery.noConflict(true) is used,
		    //   and we should catch that.
		    var $ = isWindow && (window.jQuery || window.Zepto);
		    if ($ && !$.ua) {
		        var parser = new UAParser();
		        $.ua = parser.getResult();
		        $.ua.get = function () {
		            return parser.getUA();
		        };
		        $.ua.set = function (ua) {
		            parser.setUA(ua);
		            var result = parser.getResult();
		            for (var prop in result) {
		                $.ua[prop] = result[prop];
		            }
		        };
		    }

		})(typeof window === 'object' ? window : uaParser); 
	} (uaParser$1, uaParser$1.exports));
	return uaParser$1.exports;
}

var uaParserExports = requireUaParser();

const irUserFormPanelCss = () => `.sc-ir-user-form-panel-h{--font-family-sans-serif:'Open Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif !important;--font-family-monospace:'Quicksand', Georgia, 'Times New Roman', Times, serif !important}.logins-history-section.sc-ir-user-form-panel{margin-top:1.5rem}.sc-ir-user-form-panel-h h4.sc-ir-user-form-panel{font-family:inherit !important}.logins-history-list.sc-ir-user-form-panel{border-radius:8px;list-style-type:none;padding:0;margin:0;margin-top:1rem}.login-entry.sc-ir-user-form-panel{padding:0.25rem 0rem;border-bottom:1px solid #e4e5ec}.login-entry.sc-ir-user-form-panel:last-child{border:none}.login-meta.sc-ir-user-form-panel{display:flex;gap:0.5rem}.login-datetime.sc-ir-user-form-panel,.login-location.sc-ir-user-form-panel{margin:0;font-size:0.75rem;color:#374151;font-weight:500}.login-user-agent.sc-ir-user-form-panel{font-size:0.75rem;color:#6b7280;margin:0;word-break:break-word}.login-user-agent.sc-ir-user-form-panel{font-size:0.75rem;color:#4b5563;margin-top:0.5rem;line-height:1.4}.login-user-agent.sc-ir-user-form-panel p.sc-ir-user-form-panel{margin:0}.ua-browser.sc-ir-user-form-panel{font-weight:600;color:#1f2937}.ua-os.sc-ir-user-form-panel{color:#374151}.ua-device.sc-ir-user-form-panel{font-style:italic;color:#6b7280}.login-location.sc-ir-user-form-panel{font-size:0.75rem;color:#4b5563;display:flex;flex-wrap:wrap;gap:0.25rem;align-items:center}.login-location.sc-ir-user-form-panel span.sc-ir-user-form-panel{display:flex;align-items:center;gap:0.25rem}.login-location.sc-ir-user-form-panel i.sc-ir-user-form-panel{font-size:0.75rem;color:#9ca3af}.ir-pe-0.sc-ir-user-form-panel{padding-inline-end:0}`;

const sheetCss = () => `.sc-ir-user-form-panel-h{height:100%}.sheet-container.sc-ir-user-form-panel{display:flex !important;flex-direction:column !important;background:white;height:100vh;gap:1rem;z-index:1000}.sheet-container.sc-ir-user-form-panel{height:-webkit-fill-available;height:100vh;height:100dvh}.sheet-footer.sc-ir-user-form-panel{position:sticky;bottom:0;z-index:20;background:white;border-top:1px solid #e4e5ec;display:flex;flex-direction:column;padding:1rem;gap:0.5rem}.sheet-header.sc-ir-user-form-panel{position:sticky;top:0;z-index:10;background:white}.sheet-body.sc-ir-user-form-panel{flex:1 1 0%}@media (min-width: 768px){.sheet-footer.sc-ir-user-form-panel{flex-direction:row;align-items:center}}`;

const IrUserFormPanel = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.resetData = index.createEvent(this, "resetData", 7);
        this.closeSideBar = index.createEvent(this, "closeSideBar", 7);
    }
    formId;
    user;
    userTypes = (Map);
    isEdit = false;
    language = 'en';
    property_id;
    haveAdminPrivileges;
    superAdminId = '5';
    userTypeCode;
    allowedUsersTypes = [];
    baseUserTypeCode;
    showFullHistory = false;
    userInfo = {
        type: '',
        id: -1,
        is_active: true,
        sign_ins: null,
        created_on: null,
        mobile: '',
        name: '',
        note: '',
        password: '',
        email: '',
        property_id: null,
        username: null,
        phone_prefix: null,
    };
    showPasswordValidation = false;
    isUsernameTaken;
    isOpen;
    resetData;
    closeSideBar;
    userService = new user_service.UserService();
    disableFields = false;
    isPropertyAdmin = false;
    ApiClient = new ApiClient.ApiClient();
    mobileMask = {};
    // Messages are functions so they resolve when validation runs, in the current language — not once at construction.
    userSchema = index$2.libExports.z.object({
        mobile: index$2.libExports.z.string().optional(),
        email: index$2.libExports.z
            .string({ errorMap: () => ({ message: t.t('Lcz_InvalidEmail', { fallback: 'Invalid email' }) }) })
            .email()
            .refine(async (email) => {
            if (this.user && this.user.email === email) {
                return true; // unchanged email
            }
            const exists = await new user_service.UserService().checkUserExistence({
                Email: email,
                UserName: '',
            });
            return !exists;
        }, () => ({ message: t.t('Lcz_EmailAlreadyExists', { fallback: 'Email already exists.' }) })),
        password: index$2.libExports.z
            .string()
            .nullable()
            // .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()\-_=+]).{8,16}$/)
            .refine(password => {
            if (this.user && !this.userInfo?.password) {
                return true;
            }
            return constants.CONSTANTS.PASSWORD.test(password);
        }, () => ({ message: t.t('Lcz_PasswordMinLength', { fallback: 'Password must be at least 8 characters long.' }) })),
        type: index$2.libExports.z.union([index$2.libExports.z.literal(1), index$2.libExports.z.literal(Number(this.superAdminId?.toString() ?? '5')), index$2.libExports.z.coerce.string().nonempty().min(2)]),
        username: index$2.libExports.z
            .string()
            .min(3)
            .refine(async (name) => {
            if (this.user && this.user.username) {
                return true;
            }
            if (name.length >= 3) {
                const exists = await new user_service.UserService().checkUserExistence({
                    UserName: name,
                });
                return !exists;
            }
            return true;
        }, () => ({ message: t.t('Lcz_UsernameAlreadyExists', { fallback: 'Username already exists.' }) })),
    });
    //make user active by default
    async componentWillLoad() {
        if (!this.user) {
            this.userInfo['property_id'] = this.property_id;
            // this.showPasswordValidation = true;
        }
        if (this.user) {
            this.userInfo = { ...this.user, password: '' };
            // this.disableFields = true;
        }
        this.isPropertyAdmin = this.userTypeCode.toString() === '17';
        if (this.isPropertyAdmin) {
            this.updateUserField('type', '17');
        }
        this.mobileMask = {
            mask: `{${calendarData.calendar_data.country.phone_prefix}} 000000000000`,
            lazy: false,
            autofix: true,
            placeholderChar: '\u200B',
        };
    }
    updateUserField(key, value) {
        this.userInfo = { ...this.userInfo, [key]: value };
    }
    async createOrUpdateUser() {
        try {
            const resolvedPassword = this.user && this.userInfo.password === '' ? this.user.password : this.userInfo.password;
            const normalizedMobile = this.userInfo.mobile?.split(' ')?.join('')?.replace(calendarData.calendar_data.country.phone_prefix, '') ?? '';
            const userPayload = {
                ...this.userInfo,
                base_user_type_code: this.baseUserTypeCode,
                property_id: this.property_id,
                password: resolvedPassword,
                type: Number(this.userInfo.type),
                mobile: normalizedMobile,
            };
            console.log('toValidateUserInfo', userPayload);
            await this.userSchema.parseAsync(userPayload);
            await this.userService.handleExposedUser(userPayload);
            this.resetData.emit(null);
            this.closeSideBar.emit(null);
        }
        catch (error) {
            console.error(error);
        }
    }
    render() {
        return (index.h("form", { key: '45764a4fabd351fb76d5f92c5bb08b35aac3cf13', id: this.formId,
            // class="sheet-container"
            onSubmit: async (e) => {
                e.preventDefault();
                await this.createOrUpdateUser();
            } }, index.h("div", { key: '0bf61275920da9d84b37c33982c5ab1868f7d84c', class: "d-flex flex-column", style: { gap: '1rem' } }, index.h("ir-validator", { key: '792962c3540068ecff33ea01c5cd53b46590d619', asyncValidation: true, showErrorMessage: true, value: this.userInfo.email, schema: this.userSchema.shape.email }, index.h("ir-input", { key: 'eed84b28715822574900c6b3ea02fe37d29a2ee1', maxlength: 40, "onText-change": e => this.updateUserField('email', e.detail), value: this.userInfo.email, label: t.t('Lcz_Email', { fallback: 'Email' }), "data-testid": "email", id: "user-email" })), index.h("ir-validator", { key: 'ee730595e456624f64e40f92e0af4c399c82f475', showErrorMessage: true, value: this.userInfo.mobile, schema: this.userSchema.shape.mobile }, index.h("ir-input", { key: 'fb194d2c066a6093eeea268633277b3c4c4fed0c', "onText-change": e => this.updateUserField('mobile', e.detail), value: this.userInfo.mobile, label: t.t('Lcz_Mobile', { fallback: 'Mobile' }), "data-testid": "mobile", mask: this.mobileMask })), (this.user && this.user?.type?.toString() === this.superAdminId) || this.isPropertyAdmin ? null : (index.h("ir-validator", { value: this.userInfo.type?.toString(), schema: this.userSchema.shape.type }, index.h("wa-select", { "data-testId": "user_type",
            // error={this.errors?.type && !this.userInfo.type}
            disabled: this.disableFields, label: t.t('Lcz_Role', { fallback: 'Role' }), value: this.userInfo.type?.toString(), size: "s", defaultValue: this.userInfo.type?.toString(), placeholder: t.t('Lcz_Select', { fallback: 'Select' }), onchange: e => this.updateUserField('type', e.target.value) }, this.allowedUsersTypes.map(t => (index.h("wa-option", { value: t.code }, t.value)))))), this.user?.type?.toString() !== '5' && (index.h(index.Fragment, { key: 'e13838bec28d7a23320e0110d4f69c4b33943da8' }, index.h("input", { key: 'e308920faf51c6eaaaa7e5c05dac8ed7cce1a21a', type: "text", name: "dummy", style: { display: 'none' } }), index.h("ir-validator", { key: '6eaeed85dbc9d1bd9c178c4b7c97eff92d27b319', asyncValidation: true, schema: this.userSchema.shape.username, value: this.userInfo.username }, index.h("ir-input", { key: '50d0c1ca3847cf6ee6ec69d763f0cd03923b93f3', "onText-change": e => this.updateUserField('username', e.detail), autocomplete: "off", maxlength: 40, value: this.userInfo.username, disabled: this.disableFields, label: t.t('Lcz_Username', { fallback: 'Username' }) })))), !this.user ? (index.h(index.Fragment, null, index.h("input", { type: "text", name: "dummy", style: { display: 'none' } }), index.h("ir-validator", { value: this.userInfo.password, schema: this.userSchema.shape.password }, index.h("ir-input", { "data-testId": "password", label: t.t('Lcz_Password', { fallback: 'Password' }), value: this.userInfo.password, autocomplete: "off", passwordToggle: true, type: "password", id: "password", maxlength: 16, onInputFocus: () => (this.showPasswordValidation = true), "onInput-blur": () => {
                // if (this.user) this.showPasswordValidation = false;
            }, "onText-change": e => this.updateUserField('password', e.detail) })), this.showPasswordValidation && index.h("ir-password-validator", { class: "mb-1", password: this.userInfo.password }))) : (
        // this.haveAdminPrivileges &&
        // this.user.type.toString() !== this.superAdminId &&
        // (this.user?.type.toString() === '17' && this.userTypeCode?.toString() === '17' ? null : (
        index.h("div", { class: "d-flex mt-2 align-items-center justify-content-between" }, index.h("h4", { class: "m-0 p-0 logins-history-title" }, t.t('Lcz_Password', { fallback: 'Password' })), index.h("ir-button", { size: "sm", btn_styles: 'ir-pe-0', onClickHandler: () => (this.isOpen = true), text: t.t('Lcz_ChangePassword', { fallback: 'Change Password' }), btn_color: "link" }))
        // ))
        )), this.user?.sign_ins?.length > 0 && (index.h("section", { key: 'dc35bf446858096f5c655eae9b30fbcea0ee4880', class: "logins-history-section mt-2" }, index.h("div", { key: '14d1d819daab45ce67e789afffc5c27f9ae8f2e6', class: "d-flex align-items-center logins-history-title-container justify-content-between" }, index.h("h4", { key: '6ccca9c5417245cdcf90891751c69d2a84c63eaa', class: "logins-history-title m-0 p-0" }, t.t('Lcz_RecentSignins', { fallback: 'Recent sign-ins' })), this.user.sign_ins.length > 5 && (index.h("ir-button", { key: '985311cb9f03d163124911130d8711801e4c5cd9', btn_styles: 'ir-pe-0', text: !this.showFullHistory ? t.t('Lcz_ViewAll', { fallback: 'View all' }) : t.t('Lcz_ViewLess', { fallback: 'View less' }), btn_color: "link", size: "sm", onClickHandler: () => (this.showFullHistory = !this.showFullHistory) }))), index.h("ul", { key: 'dbc7e5db53f739742bd89aee97fe3e20c71517b6', class: "logins-history-list" }, this.user.sign_ins.slice(0, this.showFullHistory ? this.user.sign_ins.length : 5).map((s, i) => {
            const ua = uaParserExports.UAParser(s.user_agent);
            return (index.h("li", { class: "login-entry", key: s.date + '_' + i }, index.h("div", { class: "login-meta" }, index.h("p", { class: "login-datetime" }, irDate.formatDate(s.date, 'DD-MMM-YYYY'), " ", functions._formatTime(s.hour?.toString(), s.minute?.toString()), " |"), index.h("p", { class: "login-location" }, index.h("span", { class: "login-ip" }, t.t('Lcz_IP', { fallback: 'IP' }), ": ", s.ip), ' ', "\u00A0|\u00A0", index.h("span", { class: "login-country" }, t.t('Lcz_Location', { fallback: 'Location' }), ": ", s.country), ' ', "\u00A0|\u00A0", index.h("span", { class: "login-os" }, t.t('Lcz_OS', { fallback: 'OS' }), ": ", ua.os.name ?? t.t('Lcz_NotAvailable', { fallback: 'N/A' }), " ", ua.os.version)))));
        })))), index.h("ir-sidebar", { key: '70aa86c460ab82afc555d3fb51172e9827c94092', open: this.isOpen, showCloseButton: false, style: {
                '--sidebar-block-padding': '0',
            }, onIrSidebarToggle: e => {
                e.stopImmediatePropagation();
                e.stopPropagation();
                this.isOpen = false;
            } }, this.isOpen && (index.h("ir-reset-password", { key: '422f52c9ae852cb84b86e3df5b042ad5b9a8a116', ticket: this.ApiClient.getToken(), skip2Fa: true, username: this.user.username, onCloseSideBar: e => {
                e.stopImmediatePropagation();
                e.stopPropagation();
                this.isOpen = false;
            }, slot: "sidebar-body" })))));
    }
};
IrUserFormPanel.style = irUserFormPanelCss() + sheetCss();

exports.ir_reset_password = IrResetPassword;
exports.ir_user_form_panel = IrUserFormPanel;
