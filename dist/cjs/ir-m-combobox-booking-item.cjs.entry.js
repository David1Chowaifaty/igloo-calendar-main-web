'use strict';

var index = require('./index-DHtMR1k2.js');
var number = require('./number-CWfTdHj1.js');
require('./ir-date-DcgU6GRB.js');
require('./locales.store-CDGGdQYn.js');
require('./language-observer-DKp37LIu.js');
require('./moment-CdViwxPQ.js');
require('./_commonjsHelpers-BJu3ubxk.js');

const irMComboboxBookingItemCss = () => `.sc-ir-m-combobox-booking-item-h{display:flex;align-items:center;gap:1rem;color:inherit}.origin-icon.sc-ir-m-combobox-booking-item{margin-inline-end:0.5rem;height:24px;aspect-ratio:1}`;

const IrMComboboxBookingItem = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    booking;
    render() {
        return (index.h(index.Host, { key: '9742cc1f1dca60cdf8685ddf6565e871ceb4f4a3', class: "pe-1" }, index.h("img", { key: 'b473a1f78caf6d9837a7a571b087b67c8ec44d1b', src: this.booking.origin.Icon, alt: this.booking.origin.Label, class: "origin-icon" }), index.h("div", { key: '990b2ea70f39148332ab96192aab39abd033edd9' }, index.h("p", { key: '1946c58a6092c2d814e0a41894798d589721bba7', class: "p-0 m-0" }, number.formatBookingNumber(this.booking.booking_nbr)), !this.booking.is_direct && index.h("p", { key: '352b4d5355d6ca5787f9f61230f325dea6515849', class: "small p-0 m-0" }, number.formatBookingNumber(this.booking.channel_booking_nbr))), index.h("p", { key: 'c34634a970d8511f9af05e4903037f60c8878b79', class: "p-0 m-0" }, this.booking.guest.first_name, " ", this.booking.guest.last_name)));
    }
};
IrMComboboxBookingItem.style = irMComboboxBookingItemCss();

exports.ir_m_combobox_booking_item = IrMComboboxBookingItem;
