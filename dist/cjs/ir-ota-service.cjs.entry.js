'use strict';

var index = require('./index-CHsnZg7P.js');
var t = require('./t-BjwWTtFs.js');
var number = require('./number-BMeGhS9u.js');
require('./locales.store-B2fFyTsA.js');
require('./ir-date-C4wcNX1u.js');
require('./language-observer-DKp37LIu.js');
require('./moment-CdViwxPQ.js');
require('./_commonjsHelpers-BJu3ubxk.js');

const irOtaServiceCss = () => `.sc-ir-ota-service-h{display:block}.extra-channel-service-container.sc-ir-ota-service{display:flex;align-items:center;justify-content:space-between;gap:0.5rem}.extra-channel-service-container.sc-ir-ota-service *.sc-ir-ota-service{padding:0;margin:0;box-sizing:border-box}.extra-channel-service-actions.sc-ir-ota-service{display:flex;align-items:center;gap:0.5rem}.extra-channel-service-conditional-date.sc-ir-ota-service{margin-top:0.5rem}`;

const IrOtaService = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    service;
    render() {
        return (index.h("div", { key: 'd06b8032d3365c2bd7d01b20e18f612fe5c750ca', class: "p-1" }, index.h("div", { key: 'ef5071d552f590059338bffa29553bb269a05030', class: "m-0 p-0 d-flex align-items-center justify-content-between" }, index.h("p", { key: '9c64d0e7092020d9ac1683b5e290cf10861b97cd', class: "m-0 d-flex align-items-center", style: { gap: '0.5rem' } }, index.h("b", { key: '4251809c7bb0e3f954c59e51eb645211acce5b33' }, this.service.name), index.h("span", { key: 'd985576e1bb1f426538dc9e0c6fff60f336598b7', class: "p-0 m-0" }, number.formatCount(this.service?.persons), " ", this.service.persons > 1 ? t.t('Lcz_PersonPlural', { fallback: 'persons' }) : t.t('Lcz_PersonSingular', { fallback: 'person' })), index.h("span", { key: 'f5d86c91a2e070592ab169eca6a90e7366753315', class: "p-0 m-0" }, number.formatCount(this.service?.nights), " ", this.service.nights > 1 ? t.t('Lcz_Nights', { fallback: 'nights' }) : t.t('Lcz_Night', { fallback: 'night' }))), index.h("b", { key: 'aeeee6a6e478f6aac56d7b80ec0ffec6e90abb0d' }, number.formatNumber(this.service.total_price, { minimumFractionDigits: 2, maximumFractionDigits: 2 }))), index.h("div", { key: '363211acabe7110f559dcc0c5f8285591a2bdf0d' }, index.h("ir-label", { key: 'c0789c43deb48bb03efd9bb50055d37756d95a25', containerStyle: { margin: '0', padding: '0' }, content: this.service?.price_mode, labelText: t.t('Lcz_PriceMode', { fallback: 'Price mode:' }) }), index.h("ir-label", { key: '1e539b4c94a4933b2bd37f7f5cdd69510a22917c', containerStyle: { margin: '0', padding: '0' }, class: "m-0 p-0", content: this.service?.price_per_unit?.toString(), labelText: t.t('Lcz_PricePerUnit', { fallback: 'Price per unit:' }) }))));
    }
};
IrOtaService.style = irOtaServiceCss();

exports.ir_ota_service = IrOtaService;
