'use strict';

var index = require('./index-DHtMR1k2.js');
var index$1 = require('./index-B_VbC2V5.js');
var payment_service = require('./payment.service-CGBWAElK.js');
var moment = require('./moment-CdViwxPQ.js');
var number = require('./number-CWfTdHj1.js');
var t = require('./t-DoQbzPaU.js');
var utils = require('./utils-J4Rjh-X5.js');
require('./locales.store-CDGGdQYn.js');
require('./commonSchemas-CiDP0A_z.js');
require('./index-CLqkDPTC.js');
require('./locale.controller-GX52Bkc5.js');
require('./language-injector-BAyhgjk2.js');
require('./axios-EresIryl.js');
require('./_commonjsHelpers-BJu3ubxk.js');
require('./language-observer-DKp37LIu.js');
require('./utils-3PF0V9Qb.js');
require('./calendar-data-CSznH-WR.js');
require('./booking.dto-CoE7ybFw.js');
require('./type-CGs9vIqN.js');
require('./ir-date-DcgU6GRB.js');
require('./calendar-dates-BxDGM1ix.js');
require('./IBooking-BT0vyd3Z.js');

const irListingModalCss = () => `.backdropModal.sc-ir-listing-modal{background-color:rgba(0, 0, 0, 0.5);z-index:1000;position:fixed;top:0;inset-inline-start:0;height:100vh;width:100%;opacity:0;transition:opacity 0.3s ease-in-out;pointer-events:none}.backdropModal.active.sc-ir-listing-modal{cursor:pointer;opacity:1 !important;pointer-events:all}.ir-modal[data-state='opened'].sc-ir-listing-modal{opacity:1;visibility:visible;pointer-events:all;transition:all 0.3s ease-in-out}.ir-alert-content.sc-ir-listing-modal{padding:10px;background:white;border-radius:5px}.modal.sc-ir-listing-modal{z-index:1001 !important}.modal-dialog.sc-ir-listing-modal{height:100vh;display:flex;align-items:center}.ir-alert-footer.sc-ir-listing-modal{gap:10px}.exit-icon.sc-ir-listing-modal{position:absolute;inset-inline-end:10px;top:5px;margin:0}.ir-modal.sc-ir-listing-modal{position:fixed;top:50%;left:50%;transform:translate(-50%, -50%);z-index:1050;width:90%;max-width:32rem;overflow:hidden;outline:0;opacity:0;transition:transform 0.3s ease-in-out,     opacity 0.3s ease-in-out,     visibility 0.3s ease-in-out;visibility:hidden;pointer-events:none}.ir-modal.active.sc-ir-listing-modal{opacity:1;transform:translate(-50%, 0);visibility:visible;pointer-events:all;transition:all 0.3s ease-in-out}.ir-text-start.sc-ir-listing-modal{text-align:start}`;

