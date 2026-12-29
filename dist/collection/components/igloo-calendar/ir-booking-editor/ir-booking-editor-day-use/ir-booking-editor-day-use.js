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
        return (h(Fragment, { key: '07126dc64fc7163f99652533986e5da260610bf5' }, h("div", { key: '361445e45042cdd29cc41765e451d1398949bdf1', class: "booking-editor__header" }, h("span", { key: 'ced585621ff092f941e86a2860b937e77b8d827b', class: "booking-editor__dates" }, formatDate(dates.checkIn, 'DD MMM YYYY')), h("div", { key: 'a0825f39134c8c3526b703e7bb2e842e88d1613d', class: "booking-editor__total" }, h("span", { key: 'cfbe8570660ae614486db656c1714af42ec50184', class: "booking-editor__total-label" }, dayUseSelection?.roomType?.name, " ", h("ir-unit-tag", { key: '37d2881260eafa1f6f053f962b6a02d63a7e0e47', unit: dayUseSelection?.unit?.name })), ' ', h("span", { key: 'c36c7edd421e4b83a0df454643834a3c023b80b7', class: "booking-editor__total-amount" }, formatAmount(calendar_data.property.currency.symbol, dayUseSelection?.price ?? 0)), h("span", { key: 'b53daeef568b081e43ffeb466ac3fc60907fcd41', style: { marginInlineStart: '0.5rem', padding: '0', fontSize: '0.75rem' } }, t('Lcz_IncludingTaxesAndFees', { fallback: 'Including taxes and fees' }))), dayStatus && dayStatusIcon && (h("span", { key: '4e5d5e95923d8d1318ae19e7a4a4e99c0a538c56', class: "booking-editor__day-use-status" }, h("wa-icon", { key: '2fc0a1eb5a2a77bf33ca5c0ea5c09fabf3a36b09', name: dayStatusIcon, class: `booking-editor__day-use-status-icon booking-editor__day-use-status-icon--${dayStatus}` }), formatDayUseStatusText(dayStatus, checkoutTime, checkinTime)))), h("section", { key: 'ca3f0cf795b65d9d5d420038e44ff4696a82c329', class: "booking-editor__day-use-hours" }, h("div", { key: '443b6334b807bf13f866febc48c8096c9f30d4a2', class: "booking-editor__day-use-hours-row" }, h("ir-validator", { key: 'a4fa6454eaaebdba3775a8156b6a53b4ca34a282', value: dayUseHours.from, schema: DayUseHoursSchema.shape.from }, h("wa-time-input", { key: 'c1383c69ca0ccbc4fa87344c04f0341f7aa63242', size: "s", "hour-format": "24", dir: "ltr", label: t('Lcz_TimePeriod', { fallback: 'Time period' }), value: dayUseHours.from, oninput: e => this.handleDayUseFromChange(e.target.value, dayUseHours) })), h("wa-icon", { key: 'a9f4020929d2ef9f60d4a5d2f8e93c047d5730a0', class: "booking-editor__day-use-hours-connector ir-flip-rtl", name: "arrow-right" }), h("ir-validator", { key: '2419d2e0e86d623f90b232c54634cf1536ad2e95', value: dayUseHours.to, schema: DayUseHoursSchema.shape.to }, h("wa-time-input", { key: 'f4ac11e665735bf92663f1506b7b10267c637311', size: "s", "hour-format": "24", dir: "ltr", disabled: !this.isValidDayUseTime(dayUseHours.from), min: this.getDayUseToMin(dayUseHours.from), value: dayUseHours.to, oninput: e => setBookingDraft({ dayUseHours: { ...dayUseHours, to: e.target.value } }) })), this.getDayUseDuration(dayUseHours) && (h("span", { key: '15181ee6d98a87ef04aff045b93558999cff0fb2', class: "booking-editor__day-use-duration booking-editor__day-use-hours-connector" }, t('Lcz_DurationColon', { fallback: 'Duration:' }), " ", this.getDayUseDuration(dayUseHours)))))));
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
