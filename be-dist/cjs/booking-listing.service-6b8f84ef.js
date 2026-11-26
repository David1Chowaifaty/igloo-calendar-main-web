'use strict';

const app_store = require('./app.store-2419b321.js');
const localization_store = require('./localization.store-cd636dda.js');
const utils = require('./utils-6b70fbd7.js');

class BookingListingAppService {
    detectPaymentOrigin(booking) {
        var _a, _b;
        console.log(booking.extras);
        if (!booking.extras) {
            return null;
        }
        const code = (_a = booking.extras.find(e => e.key === 'payment_code')) === null || _a === void 0 ? void 0 : _a.value;
        if (!code) {
            return null;
        }
        return (_b = app_store.app_store.property.allowed_payment_methods.find(apm => apm.code === code)) !== null && _b !== void 0 ? _b : null;
    }
    getBookingActions(booking) {
        // const canView = booking.status.code !== '003';
        const canView = true;
        const canCancel = booking.status.code !== '003' && utils.isBefore(new Date(), new Date(booking.from_date)) && !booking.is_requested_to_cancel;
        const canMakePayment = booking.status.code === '001' && app_store.app_store.property.allowed_payment_methods.some(paymentMethod => paymentMethod.is_payment_gateway);
        let makePaymentLabel = '';
        let formattedAmount = '';
        if (canMakePayment) {
            const prepayment_amount = booking.extras.find(e => e.key === 'prepayment_amount');
            if (prepayment_amount) {
                formattedAmount = utils.formatAmount(prepayment_amount.value || 0, booking.currency.code);
                makePaymentLabel = localization_store.localizedWords.entries.Lcz_PayToGuarantee.replace('%1', formattedAmount);
            }
        }
        return {
            cancel: { show: canCancel, label: localization_store.localizedWords.entries.Lcz_CancelBooking },
            payment: { show: canMakePayment, label: makePaymentLabel, formattedAmount },
            view: { show: canView, label: localization_store.localizedWords.entries.Lcz_BookingDetails },
        };
    }
}

exports.BookingListingAppService = BookingListingAppService;

//# sourceMappingURL=booking-listing.service-6b8f84ef.js.map