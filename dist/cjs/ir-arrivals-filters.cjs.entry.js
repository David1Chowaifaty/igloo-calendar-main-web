'use strict';

var index = require('./index-DHtMR1k2.js');
var arrivals_store = require('./arrivals.store-2hvSUFQy.js');
var irInterceptor_store = require('./ir-interceptor.store-DuPh9ip8.js');
var t = require('./t-DoQbzPaU.js');
require('./room-movement-time-CCE_KSaI.js');
require('./moment-CdViwxPQ.js');
require('./utils-3PF0V9Qb.js');
require('./index-CLqkDPTC.js');
require('./calendar-data-CSznH-WR.js');
require('./locales.store-CDGGdQYn.js');
require('./booking.dto-CoE7ybFw.js');
require('./type-CGs9vIqN.js');
require('./ir-date-DcgU6GRB.js');
require('./language-observer-DKp37LIu.js');
require('./_commonjsHelpers-BJu3ubxk.js');
require('./calendar-dates-BxDGM1ix.js');

const irArrivalsFiltersCss = () => `.sc-ir-arrivals-filters-h{display:block}.arrivals-filters__container.sc-ir-arrivals-filters{display:flex;flex-direction:column;gap:1rem}@media (min-width: 768px){.arrivals-filters__container.sc-ir-arrivals-filters{flex-direction:row;align-items:center}.arrivals-filters__container.sc-ir-arrivals-filters>*.sc-ir-arrivals-filters{flex:1 1 0%}.arrivals-filters__date-picker.sc-ir-arrivals-filters{max-width:200px}.arrivals-filters__search-bar.sc-ir-arrivals-filters{max-width:400px}}`;

const IrArrivalsFilters = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    handleSearchChange = (event) => {
        arrivals_store.setArrivalsSearchTerm(event.detail ?? '');
    };
    render() {
        return (index.h("div", { key: '2116bfb6ed527706228f67ccc4802a4c41390c5a', class: "arrivals-filters__container" }, index.h("ir-date-select", { key: '76b4f379c38ba4deafa82c1f2c981a936e74ca69', onDateChanged: e => arrivals_store.setArrivalsReferenceDate(e.detail.start.format('YYYY-MM-DD')), date: arrivals_store.arrivalsStore.today, class: "arrivals-filters__date-picker" }, index.h("wa-icon", { key: 'e5e3e33ace79777d81b570db0fb9dbfaf50021d8', name: "calendar", slot: "start" }), irInterceptor_store.isRequestPending('/Get_Rooms_To_Check_in') && index.h("wa-spinner", { key: 'caa4e2b42374fc4997d13ebcf07177c9f008a4f2', slot: "end" })), index.h("ir-input", { key: '18d7ef6173b5aceddde73e7a06a733600b1a6566', withClear: true, class: "arrivals-filters__search-bar", placeholder: t.t('Lcz_SearchGuestsOrBookings', { fallback: 'Search guests or bookings' }), value: arrivals_store.arrivalsStore.searchTerm, "onText-change": this.handleSearchChange }, index.h("wa-icon", { key: 'bef09425a28d68530ab2fbfc0273824707dedc59', name: "magnifying-glass", slot: "start" }))));
    }
};
IrArrivalsFilters.style = irArrivalsFiltersCss();

exports.ir_arrivals_filters = IrArrivalsFilters;
