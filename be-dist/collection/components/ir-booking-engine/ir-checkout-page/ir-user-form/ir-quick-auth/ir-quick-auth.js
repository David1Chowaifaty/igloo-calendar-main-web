import { AuthService } from "../../../../../services/api/auth.service";
import { Host, h } from "@stencil/core";
export class IrQuickAuth {
    constructor() {
        this.authService = new AuthService();
    }
    componentWillLoad() {
        this.authService.initializeFacebookSignIn();
        if (!document.querySelector('.custom-google-button')) {
            this.authService.loadGoogleSignInScript(this.googleButtonWrapper);
        }
    }
    render() {
        return (h(Host, { key: 'ef14dc4b44b6968b3cc70d9c3cadbff5e5701653' }, h("div", { key: 'da35f229d6b4876663d04c5039a172d92e775bea', class: 'quick-auth-container' }, h("div", { key: '0788094d2e162de3f7e30d2c8cef830f1d9a132b', class: "booking-reminder" }, h("ir-icons", { key: '216cb25b0924c19829197448b916b6ca0d508dda', name: "arrow_right" }), h("p", { key: 'ab5460ccb809e6158c5cc5eba9bdafc41fb261d5', class: "auth-instruction" }, "Sign in to book faster or continue with email")), h("div", { key: '78f1bc205278ff16e6d7a32f10a519af02bea4ef', class: "social-container" }, h("ir-button", { key: '6514eb2f91ed87f0b5f785789ac476c7dd8bd489', variants: "outline", haveLeftIcon: true, onButtonClick: () => window.handleGoogleLogin(), label: "Continue with Google" }, h("span", { key: '2181c9d94a24a297211568511fe49cf08a3c8c0e', slot: "left-icon" }, h("svg", { key: 'eacf33674fd7985c12a272399b45066c1b9c2a7a', width: "25", height: "24", viewBox: "0 0 25 24", fill: "none", xmlns: "http://www.w3.org/2000/svg" }, h("g", { key: 'fd946798cb831a55a790a40a3865ffa476df2b7a', "clip-path": "url(#clip0_6707_5591)" }, h("path", { key: 'd1b7c536ddd94d2303c747d6855bff07bbab3f8b', d: "M24.266 12.2765C24.266 11.4608 24.1999 10.6406 24.0588 9.83813H12.74V14.4591H19.2217C18.9528 15.9495 18.0885 17.2679 16.823 18.1056V21.104H20.69C22.9608 19.014 24.266 15.9274 24.266 12.2765Z", fill: "#4285F4" }), h("path", { key: 'd4650bfcbbeda457402908726d07e82e6c2f0726', d: "M12.74 24.0008C15.9764 24.0008 18.7058 22.9382 20.6944 21.1039L16.8274 18.1055C15.7516 18.8375 14.3626 19.252 12.7444 19.252C9.61376 19.252 6.95934 17.1399 6.00693 14.3003H2.01648V17.3912C4.05359 21.4434 8.20278 24.0008 12.74 24.0008Z", fill: "#34A853" }), h("path", { key: 'c47f58e9b0e20f13e678d4328b12f3328e0ee996', d: "M6.00253 14.3002C5.49987 12.8099 5.49987 11.196 6.00253 9.70569V6.61475H2.01649C0.31449 10.0055 0.31449 14.0004 2.01649 17.3912L6.00253 14.3002Z", fill: "#FBBC04" }), h("path", { key: 'f6a8918ce4101ba8880d12b2ebb0c55907b2185b', d: "M12.74 4.74966C14.4508 4.7232 16.1043 5.36697 17.3433 6.54867L20.7694 3.12262C18.6 1.0855 15.7207 -0.034466 12.74 0.000808666C8.20277 0.000808666 4.05359 2.55822 2.01648 6.61481L6.00252 9.70575C6.95052 6.86173 9.60935 4.74966 12.74 4.74966Z", fill: "#EA4335" })), h("defs", { key: '96778a05d4cbf96030e14111b8a10998099f0969' }, h("clipPath", { key: 'd84268dc448035fc926d5bead687fbf8e927d486', id: "clip0_6707_5591" }, h("rect", { key: 'e8f7bcf60a86944014a89e7c22d1d60ad4bdabb5', width: "24", height: "24", fill: "white", transform: "translate(0.5)" }))))))))));
    }
    static get is() { return "ir-quick-auth"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-quick-auth.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-quick-auth.css"]
        };
    }
}
//# sourceMappingURL=ir-quick-auth.js.map
