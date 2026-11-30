import { Host, h } from "@stencil/core";
import { SignUpValidtor } from "../../../../../validators/auth.validator";
import { ZodError } from "zod";
import IntegrationIcons from "../../../../../assets/integration_icons";
import localizedWords from "../../../../../stores/localization.store";
export class IrSignup {
    constructor() {
        this.signUpParams = {};
        this.formState = { errors: null, status: 'empty' };
    }
    modifySignUpParams(params) {
        if (!this.signUpParams) {
            this.signUpParams = {};
        }
        this.signUpParams = Object.assign(Object.assign({}, this.signUpParams), params);
    }
    handleSignUp(e) {
        e.preventDefault();
        try {
            this.formState.errors = null;
            const params = SignUpValidtor.parse(this.signUpParams);
            this.signUp.emit({ trigger: 'be', params });
        }
        catch (error) {
            if (error instanceof ZodError) {
                let newErrors = {
                    email: undefined,
                    password: undefined,
                    first_name: undefined,
                    last_name: undefined,
                };
                error.issues.map(e => {
                    newErrors[e.path[0]] = e.message;
                });
                this.formState = {
                    status: 'invalid',
                    errors: Object.assign({}, newErrors),
                };
            }
        }
    }
    render() {
        var _a, _b, _c, _d, _e, _f, _g, _h;
        return (h(Host, { key: '98bcfe533e4c6eb891d3bb329ebf6e51fdea4536' }, h("h1", { key: 'ef3e4121b408d8fdfe796573ab1658f0c2b18e63', class: "title mb-6" }, "Create an account"), h("form", { key: 'e6032cfaebae36e6a4b967e79315bdc77c152dc7', onSubmit: this.handleSignUp.bind(this), class: "mb-6 space-y-3" }, h("fieldset", { key: 'afdf843958cf32cddc4210a10ab1712774898e74' }, h("ir-input", { key: 'f83059fe021ecf70fda87988bc84c61edd64d15c', error: !!((_b = (_a = this.formState) === null || _a === void 0 ? void 0 : _a.errors) === null || _b === void 0 ? void 0 : _b.first_name), inputId: "first_name", label: localizedWords.entries.Lcz_EnterYourFirstName })), h("fieldset", { key: 'dfc411aacf078c3281fe0c48ae76217f478c3b05' }, h("ir-input", { key: '112547d25d34671f83ec08111f5671424fd1bab7', error: !!((_d = (_c = this.formState) === null || _c === void 0 ? void 0 : _c.errors) === null || _d === void 0 ? void 0 : _d.last_name), inputId: "last_name", label: localizedWords.entries.Lcz_EnterYourLastName })), h("fieldset", { key: '6b96527156d2d6843a1fa9d0fb82d2e0a1d60865' }, h("ir-input", { key: 'e9b2c7ce58adffbf1b29028050b210d3d019ef24', error: !!((_f = (_e = this.formState) === null || _e === void 0 ? void 0 : _e.errors) === null || _f === void 0 ? void 0 : _f.email), inputId: "email", label: "Enter your email" })), h("fieldset", { key: 'b72e9ab236d15086891836c4664a84cbac67076c' }, h("ir-input", { key: '6206c7663342636463948baa6360f12426eb6527', error: !!((_h = (_g = this.formState) === null || _g === void 0 ? void 0 : _g.errors) === null || _h === void 0 ? void 0 : _h.password), inputId: "password", type: "password", label: localizedWords.entries.Lcz_EnterYourPassword })), h("ir-button", { key: '0bbafa6279aa5a065a465ec6475f834bcff264f8', type: "submit", class: "mt-4 w-full", label: "Sign up", size: "md" })), h("div", { key: 'd7f61cc8ebf69a14d2b16fd5a51f4cdc581f3d52', class: "mb-4 flex items-center justify-center gap-4" }, h("div", { key: 'adbfeef7f46fbe5fa3b720ca03f4ebb34231f8d9', class: "h-[1px] w-[45%] bg-[var(--gray-200)]" }), h("span", { key: '4453a4f44b5730f1057b40c450e06f81752e7693', class: "text-[var(--gray-500)]" }, "OR"), h("div", { key: 'db8e0b234f64c9a2c6482d2b2ec430009efe82d9', class: "h-[1px] w-[45%] bg-[var(--gray-200)]" })), h("ir-button", { key: '669d95e3b4aaa97c9089f79c69ee79931885ab58', class: "mb-2.5 w-full", onButtonClick: () => this.signUp.emit({ trigger: 'google' }), variants: "outline", label: "Continue with Google", haveLeftIcon: true }, h("span", { key: '2bc763d50b7da1dba3e90037195b851a0b435154', slot: "left-icon" }, IntegrationIcons.google)), h("ir-button", { key: '7a4701e26b8a770c3494ed55c2a0ff53a282cead', class: "w-full", variants: "outline", onButtonClick: () => this.signUp.emit({ trigger: 'fb' }), label: "Continue with Facebook", haveLeftIcon: true }, h("svg", { key: 'cdc277a8ecbe18b7204d38ef491bf6d8a2ac949f', slot: "left-icon", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg" }, h("g", { key: '537e88ff9e993b3824026ae3f4c3426a8daa4fe6', "clip-path": "url(#clip0_1256_132001)" }, h("path", { key: '04499bcfd5a35695833e89a1f3c5741352298a66', d: "M24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 17.9895 4.3882 22.954 10.125 23.8542V15.4688H7.07812V12H10.125V9.35625C10.125 6.34875 11.9166 4.6875 14.6576 4.6875C15.9701 4.6875 17.3438 4.92188 17.3438 4.92188V7.875H15.8306C14.34 7.875 13.875 8.80008 13.875 9.75V12H17.2031L16.6711 15.4688H13.875V23.8542C19.6118 22.954 24 17.9895 24 12Z", fill: "#1877F2" }), h("path", { key: '6cd2073318f99e958af8e087aa8f777e29cb010f', d: "M16.6711 15.4688L17.2031 12H13.875V9.75C13.875 8.80102 14.34 7.875 15.8306 7.875H17.3438V4.92188C17.3438 4.92188 15.9705 4.6875 14.6576 4.6875C11.9166 4.6875 10.125 6.34875 10.125 9.35625V12H7.07812V15.4688H10.125V23.8542C11.3674 24.0486 12.6326 24.0486 13.875 23.8542V15.4688H16.6711Z", fill: "white" })), h("defs", { key: '0fa99d7c4beabfcc55e233f3cbba81b53fc4d7c6' }, h("clipPath", { key: '851d0b8fa840799e40c88364696b4543271acb1b', id: "clip0_1256_132001" }, h("rect", { key: '7f011718398e5e9f95be495c0afd70ae8b4173a4', width: "24", height: "24", fill: "white" }))))), h("div", { key: '13dc8a9642884e8d1e299c07065d1927c22a826a', class: "mt-4 flex items-center justify-center" }, h("p", { key: 'dc64a8fec56d07fde53af6114a4abae518ad5d91', class: "dont-have-an-account" }, "Already have an account?"), h("ir-button", { key: '8dc321f716f9bb470b23bb1b54b86ae589ec1294', label: "Sign in", variants: "ghost-primary", onButtonClick: () => this.navigate.emit('login') }))));
    }
    static get is() { return "ir-signup"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-signup.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-signup.css"]
        };
    }
    static get states() {
        return {
            "signUpParams": {},
            "formState": {}
        };
    }
    static get events() {
        return [{
                "method": "navigate",
                "name": "navigate",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "complexType": {
                    "original": "TAuthNavigation",
                    "resolved": "\"login\" | \"register\"",
                    "references": {
                        "TAuthNavigation": {
                            "location": "import",
                            "path": "../auth.types",
                            "id": "src/components/ir-booking-engine/ir-nav/ir-auth/auth.types.ts::TAuthNavigation"
                        }
                    }
                }
            }, {
                "method": "signUp",
                "name": "signUp",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "complexType": {
                    "original": "TSignUpAuthTrigger",
                    "resolved": "BeSignUpTrigger | FBTrigger | GoogleTrigger",
                    "references": {
                        "TSignUpAuthTrigger": {
                            "location": "import",
                            "path": "@/validators/auth.validator",
                            "id": "src/validators/auth.validator.ts::TSignUpAuthTrigger"
                        }
                    }
                }
            }];
    }
}
//# sourceMappingURL=ir-signup.js.map
