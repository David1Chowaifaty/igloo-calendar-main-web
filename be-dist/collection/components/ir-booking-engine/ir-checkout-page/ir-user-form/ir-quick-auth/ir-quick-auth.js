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
        return (h(Host, { key: 'dfb475068d7d022642c61e7bbabeb2fd221ff66d' }, h("div", { key: '9cab0e3de203ca49bfee6c8bf32125c51512c966', class: 'quick-auth-container' }, h("div", { key: '7e30d62d73d694fc5344faa94f7c6b7f0a93b2ce', class: "booking-reminder" }, h("ir-icons", { key: '0f0f477d993b45266aca7c7bcf8716a91624221b', name: "arrow_right" }), h("p", { key: '337f618836d05d4ba5f54cc13e038ba761b6612c', class: "auth-instruction" }, "Sign in to book faster or continue with email")), h("div", { key: '86778dd5f97ececb16fbdb93ec1a13b783876ae2', class: "social-container" }, h("ir-button", { key: '7a2333b54f70f664e9ed7eaeebe4c572013842e0', variants: "outline", haveLeftIcon: true, onButtonClick: () => window.handleGoogleLogin(), label: "Continue with Google" }, h("span", { key: '1ce523fcb143bd46ee6faecb79f5359cc7b22ba1', slot: "left-icon" }, h("svg", { key: 'b5e099c79a51cdfd343e3a05d79e395cccc85237', width: "25", height: "24", viewBox: "0 0 25 24", fill: "none", xmlns: "http://www.w3.org/2000/svg" }, h("g", { key: '6ba509d5b016a0fcc5e1713db6fa7602d28dd5e6', "clip-path": "url(#clip0_6707_5591)" }, h("path", { key: 'e7c7e7ef1301b5da455e841ac7269839cafb5df9', d: "M24.266 12.2765C24.266 11.4608 24.1999 10.6406 24.0588 9.83813H12.74V14.4591H19.2217C18.9528 15.9495 18.0885 17.2679 16.823 18.1056V21.104H20.69C22.9608 19.014 24.266 15.9274 24.266 12.2765Z", fill: "#4285F4" }), h("path", { key: '6c489d7cb3e3a21cfec208ec5e24427dac71ad0b', d: "M12.74 24.0008C15.9764 24.0008 18.7058 22.9382 20.6944 21.1039L16.8274 18.1055C15.7516 18.8375 14.3626 19.252 12.7444 19.252C9.61376 19.252 6.95934 17.1399 6.00693 14.3003H2.01648V17.3912C4.05359 21.4434 8.20278 24.0008 12.74 24.0008Z", fill: "#34A853" }), h("path", { key: '5f767eb5402a6d4171330c73e840dd76fb7b541f', d: "M6.00253 14.3002C5.49987 12.8099 5.49987 11.196 6.00253 9.70569V6.61475H2.01649C0.31449 10.0055 0.31449 14.0004 2.01649 17.3912L6.00253 14.3002Z", fill: "#FBBC04" }), h("path", { key: 'fe5a945c7bdda556407c8b441e127e50d0fabca9', d: "M12.74 4.74966C14.4508 4.7232 16.1043 5.36697 17.3433 6.54867L20.7694 3.12262C18.6 1.0855 15.7207 -0.034466 12.74 0.000808666C8.20277 0.000808666 4.05359 2.55822 2.01648 6.61481L6.00252 9.70575C6.95052 6.86173 9.60935 4.74966 12.74 4.74966Z", fill: "#EA4335" })), h("defs", { key: '9b0faf3126714ce558ff783bc0ee161743bdace2' }, h("clipPath", { key: '40b6b8cbdb470acd256197636861aa636371a756', id: "clip0_6707_5591" }, h("rect", { key: '33560073272a7a60af951823cc4b0d4fb2e8e688', width: "24", height: "24", fill: "white", transform: "translate(0.5)" }))))))))));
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
