import { Host, h } from "@stencil/core";
import axios from "axios";
// import { IToast } from '../ir-toast/toast';
import interceptor_requests from "../../stores/ir-interceptor.store";
import localizedWords from "../../stores/localization.store";
import { injectHTMLAndRunScript } from "../../utils/utils";
export class IrInterceptor {
    constructor() {
        this.isShown = false;
        this.isLoading = false;
        this.isUnassignedUnit = false;
        this.errorMessage = null;
        this.lastFailedRequest = null;
        this.handledEndpoints = [];
        this.ignoredErrorRoutes = ['/Exposed_Guest_SignIn', '/Exposed_Guest_SignUp'];
    }
    //@Event({ bubbles: true, composed: true }) toast: EventEmitter<IToast>;
    componentWillLoad() {
        this.setupAxiosInterceptors();
    }
    setupAxiosInterceptors() {
        axios.interceptors.request.use(this.handleRequest.bind(this), this.handleError.bind(this));
        axios.interceptors.response.use(this.handleResponse.bind(this), this.handleError.bind(this));
    }
    extractEndpoint(url) {
        return url.split('?')[0];
    }
    isHandledEndpoint(url) {
        return this.handledEndpoints.includes(url);
    }
    handleRequest(config) {
        const extractedUrl = this.extractEndpoint(config.url);
        interceptor_requests[extractedUrl] = 'pending';
        if (this.isHandledEndpoint(extractedUrl)) {
            this.isLoading = true;
        }
        return config;
    }
    handleResponse(response) {
        var _a, _b;
        const extractedUrl = this.extractEndpoint(response.config.url);
        if (this.isHandledEndpoint(extractedUrl)) {
            this.isLoading = false;
        }
        interceptor_requests[extractedUrl] = 'done';
        if ((_a = response.data.ExceptionMsg) === null || _a === void 0 ? void 0 : _a.trim()) {
            if (!this.ignoredErrorRoutes.includes(extractedUrl)) {
                this.handleError(response.data.ExceptionMsg);
                this.lastFailedRequest = response.config;
            }
            const code = (_b = response.data.ExceptionCode) !== null && _b !== void 0 ? _b : 'NO_CODE';
            console.error(`[${new Date().toISOString()}] [${code}]: ${response.data.ExceptionMsg}`);
            throw new Error(response.data.ExceptionMsg);
        }
        return response;
    }
    handleError(error) {
        this.errorMessage = error;
        this.alertRef.openModal();
        return Promise.reject(error);
    }
    retryLastRequest() {
        this.alertRef.closeModal();
        this.errorMessage = null;
        if (this.lastFailedRequest) {
            const endpoint = this.extractEndpoint(this.lastFailedRequest.url);
            if (endpoint === '/Generate_Payment_Caller') {
                return axios(this.lastFailedRequest).then((response) => {
                    var _a;
                    const res = (_a = response.data) === null || _a === void 0 ? void 0 : _a.My_Result;
                    if (res.type === 1) {
                        window.location.href = res.caller;
                    }
                    else {
                        injectHTMLAndRunScript(res.caller, 'conversion_tag');
                    }
                });
            }
            return axios(this.lastFailedRequest);
        }
    }
    render() {
        var _a, _b;
        return (h(Host, { key: '36a645f733208d81cf48e26d7ef766e8ea3d6073' }, h("ir-alert-dialog", { key: '0289a92e659712546cb1f0d2a47e533d16209510', ref: el => (this.alertRef = el) }, h("div", { key: '3af682d6f727bc1b0fb9c8dc0f8bf613b25032d0', slot: "modal-title", class: 'flex items-center gap-4 pb-2' }, h("ir-icons", { key: 'fe175c520d70f72de772c1c42e8d341fbd4d7056', name: "danger", class: 'text-red-500', svgClassName: "size-6" }), h("h1", { key: '282be12bf885a37c68a1b34c038c27c01c7a1721', class: 'text-lg font-semibold' }, (_b = (_a = localizedWords === null || localizedWords === void 0 ? void 0 : localizedWords.entries) === null || _a === void 0 ? void 0 : _a.Lcz_SomethingWentWrong) !== null && _b !== void 0 ? _b : 'Something went wrong', "!")), h("p", { key: '255a474cd8cc9be545766080da23cc41b49b251e', slot: "modal-body" }, this.errorMessage), h("div", { key: 'fd0d93341850ca0ca9fb41326b97526a3d167899', slot: "modal-footer" }, h("ir-button", { key: '967f45ad6d8c75ead2fa6783368e8d67e4f49ed3', label: "Cancel", variants: "outline", onButtonClick: () => this.alertRef.closeModal() }), h("ir-button", { key: '9daedf2fc87dea532a88562ce846e7f955d1e408', label: "Try again", onButtonClick: () => this.retryLastRequest() })))));
    }
    static get is() { return "ir-interceptor"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-interceptor.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-interceptor.css"]
        };
    }
    static get properties() {
        return {
            "handledEndpoints": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "any[]",
                    "resolved": "any[]",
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
                "defaultValue": "[]"
            }
        };
    }
    static get states() {
        return {
            "isShown": {},
            "isLoading": {},
            "isUnassignedUnit": {},
            "errorMessage": {},
            "lastFailedRequest": {}
        };
    }
}
//# sourceMappingURL=ir-interceptor.js.map
