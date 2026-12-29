'use strict';

var index = require('./index-CHsnZg7P.js');

const irFinancialSummaryCss = () => `.sc-ir-financial-summary-h{display:block}`;

const IrFinancialSummary = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'e6200cd3ecbda79652703e7a05327918ee0591c7' }, index.h("slot", { key: 'cfe6d9ff178033793ff548a2d7d0741b691003bd' })));
    }
};
IrFinancialSummary.style = irFinancialSummaryCss();

exports.ir_financial_summary = IrFinancialSummary;
