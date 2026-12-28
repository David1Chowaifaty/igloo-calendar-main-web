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
        return (index.h(index.Host, { key: 'e19c2419a169c0f7520719aa713fd31bdadf09c4', class: "pe-1" }, index.h("img", { key: '005b98638726eefb9bcc4fb2421ff5547c644519', src: this.booking.origin.Icon, alt: this.booking.origin.Label, class: "origin-icon" }), index.h("div", { key: 'd81fc769a089d8bd356f904c2d1e199e545ef154' }, index.h("p", { key: '3f929385891251eeb53c9c9a32c02c2c63a4b66b', class: "p-0 m-0" }, number.formatBookingNumber(this.booking.booking_nbr)), !this.booking.is_direct && index.h("p", { key: 'bae2b619e75064cb546e74082bb8b8fa8bd7f34f', class: "small p-0 m-0" }, number.formatBookingNumber(this.booking.channel_booking_nbr))), index.h("p", { key: '7f8ad27cfab3ff43a92f5d2b3b8aa8b257b75bd6', class: "p-0 m-0" }, this.booking.guest.first_name, " ", this.booking.guest.last_name)));
    }
};
IrMComboboxBookingItem.style = irMComboboxBookingItemCss();

exports.ir_m_combobox_booking_item = IrMComboboxBookingItem;
