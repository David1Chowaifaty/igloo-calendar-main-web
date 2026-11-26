import { a as app_store } from './app.store-015d88cc.js';
import { l as localizedWords } from './localization.store-f22786f9.js';
import { h as isBefore, f as formatAmount } from './utils-99122a32.js';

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
        return (_b = app_store.property.allowed_payment_methods.find(apm => apm.code === code)) !== null && _b !== void 0 ? _b : null;
    }
    getBookingActions(booking) {
        // const canView = booking.status.code !== '003';
        const canView = true;
        const canCancel = booking.status.code !== '003' && isBefore(new Date(), new Date(booking.from_date)) && !booking.is_requested_to_cancel;
        const canMakePayment = booking.status.code === '001' && app_store.property.allowed_payment_methods.some(paymentMethod => paymentMethod.is_payment_gateway);
        let makePaymentLabel = '';
        let formattedAmount = '';
        if (canMakePayment) {
            const prepayment_amount = booking.extras.find(e => e.key === 'prepayment_amount');
            if (prepayment_amount) {
                formattedAmount = formatAmount(prepayment_amount.value || 0, booking.currency.code);
                makePaymentLabel = localizedWords.entries.Lcz_PayToGuarantee.replace('%1', formattedAmount);
            }
        }
        return {
            cancel: { show: canCancel, label: localizedWords.entries.Lcz_CancelBooking },
            payment: { show: canMakePayment, label: makePaymentLabel, formattedAmount },
            view: { show: canView, label: localizedWords.entries.Lcz_BookingDetails },
        };
    }
}

export { BookingListingAppService as B };

//# sourceMappingURL=booking-listing.service-58a995e4.js.map