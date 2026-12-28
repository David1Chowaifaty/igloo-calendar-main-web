/**
 * Which toasts and interceptors are mounted on the page. Most sit in a shadow root (`ir-page`'s), where a document query
 * can't find them, so `ir-toast` and `ir-interceptor` report here when they connect and disconnect.
 *
 * A component that may be alone on a page or next to others (`ir-rate-parity-banner`) brings stand-ins only while
 * nothing else provides them:
 *
 * - `connectStandIn(el)` / `disconnectStandIn(el)` as it connects and disconnects;
 * - `needsStandIn('toast', el)` in `render`, which re-renders it when the answer changes;
 * - `ref={markStandIn}` on the ones it renders, so they don't count as somebody else's.
 */
type PageService = 'toast' | 'interceptor';
export declare const connectPageService: (service: PageService, el: HTMLElement) => void;
export declare const disconnectPageService: (service: PageService, el: HTMLElement) => void;
export declare const connectStandIn: (host: HTMLElement) => void;
export declare const disconnectStandIn: (host: HTMLElement) => void;
export declare function markStandIn(el?: HTMLElement | null): void;
/** Whether `host` must bring its own: nobody else provides the service, and no other host stands in already. */
export declare function needsStandIn(service: PageService, host: HTMLElement): boolean;
export {};
