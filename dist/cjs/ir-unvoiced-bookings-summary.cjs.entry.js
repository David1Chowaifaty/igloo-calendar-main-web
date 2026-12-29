'use strict';

var index = require('./index-DHtMR1k2.js');

const irUnvoicedBookingsSummaryCss = () => `:host{display:block}`;

const IrUnvoicedBookingsSummary = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: '2d77795a352b6dd3c4d0a9f219c525368bd09f4a' }, index.h("slot", { key: 'e890212c2f74ac2d6ce4ba1cecfec2c1fbbe72f2' })));
    }
};
IrUnvoicedBookingsSummary.style = irUnvoicedBookingsSummaryCss();

exports.ir_unvoiced_bookings_summary = IrUnvoicedBookingsSummary;
