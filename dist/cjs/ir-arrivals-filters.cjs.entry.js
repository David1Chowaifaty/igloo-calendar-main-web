'use strict';

var index = require('./index-CHsnZg7P.js');
var arrivals_store = require('./arrivals.store-gCPL2h2X.js');
var irInterceptor_store = require('./ir-interceptor.store-BSKJsViZ.js');
var t = require('./t-BjwWTtFs.js');
require('./room-movement-time-CCE_KSaI.js');
require('./moment-CdViwxPQ.js');
require('./utils-DmcKA6hy.js');
require('./index-CLqkDPTC.js');
require('./calendar-data-Dp6t9VwM.js');
require('./locales.store-B2fFyTsA.js');
require('./booking.dto-CoE7ybFw.js');
require('./type-CGs9vIqN.js');
require('./ir-date-C4wcNX1u.js');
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
        return (index.h("div", { key: 'df5f55d99f45adc5883efaf7fe5e6edcc887e127', class: "arrivals-filters__container" }, index.h("ir-date-select", { key: '49cbceb4cc706c9571b07f7a649c11c2cd305590', onDateChanged: e => arrivals_store.setArrivalsReferenceDate(e.detail.start.format('YYYY-MM-DD')), date: arrivals_store.arrivalsStore.today, class: "arrivals-filters__date-picker" }, index.h("wa-icon", { key: 'c814994df42d651eddddbcd0c00b63854ed39604', name: "calendar", slot: "start" }), irInterceptor_store.isRequestPending('/Get_Rooms_To_Check_in') && index.h("wa-spinner", { key: 'ff81caa4f80f498f2498b20fd0c3f9606b9fe0aa', slot: "end" })), index.h("ir-input", { key: '4fb1e86754139ff3a2d5e90a179c99428bb1481a', withClear: true, class: "arrivals-filters__search-bar", placeholder: t.t('Lcz_SearchGuestsOrBookings', { fallback: 'Search guests or bookings' }), value: arrivals_store.arrivalsStore.searchTerm, "onText-change": this.handleSearchChange }, index.h("wa-icon", { key: '1c192b934a1e102b88395dc18d941e31889cd279', name: "magnifying-glass", slot: "start" }))));
    }
};
IrArrivalsFilters.style = irArrivalsFiltersCss();

exports.ir_arrivals_filters = IrArrivalsFilters;
