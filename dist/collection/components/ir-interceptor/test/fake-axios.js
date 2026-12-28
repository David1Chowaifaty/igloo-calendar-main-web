class InterceptorManager {
    handlers = [];
    use(...handlers) {
        return this.handlers.push(handlers) - 1;
    }
    eject(id) {
        this.handlers[id] = null;
    }
    snapshot() {
        return this.handlers.filter(handlers => handlers !== null);
    }
}
const interceptors = { request: new InterceptorManager(), response: new InterceptorManager() };
/** Sends a request that the server answers with `reply`: a body, or a rejection for a request that fails. */
export function send(url, reply) {
    const config = { url, method: 'post', headers: {} };
    let result = Promise.resolve(config);
    for (const [ok, fail] of interceptors.request.snapshot().reverse()) {
        result = result.then(ok, fail);
    }
    result = result.then(sent => reply().then(data => ({ data, config: sent, status: 200 })));
    for (const [ok, fail] of interceptors.response.snapshot()) {
        result = result.then(ok, fail);
    }
    return result;
}
export default { defaults: { headers: { common: {} } }, interceptors };
