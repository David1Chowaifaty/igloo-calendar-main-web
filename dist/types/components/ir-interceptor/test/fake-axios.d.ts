/**
 * A stand-in for the axios module, which this jest setup can't parse (ESM). It keeps what `ir-interceptor` relies on:
 * handlers can be ejected, and a request runs the handlers that were registered when it was sent.
 */
type Handlers = [ok?: (value: any) => any, fail?: (error: any) => any];
declare class InterceptorManager {
    private handlers;
    use(...handlers: Handlers): number;
    eject(id: number): void;
    snapshot(): Handlers[];
}
/** Sends a request that the server answers with `reply`: a body, or a rejection for a request that fails. */
export declare function send(url: string, reply: () => Promise<unknown>): Promise<any>;
declare const _default: {
    defaults: {
        headers: {
            common: {};
        };
    };
    interceptors: {
        request: InterceptorManager;
        response: InterceptorManager;
    };
};
export default _default;
