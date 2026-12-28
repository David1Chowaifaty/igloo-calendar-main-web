'use strict';

var index = require('./index-DHtMR1k2.js');

const irUnvoicedBookingsSummaryCss = () => `:host{display:block}`;

const IrUnvoicedBookingsSummary = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '6090ca02c825af99faf6ae361c702f3e6aa545e9' }, index.h("slot", { key: 'd10377b323e746c26767910c5308fc12ebaaebe5' })));
    }
};
IrUnvoicedBookingsSummary.style = irUnvoicedBookingsSummaryCss();

exports.ir_unvoiced_bookings_summary = IrUnvoicedBookingsSummary;
