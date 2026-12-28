import { createStore } from "@stencil/store";
const { state } = createStore({ toast: [], interceptor: [], hosts: [] });
const standIns = new WeakSet();
function add(list, el) {
    if (!state[list].includes(el)) {
        state[list] = [...state[list], el];
    }
}
function remove(list, el) {
    if (state[list].includes(el)) {
        state[list] = state[list].filter(other => other !== el);
    }
}
export const connectPageService = (service, el) => add(service, el);
export const disconnectPageService = (service, el) => remove(service, el);
export const connectStandIn = (host) => add('hosts', host);
export const disconnectStandIn = (host) => remove('hosts', host);
export function markStandIn(el) {
    if (el) {
        standIns.add(el);
    }
}
/** Whether `host` must bring its own: nobody else provides the service, and no other host stands in already. */
export function needsStandIn(service, host) {
    return state.hosts[0] === host && state[service].every(el => standIns.has(el));
}
