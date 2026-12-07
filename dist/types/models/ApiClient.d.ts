import Auth from './Auth';
declare class ApiClient extends Auth {
    private baseUrl;
    private static token;
    private static modifiedBaseUrl;
    private static isInterceptorAdded;
    private static isBaseUrlRouterAdded;
    private static isLanguageHeaderAdded;
    /**
     * Header carrying the language the request is sent in. `Accept-Language` is left to the browser.
     */
    static readonly LANGUAGE_HEADER = "Content-Language";
    private static readonly IRBE_BASE_URL;
    /** Base URL used for every request when `window.environment === 'alpha'`. */
    private static readonly ALPHA_BASE_URL;
    /** Endpoints served by the IRBE gateway instead of the default `/IR` base URL. */
    private static readonly IRBE_ENDPOINTS;
    constructor();
    private addBaseUrlRouter;
    /**
     * Sends the request's language as `Content-Language` on every request, so the header always
     * agrees with the `language`/`lang` in the body (or query string on GET/HEAD): an explicit one
     * from a `lang` subtree, else the selected app language the injector fills in. Read per
     * request, so it follows a language switch. It only sets this header: the payload and
     * `Accept-Language` are untouched. Needs no ticket, so it is installed with the base URL
     * router rather than in {@link initialize}.
     */
    private static addLanguageHeader;
    /** Read per request so a host page can set `window.environment` after this module loads. */
    private static isAlpha;
    /** When true, `IRBE_ENDPOINTS` stay on the current base URL instead of IRBE. On in alpha. */
    private static disableIrbeRouting;
    getToken(): string;
    setBaseUrl(url: string): void;
    private initialize;
    setApiClient(token: string): void;
}
export default ApiClient;
export declare class MissingApiClientError extends Error {
    constructor(message?: string);
}