const IrListingModal = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.modalClosed = index.createEvent(this, "modalClosed", 7);
        this.resetData = index.createEvent(this, "resetData", 7);
    }
    modalTitle;
    editBooking;
    paymentEntries;
    isOpen = false;
    deletionStage = 2;
    selectedDesignation;
    loadingBtn = null;
    bookingListingsService = new index$1.BookingListingService();
    paymentService = new payment_service.PaymentService();
    componentWillLoad() {
        this.selectedDesignation = this.paymentEntries.methods[0];
    }
    modalClosed;
    resetData;
    async closeModal() {
        this.isOpen = false;
        // this.deletionStage = 1;
        this.selectedDesignation = this.paymentEntries.methods[0];
        this.modalClosed.emit(null);
    }
    async openModal() {
        this.isOpen = true;
    }
    filterBookings() {
        index$1.booking_listing.bookings = index$1.booking_listing.bookings.filter(booking => booking.booking_nbr !== this.editBooking.booking.booking_nbr);
    }
    async btnClickHandler(event) {
        let target = event.target;
        let name = target.name;
        try {
            if (name === 'confirm') {
                this.loadingBtn = 'confirm';
                if (this.editBooking.cause === 'payment') {
                    const paymentType = this.paymentEntries.types.find(pt => pt.CODE_NAME === (this.editBooking.booking.financial.due_amount < 0 ? '010' : '001'));
                    await this.paymentService.AddPayment({
                        amount: ['003', '004'].includes(this.editBooking.booking.status.code)
                            ? Math.abs(this.editBooking.booking.financial.cancelation_penality_as_if_today)
                            : this.editBooking.booking.financial.due_amount,
                        currency: this.editBooking.booking.currency,
                        date: moment.hooks().format('YYYY-MM-DD'),
                        designation: this.selectedDesignation.CODE_VALUE_EN,
                        payment_method: {
                            code: this.selectedDesignation.CODE_NAME,
                            description: this.selectedDesignation.CODE_VALUE_EN,
                            operation: this.selectedDesignation.NOTES,
                        },
                        payment_type: {
                            code: paymentType.CODE_NAME,
                            description: paymentType.CODE_VALUE_EN,
                            operation: paymentType.NOTES,
                        },
                        id: -1,
                        reference: '',
                    }, this.editBooking.booking.booking_nbr);
                    this.resetData.emit(this.editBooking.booking.booking_nbr);
                    // this.closeModal();
                }
                else {
                    if (this.deletionStage === 2) {
                        // this.loadingBtn = 'recover_and_delete';
                        await this.bookingListingsService.removeExposedBooking({ booking_nbr: this.editBooking.booking.booking_nbr, is_to_revover: true });
                        this.filterBookings();
                    }
                    // if (this.deletionStage === 1) {
                    //   this.deletionStage = 2;
                    // }
                }
            }
            if (name === 'cancel') {
                // if (this.deletionStage === 2) {
                //   this.loadingBtn = 'just_delete';
                //   await this.bookingListingsService.removeExposedBooking({ booking_nbr: this.editBooking.booking.booking_nbr, is_to_revover: false });
                //   this.filterBookings();
                // } else {
                //   this.closeModal();
                // }
                this.closeModal();
            }
        }
        catch (error) {
            console.error(error);
        }
        finally {
            if (this.loadingBtn) {
                this.loadingBtn = null;
                this.closeModal();
            }
        }
    }
    renderTitle() {
        if (this.editBooking.cause === 'payment') {
            return t.t('Lcz_MarkBookingAsPaid', { params: [this.editBooking.booking.booking_nbr] });
        }
        else {
            // if (this.deletionStage === 1) {
            //   return t('Lcz_SureYouWantToDeleteBookingNbr') + this.editBooking?.booking.booking_nbr;
            // }
            // return t('Lcz_WantToRecoverAllotment');
            return t.t('Lcz_SureYouWantToDeleteBookingNbr') + number.formatBookingNumber(this.editBooking?.booking.booking_nbr);
        }
    }
    renderConfirmationTitle() {
        // if (this.deletionStage === 2) {
        //   return t('Lcz_RecoverAndDelete');
        // }
        return t.t('Lcz_Confirm', { fallback: 'Confirm' });
    }
    renderCancellationTitle() {
        // if (this.deletionStage === 2) {
        //   return t('Lcz_JustDelete');
        // }
        return t.t('Lcz_Cancel', { fallback: 'Cancel' });
    }
    handleDropdownChange(e) {
        e.stopImmediatePropagation();
        e.stopPropagation();
        const value = e.detail.toString();
        console.log(value);
        const payment_method = this.paymentEntries.methods.find(pt => pt.CODE_NAME === value);
        if (!payment_method) {
            console.warn(`Invalid payment method ${e.detail}`);
            return;
        }
        this.selectedDesignation = payment_method;
    }
    render() {
        if (!this.editBooking) {
            return null;
        }
        return [
            index.h("div", { class: `backdropModal ${this.isOpen ? 'active' : ''}`, onClick: () => {
                    if (this.editBooking.cause === 'delete') {
                        return;
                    }
                    this.closeModal();
                } }),
            index.h("div", { "data-state": this.isOpen ? 'opened' : 'closed', class: `ir-modal`, tabindex: "-1" }, this.isOpen && (index.h("div", { class: `ir-alert-content p-2` }, index.h("div", { class: `ir-alert-header align-items-center border-0 py-0 m-0 ` }, index.h("p", { class: "p-0 my-0 mb-1" }, this.renderTitle()), index.h("ir-icon", { class: "exit-icon", style: { cursor: 'pointer' }, onClick: () => {
                    this.closeModal();
                } }, index.h("svg", { slot: "icon", xmlns: "http://www.w3.org/2000/svg", height: "14", width: "10.5", viewBox: "0 0 384 512" }, index.h("path", { fill: "currentColor", d: "M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z" })))), index.h("div", { class: "modal-body ir-text-start p-0 mb-2" }, this.editBooking.cause === 'payment' ? (index.h("ir-select", { selectedValue: this.selectedDesignation?.CODE_NAME, onSelectChange: this.handleDropdownChange.bind(this), showFirstOption: false, data: this.paymentEntries.methods?.map(m => ({
                    value: m.CODE_NAME,
                    text: utils.getSetupEntryLabel(m),
                })) })) : null), index.h("div", { class: `ir-alert-footer border-0 d-flex justify-content-end` }, index.h("ir-button", { isLoading: this.loadingBtn === 'just_delete', btn_color: 'secondary', btn_block: true, text: this.renderCancellationTitle(), name: 'cancel' }), index.h("ir-button", { isLoading: this.loadingBtn === 'confirm',
                // isLoading={this.loadingBtn === 'recover_and_delete'}
                btn_color: 'primary', btn_block: true, text: this.renderConfirmationTitle(), name: 'confirm' }))))),
        ];
    }
};
IrListingModal.style = irListingModalCss();

exports.ir_listing_modal = IrListingModal;
