import axios from "axios";
import Auth from "./Auth";
import { requestLanguage } from "./language-injector";
class ApiClient extends Auth {
    baseUrl = 'https://gateway.igloorooms.com/IR';
    static token = '';
    static modifiedBaseUrl = false;
    static isInterceptorAdded = false;
    static isBaseUrlRouterAdded = false;
    static isLanguageHeaderAdded = false;
    /**
     * Header carrying the language the request is sent in. `Accept-Language` is left to the browser.
     */
    static LANGUAGE_HEADER = 'Content-Language';
    static IRBE_BASE_URL = 'https://gateway.igloorooms.com/IRBE';
    /** Base URL used for every request when `window.environment === 'alpha'`. */
    static ALPHA_BASE_URL = 'https://gateway.igloorooms.com/IRALPHA';
    /** Endpoints served by the IRBE gateway instead of the default `/IR` base URL. */
    static IRBE_ENDPOINTS = new Set([
        '/Set_Exposed_Restriction_Per_Room_Type',
        '/Get_Rooms_To_Check_In',
        '/Get_Rooms_To_Check_Out',
        '/Get_Exposed_Currencies',
        '/Get_Exposed_Ota_Rate_Parity_Alert',
    ]);
    constructor() {
        super();
        this.addBaseUrlRouter();
        ApiClient.addLanguageHeader();
        if (ApiClient.modifiedBaseUrl) {
            return;
        }
        ApiClient.modifiedBaseUrl = true;
        axios.defaults.baseURL = this.baseUrl;
    }
    addBaseUrlRouter() {
        if (ApiClient.isBaseUrlRouterAdded) {
            return;
        }
        axios.interceptors.request.use(config => {
            if (ApiClient.isAlpha()) {
                config.baseURL = ApiClient.ALPHA_BASE_URL;
            }
            const path = config.url?.split('?')[0];
            if (!ApiClient.disableIrbeRouting() && path && ApiClient.IRBE_ENDPOINTS.has(path)) {
                config.baseURL = ApiClient.IRBE_BASE_URL;
            }
            return config;
        });
        ApiClient.isBaseUrlRouterAdded = true;
    }
    /**
     * Sends the request's language as `Content-Language` on every request, so the header always
     * agrees with the `language`/`lang` in the body (or query string on GET/HEAD): an explicit one
     * from a `lang` subtree, else the selected app language the injector fills in. Read per
     * request, so it follows a language switch. It only sets this header: the payload and
     * `Accept-Language` are untouched. Needs no ticket, so it is installed with the base URL
     * router rather than in {@link initialize}.
     */
    static addLanguageHeader() {
        if (ApiClient.isLanguageHeaderAdded) {
            return;
        }
        axios.interceptors.request.use(config => {
            config.headers[ApiClient.LANGUAGE_HEADER] = requestLanguage(config);
            return config;
        });
        ApiClient.isLanguageHeaderAdded = true;
    }
    /** Read per request so a host page can set `window.environment` after this module loads. */
    static isAlpha() {
        return typeof window !== 'undefined' && window.environment === 'alpha';
    }
    /** When true, `IRBE_ENDPOINTS` stay on the current base URL instead of IRBE. On in alpha. */
    static disableIrbeRouting() {
        return ApiClient.isAlpha();
    }
    getToken() {
        return ApiClient.token;
    }
    setBaseUrl(url) {
        this.baseUrl = url;
        axios.defaults.baseURL = this.baseUrl;
    }
    initialize() {
        if (ApiClient.isInterceptorAdded) {
            return;
        }
        axios.interceptors.request.use(config => {
            if (!ApiClient.token) {
                throw new MissingApiClientError();
            }
            config.headers.Authorization = ApiClient.token;
            config.headers['X-ClientId'] = 'EXTRANET';
            // config.params = config.params || {};
            // config.params.Ticket = ApiClient.token;
            return config;
        });
        ApiClient.isInterceptorAdded = true;
    }
    setApiClient(token) {
        ApiClient.token = token;
        this.initialize();
    }
}
export default ApiClient;
export class MissingApiClientError extends Error {
    constructor(message = 'Missing token!!') {
        super(message);
        this.name = 'MissingApiClientError';
    }
}
