'use strict';

var locales_store = require('./locales.store-CDGGdQYn.js');

const { state } = locales_store.createStore({ toast: [], interceptor: [], hosts: [] });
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
const connectPageService = (service, el) => add(service, el);
const disconnectPageService = (service, el) => remove(service, el);
const connectStandIn = (host) => add('hosts', host);
const disconnectStandIn = (host) => remove('hosts', host);
function markStandIn(el) {
    if (el) {
        standIns.add(el);
    }
}
/** Whether `host` must bring its own: nobody else provides the service, and no other host stands in already. */
function needsStandIn(service, host) {
    return state.hosts[0] === host && state[service].every(el => standIns.has(el));
}

exports.connectPageService = connectPageService;
exports.connectStandIn = connectStandIn;
exports.disconnectPageService = disconnectPageService;
exports.disconnectStandIn = disconnectStandIn;
exports.markStandIn = markStandIn;
exports.needsStandIn = needsStandIn;
