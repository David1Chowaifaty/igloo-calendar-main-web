'use strict';

var index = require('./index-CHsnZg7P.js');

const irUnvoicedBookingsSummaryCss = () => `:host{display:block}`;

const IrUnvoicedBookingsSummary = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '09951fab7b1d36d484d5d5309e2fd9e873e462ba' }, index.h("slot", { key: '75358131d4432ec62c7e7393a4d64d7bc0377b73' })));
    }
};
IrUnvoicedBookingsSummary.style = irUnvoicedBookingsSummaryCss();

exports.ir_unvoiced_bookings_summary = IrUnvoicedBookingsSummary;
