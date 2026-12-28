'use strict';

var index = require('./index-DHtMR1k2.js');

const irFinancialSummaryCss = () => `.sc-ir-financial-summary-h{display:block}`;

const IrFinancialSummary = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '4044d2091c9e542a294321fb5ecd9a821037768e' }, index.h("slot", { key: '798e99d070f779eb4d45a77df8a76e5241b9ec6d' })));
    }
};
IrFinancialSummary.style = irFinancialSummaryCss();

exports.ir_financial_summary = IrFinancialSummary;
