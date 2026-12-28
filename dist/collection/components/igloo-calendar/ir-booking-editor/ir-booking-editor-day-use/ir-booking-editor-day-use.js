import { Fragment, h } from "@stencil/core";
import booking_store, { setBookingDraft } from "../../../../stores/booking.store";
import calendar_data from "../../../../stores/calendar-data";
import { formatAmount } from "../../../../utils/utils";
import { DAY_USE_STATUS_ICON, formatDayUseStatusText, getDayUseUnitAvailability } from "../../../../utils/booking";
import { DayUseHoursSchema } from "../types";
import moment from "moment";
import { formatDate } from "../../../../utils/date/index";
import { t } from "../../../../services/locale/t";
/**
 * Owns the day-use-only parts of the booking editor form: the selected unit's summary
 * (date, room type, unit, price, same-day movement status) and the hours picker. Rendered
 * by `ir-booking-editor-form` only when `booking_store.bookingDraft.dayUse` is true.
 */
export class IrBookingEditorDayUse {
    isValidDayUseTime(value) {
        return DayUseHoursSchema.shape.from.safeParse(value).success;
    }
    getDayUseHour(value) {
        return this.isValidDayUseTime(value) ? Number(value.slice(0, 2)) : 0;
    }
    /** "to" can't start in an earlier hour than "from". The browser refuses to submit the form when it does. */
    getDayUseToMin(from) {
        return this.isValidDayUseTime(from) ? `${from.slice(0, 2)}:00` : '';
    }
    handleDayUseFromChange(from, dayUseHours) {
        const fromIsBeforeTo = this.isValidDayUseTime(from) && this.isValidDayUseTime(dayUseHours.to) && this.getDayUseHour(dayUseHours.to) < this.getDayUseHour(from);
        setBookingDraft({ dayUseHours: { from, to: fromIsBeforeTo ? '' : dayUseHours.to } });
    }
    getDayUseDuration(dayUseHours) {
        if (!this.isValidDayUseTime(dayUseHours.from) || !this.isValidDayUseTime(dayUseHours.to)) {
            return '';
        }
        const minutes = moment(dayUseHours.to, 'HH:mm').diff(moment(dayUseHours.from, 'HH:mm'), 'minutes');
        if (minutes <= 0) {
            return '';
        }
        const hours = Math.floor(minutes / 60);
        const remainingMinutes = minutes % 60;
        return [hours && `${hours}h`, remainingMinutes && `${remainingMinutes}m`].filter(Boolean).join(' ');
    }
    render() {
        const { dates, dayUseHours } = booking_store.bookingDraft;
        const { dayUseSelection } = booking_store;
        const { dayStatus, checkoutTime, checkinTime } = getDayUseUnitAvailability(dayUseSelection?.unit?.calendar_cell);
        const dayStatusIcon = dayStatus ? DAY_USE_STATUS_ICON[dayStatus] : null;
        return (h(Fragment, { key: '826adfbc4beb76ae92e425f97850986e1e71a17b' }, h("div", { key: '02849391f88ab53d1f2ca9989db3a4fa4f74515e', class: "booking-editor__header" }, h("span", { key: 'faa2985b1717b96e88bb82fc6eade02abd6d9cbe', class: "booking-editor__dates" }, formatDate(dates.checkIn, 'DD MMM YYYY')), h("div", { key: '19a16d740d34a09fdbd6032f9f0d96928f8394c4', class: "booking-editor__total" }, h("span", { key: '97fac60a9f9222d049929c67fd86f38a73832f8f', class: "booking-editor__total-label" }, dayUseSelection?.roomType?.name, " ", h("ir-unit-tag", { key: '15af9bdd491320d899131c3e8b754356333ab110', unit: dayUseSelection?.unit?.name })), ' ', h("span", { key: '3b7bf5ffce6fdc29f983feee2ad2d3cf4ace85fd', class: "booking-editor__total-amount" }, formatAmount(calendar_data.property.currency.symbol, dayUseSelection?.price ?? 0)), h("span", { key: '27e67bafb0003b4f9b08ebf445e9c969351b1239', style: { marginInlineStart: '0.5rem', padding: '0', fontSize: '0.75rem' } }, t('Lcz_IncludingTaxesAndFees', { fallback: 'Including taxes and fees' }))), dayStatus && dayStatusIcon && (h("span", { key: '98e105196cf033e9bcdef0f61143b41083cf6e32', class: "booking-editor__day-use-status" }, h("wa-icon", { key: 'c37cf26223070db5d7fa9309ccbf35bb59529c79', name: dayStatusIcon, class: `booking-editor__day-use-status-icon booking-editor__day-use-status-icon--${dayStatus}` }), formatDayUseStatusText(dayStatus, checkoutTime, checkinTime)))), h("section", { key: 'c1a0a7a8d88325ba8ebe5b30de9a19e5ab12aeba', class: "booking-editor__day-use-hours" }, h("div", { key: 'ad57bf021439539d0802a919a0895374c720a9cb', class: "booking-editor__day-use-hours-row" }, h("ir-validator", { key: '1bf9eb6a8651157268161987c65383a2e3dfc5ac', value: dayUseHours.from, schema: DayUseHoursSchema.shape.from }, h("wa-time-input", { key: '9a681bdea3182c5cd478f950ac55d61eaa756b49', size: "s", "hour-format": "24", dir: "ltr", label: t('Lcz_TimePeriod', { fallback: 'Time period' }), value: dayUseHours.from, oninput: e => this.handleDayUseFromChange(e.target.value, dayUseHours) })), h("wa-icon", { key: 'c9300e97f7c374cbe011986a73506217e854743c', class: "booking-editor__day-use-hours-connector ir-flip-rtl", name: "arrow-right" }), h("ir-validator", { key: 'dd995be2bc78cf278f04aa66abfd511dab954dc0', value: dayUseHours.to, schema: DayUseHoursSchema.shape.to }, h("wa-time-input", { key: '1de3d62f624354677c7362d3846708a26660c567', size: "s", "hour-format": "24", dir: "ltr", disabled: !this.isValidDayUseTime(dayUseHours.from), min: this.getDayUseToMin(dayUseHours.from), value: dayUseHours.to, oninput: e => setBookingDraft({ dayUseHours: { ...dayUseHours, to: e.target.value } }) })), this.getDayUseDuration(dayUseHours) && (h("span", { key: 'c171206f2105e0810ce56a09579fb5a205dc25f2', class: "booking-editor__day-use-duration booking-editor__day-use-hours-connector" }, t('Lcz_DurationColon', { fallback: 'Duration:' }), " ", this.getDayUseDuration(dayUseHours)))))));
    }
    static get is() { return "ir-booking-editor-day-use"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-booking-editor-day-use.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-booking-editor-day-use.css"]
        };
    }
}
