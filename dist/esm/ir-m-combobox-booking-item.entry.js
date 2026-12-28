import { r as registerInstance, h, H as Host } from './index-CvsvRSZX.js';
import { a as formatBookingNumber } from './number-Dit07nwU.js';
import './ir-date-BOThxy6T.js';
import './locales.store-DmT3qA3j.js';
import './language-observer-CHgzsZkY.js';
import './moment-Mki5YqAR.js';
import './_commonjsHelpers-BFTU3MAI.js';

const irMComboboxBookingItemCss = () => `.sc-ir-m-combobox-booking-item-h{display:flex;align-items:center;gap:1rem;color:inherit}.origin-icon.sc-ir-m-combobox-booking-item{margin-inline-end:0.5rem;height:24px;aspect-ratio:1}`;

const IrMComboboxBookingItem = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    booking;
    render() {
        return (h(Host, { key: '9742cc1f1dca60cdf8685ddf6565e871ceb4f4a3', class: "pe-1" }, h("img", { key: 'b473a1f78caf6d9837a7a571b087b67c8ec44d1b', src: this.booking.origin.Icon, alt: this.booking.origin.Label, class: "origin-icon" }), h("div", { key: '990b2ea70f39148332ab96192aab39abd033edd9' }, h("p", { key: '1946c58a6092c2d814e0a41894798d589721bba7', class: "p-0 m-0" }, formatBookingNumber(this.booking.booking_nbr)), !this.booking.is_direct && h("p", { key: '352b4d5355d6ca5787f9f61230f325dea6515849', class: "small p-0 m-0" }, formatBookingNumber(this.booking.channel_booking_nbr))), h("p", { key: 'c34634a970d8511f9af05e4903037f60c8878b79', class: "p-0 m-0" }, this.booking.guest.first_name, " ", this.booking.guest.last_name)));
    }
};
IrMComboboxBookingItem.style = irMComboboxBookingItemCss();

export { IrMComboboxBookingItem as ir_m_combobox_booking_item };
