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
        return (h(Host, { key: '7bf590a56c1aa1294a0abc1a82dbb0082b81ba24' }, h("h1", { key: 'c791d4ea891f7369b8bfd635271f912a3c59b062', class: "title mb-6" }, "Create an account"), h("form", { key: '0758a76cadefc98a395ba8e2029b33f8f08613b3', onSubmit: this.handleSignUp.bind(this), class: "mb-6 space-y-3" }, h("fieldset", { key: '84276c90ee23cb784c041db36574d13514c70cf4' }, h("ir-input", { key: 'b6e8eb03d8bc3cdc7a4db80f566985181c71b8dd', error: !!((_b = (_a = this.formState) === null || _a === void 0 ? void 0 : _a.errors) === null || _b === void 0 ? void 0 : _b.first_name), inputId: "first_name", label: localizedWords.entries.Lcz_EnterYourFirstName })), h("fieldset", { key: '2fa6376fc0da74fb08676c2a8170a0222b03da0e' }, h("ir-input", { key: 'b11def9567da103af7753e9f6545e26f8ab16975', error: !!((_d = (_c = this.formState) === null || _c === void 0 ? void 0 : _c.errors) === null || _d === void 0 ? void 0 : _d.last_name), inputId: "last_name", label: localizedWords.entries.Lcz_EnterYourLastName })), h("fieldset", { key: '9211f5ad04f60960ac940e35213386cc1e495e78' }, h("ir-input", { key: 'fefcfb7ef6af085a0c93cbd92bc6496ec20c8489', error: !!((_f = (_e = this.formState) === null || _e === void 0 ? void 0 : _e.errors) === null || _f === void 0 ? void 0 : _f.email), inputId: "email", label: "Enter your email" })), h("fieldset", { key: 'c7891da9ccd7ea68e1329612cd2782c3ed115b70' }, h("ir-input", { key: '0e722e38a742ac16396a4d5a597c1e14a61e5010', error: !!((_h = (_g = this.formState) === null || _g === void 0 ? void 0 : _g.errors) === null || _h === void 0 ? void 0 : _h.password), inputId: "password", type: "password", label: localizedWords.entries.Lcz_EnterYourPassword })), h("ir-button", { key: 'b824b0f548387d43545e525a58572153b27eb304', type: "submit", class: "mt-4 w-full", label: "Sign up", size: "md" })), h("div", { key: '90e29aa8df410c94222de307a3513bc6b8ada458', class: "mb-4 flex items-center justify-center gap-4" }, h("div", { key: 'fe6546480240f959618c19cb2c4a643403f443dc', class: "h-[1px] w-[45%] bg-[var(--gray-200)]" }), h("span", { key: '9efc309c3a242aef482536754c15659dcdbbe9e8', class: "text-[var(--gray-500)]" }, "OR"), h("div", { key: '50c134c1054f6ef300d89270953453d9e358d591', class: "h-[1px] w-[45%] bg-[var(--gray-200)]" })), h("ir-button", { key: 'a5d8e30bc885422ec89d4d4f3ad609ee4b2c1c31', class: "mb-2.5 w-full", onButtonClick: () => this.signUp.emit({ trigger: 'google' }), variants: "outline", label: "Continue with Google", haveLeftIcon: true }, h("span", { key: '4457ebdd4991b73c7215e6e93c8818f7a63ba261', slot: "left-icon" }, IntegrationIcons.google)), h("ir-button", { key: '338176d75d020131a15b68d9b0a42318c2a7da40', class: "w-full", variants: "outline", onButtonClick: () => this.signUp.emit({ trigger: 'fb' }), label: "Continue with Facebook", haveLeftIcon: true }, h("svg", { key: '6ca2e1eb38d9a63184a8fa3afe7978c323bde823', slot: "left-icon", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg" }, h("g", { key: '0c26da13f3b1f805f0a42a3877a28c0346ad3239', "clip-path": "url(#clip0_1256_132001)" }, h("path", { key: '5a5f5ee2ba15a5470cbd2ff1461dd9d418d7b87a', d: "M24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 17.9895 4.3882 22.954 10.125 23.8542V15.4688H7.07812V12H10.125V9.35625C10.125 6.34875 11.9166 4.6875 14.6576 4.6875C15.9701 4.6875 17.3438 4.92188 17.3438 4.92188V7.875H15.8306C14.34 7.875 13.875 8.80008 13.875 9.75V12H17.2031L16.6711 15.4688H13.875V23.8542C19.6118 22.954 24 17.9895 24 12Z", fill: "#1877F2" }), h("path", { key: 'd82ad357ec913273f08cede8b5f22b873aa93415', d: "M16.6711 15.4688L17.2031 12H13.875V9.75C13.875 8.80102 14.34 7.875 15.8306 7.875H17.3438V4.92188C17.3438 4.92188 15.9705 4.6875 14.6576 4.6875C11.9166 4.6875 10.125 6.34875 10.125 9.35625V12H7.07812V15.4688H10.125V23.8542C11.3674 24.0486 12.6326 24.0486 13.875 23.8542V15.4688H16.6711Z", fill: "white" })), h("defs", { key: '39a34f3c44115a07e26949f26d83f41c9d7595c1' }, h("clipPath", { key: 'af0a29c775bd576ea72be2ab35ef949fbbc02a06', id: "clip0_1256_132001" }, h("rect", { key: '8f3be598061a3eb32cb064ac95ce3cb79838fd9f', width: "24", height: "24", fill: "white" }))))), h("div", { key: '29e110161738723194a38271599b7a22476148ac', class: "mt-4 flex items-center justify-center" }, h("p", { key: '3c8cbf69bdbfd6575c7a500066899685037f150f', class: "dont-have-an-account" }, "Already have an account?"), h("ir-button", { key: 'd1fa8e72d6bad22c473d0ad3292e03bf5c1d113e', label: "Sign in", variants: "ghost-primary", onButtonClick: () => this.navigate.emit('login') }))));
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
