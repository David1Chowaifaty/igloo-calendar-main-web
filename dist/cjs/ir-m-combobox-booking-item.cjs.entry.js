'use strict';

var index = require('./index-IDeZZwEK.js');
var number = require('./number-C9q3F6tl.js');
require('./ir-date-XPmSP1S5.js');
require('./locale-scope-Cch-vf1R.js');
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
        return (index.h(index.Host, { key: '30a6f1561cd3c2d0367d4b150e305552d6ef3504', class: "pe-1" }, index.h("img", { key: '19f19f90138e190e050cde93eabe7f211308ec99', src: this.booking.origin.Icon, alt: this.booking.origin.Label, class: "origin-icon" }), index.h("div", { key: '3fbfe99712c48efb96d05a769cbf2033d94ba098' }, index.h("p", { key: 'fb1a35425e07cec079da2a0c8ada0f1d75e39a9a', class: "p-0 m-0" }, number.formatBookingNumber(this.booking.booking_nbr)), !this.booking.is_direct && index.h("p", { key: 'ebf291dea0badf9f32cca757517bff5a53a46005', class: "small p-0 m-0" }, number.formatBookingNumber(this.booking.channel_booking_nbr))), index.h("p", { key: '9c342effa3507214466d5065e356f3e383f2eaed', class: "p-0 m-0" }, this.booking.guest.first_name, " ", this.booking.guest.last_name)));
    }
};
IrMComboboxBookingItem.style = irMComboboxBookingItemCss();

exports.ir_m_combobox_booking_item = IrMComboboxBookingItem;
