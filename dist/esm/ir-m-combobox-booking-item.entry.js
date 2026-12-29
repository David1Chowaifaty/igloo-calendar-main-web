import { r as registerInstance, h, H as Host } from './index-Bo8aZu4-.js';
import { a as formatBookingNumber } from './number-Do2XE51w.js';
import './ir-date-_fYzvoYk.js';
import './locales.store-dGO-4cZS.js';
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
        return (h(Host, { key: '7d8693d4665c70f9855b5cc7e37b00af03c49a38', class: "pe-1" }, h("img", { key: '672f7b1d2c5fdfe5b5126de7a387a13d5d39a327', src: this.booking.origin.Icon, alt: this.booking.origin.Label, class: "origin-icon" }), h("div", { key: 'ea07b33d424194caba45dcffb4dab039c7fdfdd0' }, h("p", { key: '6087870de3f532ec7c25c84ab3b98d9d7157bb7e', class: "p-0 m-0" }, formatBookingNumber(this.booking.booking_nbr)), !this.booking.is_direct && h("p", { key: '642f1f4a97b01f3a53e56036fba3b94b067a0f6e', class: "small p-0 m-0" }, formatBookingNumber(this.booking.channel_booking_nbr))), h("p", { key: '64dd2204f35f414828b98ff9f463aca44389bbd3', class: "p-0 m-0" }, this.booking.guest.first_name, " ", this.booking.guest.last_name)));
    }
};
IrMComboboxBookingItem.style = irMComboboxBookingItemCss();

export { IrMComboboxBookingItem as ir_m_combobox_booking_item };
