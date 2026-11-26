'use strict';

const app_store = require('./app.store-2419b321.js');
const utils = require('./utils-6b70fbd7.js');
const localization_store = require('./localization.store-cd636dda.js');
const property_service = require('./property.service-3685d0ea.js');
const moment = require('./moment-3a330134.js');

/**
 * The {@link isSameDay} function options.
 */

/**
 * @name isSameDay
 * @category Day Helpers
 * @summary Are the given dates in the same day (and year and month)?
 *
 * @description
 * Are the given dates in the same day (and year and month)?
 *
 * @param laterDate - The first date to check
 * @param earlierDate - The second date to check
 * @param options - An object with options
 *
 * @returns The dates are in the same day (and year and month)
 *
 * @example
 * // Are 4 September 06:00:00 and 4 September 18:00:00 in the same day?
 * const result = isSameDay(new Date(2014, 8, 4, 6, 0), new Date(2014, 8, 4, 18, 0))
 * //=> true
 *
 * @example
 * // Are 4 September and 4 October in the same day?
 * const result = isSameDay(new Date(2014, 8, 4), new Date(2014, 9, 4))
 * //=> false
 *
 * @example
 * // Are 4 September, 2014 and 4 September, 2015 in the same day?
 * const result = isSameDay(new Date(2014, 8, 4), new Date(2015, 8, 4))
 * //=> false
 */
function isSameDay(laterDate, earlierDate, options) {
  const [dateLeft_, dateRight_] = moment.normalizeDates(
    options?.in,
    laterDate,
    earlierDate,
  );
  return +moment.startOfDay(dateLeft_) === +moment.startOfDay(dateRight_);
}

/**
 * The {@link parseISO} function options.
 */

/**
 * @name parseISO
 * @category Common Helpers
 * @summary Parse ISO string
 *
 * @description
 * Parse the given string in ISO 8601 format and return an instance of Date.
 *
 * Function accepts complete ISO 8601 formats as well as partial implementations.
 * ISO 8601: http://en.wikipedia.org/wiki/ISO_8601
 *
 * If the argument isn't a string, the function cannot parse the string or
 * the values are invalid, it returns Invalid Date.
 *
 * @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
 * @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
 *
 * @param argument - The value to convert
 * @param options - An object with options
 *
 * @returns The parsed date in the local time zone
 *
 * @example
 * // Convert string '2014-02-11T11:30:30' to date:
 * const result = parseISO('2014-02-11T11:30:30')
 * //=> Tue Feb 11 2014 11:30:30
 *
 * @example
 * // Convert string '+02014101' to date,
 * // if the additional number of digits in the extended year format is 1:
 * const result = parseISO('+02014101', { additionalDigits: 1 })
 * //=> Fri Apr 11 2014 00:00:00
 */
function parseISO(argument, options) {
  const invalidDate = () => utils.constructFrom(options?.in, NaN);

  const additionalDigits = options?.additionalDigits ?? 2;
  const dateStrings = splitDateString(argument);

  let date;
  if (dateStrings.date) {
    const parseYearResult = parseYear(dateStrings.date, additionalDigits);
    date = parseDate(parseYearResult.restDateString, parseYearResult.year);
  }

  if (!date || isNaN(+date)) return invalidDate();

  const timestamp = +date;
  let time = 0;
  let offset;

  if (dateStrings.time) {
    time = parseTime(dateStrings.time);
    if (isNaN(time)) return invalidDate();
  }

  if (dateStrings.timezone) {
    offset = parseTimezone(dateStrings.timezone);
    if (isNaN(offset)) return invalidDate();
  } else {
    const tmpDate = new Date(timestamp + time);
    const result = utils.toDate(0, options?.in);
    result.setFullYear(
      tmpDate.getUTCFullYear(),
      tmpDate.getUTCMonth(),
      tmpDate.getUTCDate(),
    );
    result.setHours(
      tmpDate.getUTCHours(),
      tmpDate.getUTCMinutes(),
      tmpDate.getUTCSeconds(),
      tmpDate.getUTCMilliseconds(),
    );
    return result;
  }

  return utils.toDate(timestamp + time + offset, options?.in);
}

const patterns = {
  dateTimeDelimiter: /[T ]/,
  timeZoneDelimiter: /[Z ]/i,
  timezone: /([Z+-].*)$/,
};

const dateRegex =
  /^-?(?:(\d{3})|(\d{2})(?:-?(\d{2}))?|W(\d{2})(?:-?(\d{1}))?|)$/;
const timeRegex =
  /^(\d{2}(?:[.,]\d*)?)(?::?(\d{2}(?:[.,]\d*)?))?(?::?(\d{2}(?:[.,]\d*)?))?$/;
const timezoneRegex = /^([+-])(\d{2})(?::?(\d{2}))?$/;

function splitDateString(dateString) {
  const dateStrings = {};
  const array = dateString.split(patterns.dateTimeDelimiter);
  let timeString;

  // The regex match should only return at maximum two array elements.
  // [date], [time], or [date, time].
  if (array.length > 2) {
    return dateStrings;
  }

  if (/:/.test(array[0])) {
    timeString = array[0];
  } else {
    dateStrings.date = array[0];
    timeString = array[1];
    if (patterns.timeZoneDelimiter.test(dateStrings.date)) {
      dateStrings.date = dateString.split(patterns.timeZoneDelimiter)[0];
      timeString = dateString.substr(
        dateStrings.date.length,
        dateString.length,
      );
    }
  }

  if (timeString) {
    const token = patterns.timezone.exec(timeString);
    if (token) {
      dateStrings.time = timeString.replace(token[1], "");
      dateStrings.timezone = token[1];
    } else {
      dateStrings.time = timeString;
    }
  }

  return dateStrings;
}

function parseYear(dateString, additionalDigits) {
  const regex = new RegExp(
    "^(?:(\\d{4}|[+-]\\d{" +
      (4 + additionalDigits) +
      "})|(\\d{2}|[+-]\\d{" +
      (2 + additionalDigits) +
      "})$)",
  );

  const captures = dateString.match(regex);
  // Invalid ISO-formatted year
  if (!captures) return { year: NaN, restDateString: "" };

  const year = captures[1] ? parseInt(captures[1]) : null;
  const century = captures[2] ? parseInt(captures[2]) : null;

  // either year or century is null, not both
  return {
    year: century === null ? year : century * 100,
    restDateString: dateString.slice((captures[1] || captures[2]).length),
  };
}

function parseDate(dateString, year) {
  // Invalid ISO-formatted year
  if (year === null) return new Date(NaN);

  const captures = dateString.match(dateRegex);
  // Invalid ISO-formatted string
  if (!captures) return new Date(NaN);

  const isWeekDate = !!captures[4];
  const dayOfYear = parseDateUnit(captures[1]);
  const month = parseDateUnit(captures[2]) - 1;
  const day = parseDateUnit(captures[3]);
  const week = parseDateUnit(captures[4]);
  const dayOfWeek = parseDateUnit(captures[5]) - 1;

  if (isWeekDate) {
    if (!validateWeekDate(year, week, dayOfWeek)) {
      return new Date(NaN);
    }
    return dayOfISOWeekYear(year, week, dayOfWeek);
  } else {
    const date = new Date(0);
    if (
      !validateDate(year, month, day) ||
      !validateDayOfYearDate(year, dayOfYear)
    ) {
      return new Date(NaN);
    }
    date.setUTCFullYear(year, month, Math.max(dayOfYear, day));
    return date;
  }
}

function parseDateUnit(value) {
  return value ? parseInt(value) : 1;
}

function parseTime(timeString) {
  const captures = timeString.match(timeRegex);
  if (!captures) return NaN; // Invalid ISO-formatted time

  const hours = parseTimeUnit(captures[1]);
  const minutes = parseTimeUnit(captures[2]);
  const seconds = parseTimeUnit(captures[3]);

  if (!validateTime(hours, minutes, seconds)) {
    return NaN;
  }

  return (
    hours * utils.millisecondsInHour + minutes * utils.millisecondsInMinute + seconds * 1000
  );
}

function parseTimeUnit(value) {
  return (value && parseFloat(value.replace(",", "."))) || 0;
}

function parseTimezone(timezoneString) {
  if (timezoneString === "Z") return 0;

  const captures = timezoneString.match(timezoneRegex);
  if (!captures) return 0;

  const sign = captures[1] === "+" ? -1 : 1;
  const hours = parseInt(captures[2]);
  const minutes = (captures[3] && parseInt(captures[3])) || 0;

  if (!validateTimezone(hours, minutes)) {
    return NaN;
  }

  return sign * (hours * utils.millisecondsInHour + minutes * utils.millisecondsInMinute);
}

function dayOfISOWeekYear(isoWeekYear, week, day) {
  const date = new Date(0);
  date.setUTCFullYear(isoWeekYear, 0, 4);
  const fourthOfJanuaryDay = date.getUTCDay() || 7;
  const diff = (week - 1) * 7 + day + 1 - fourthOfJanuaryDay;
  date.setUTCDate(date.getUTCDate() + diff);
  return date;
}

// Validation functions

// February is null to handle the leap year (using ||)
const daysInMonths = [31, null, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

function isLeapYearIndex(year) {
  return year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);
}

function validateDate(year, month, date) {
  return (
    month >= 0 &&
    month <= 11 &&
    date >= 1 &&
    date <= (daysInMonths[month] || (isLeapYearIndex(year) ? 29 : 28))
  );
}

function validateDayOfYearDate(year, dayOfYear) {
  return dayOfYear >= 1 && dayOfYear <= (isLeapYearIndex(year) ? 366 : 365);
}

function validateWeekDate(_year, week, day) {
  return week >= 1 && week <= 53 && day >= 0 && day <= 6;
}

function validateTime(hours, minutes, seconds) {
  if (hours === 24) {
    return minutes === 0 && seconds === 0;
  }

  return (
    seconds >= 0 &&
    seconds < 60 &&
    minutes >= 0 &&
    minutes < 60 &&
    hours >= 0 &&
    hours < 25
  );
}

function validateTimezone(_hours, minutes) {
  return minutes >= 0 && minutes <= 59;
}

class PaymentService {
    async getExposedCancellationDueAmount(params) {
        const { data } = await property_service.axios.post(`/Get_Exposed_Cancelation_Due_Amount`, Object.assign({}, params));
        if (data['ExceptionMsg'] !== '') {
            throw new Error(data.ExceptionMsg);
        }
        const res = data['My_Result'];
        return res;
    }
    /**
     * Returns the overdue bracket the booking is currently in, evaluated in the hotel's time.
     *
     * The current bracket is the overdue entry with the latest `due_on` that is at or before now.
     * Its `amount` is the total owed in that bracket, so earlier brackets are not added to it.
     *
     * @param {IExposedCancellationDueAmount[]} dueAmounts - Result of `getExposedCancellationDueAmount`.
     * @returns {IExposedCancellationDueAmount | null} The current overdue bracket, or `null` when none has started yet.
     */
    getCurrentOverdueBracket(dueAmounts) {
        var _a, _b, _c, _d;
        const offsetInMinutes = ((_d = (_b = (_a = app_store.app_store.property.city) === null || _a === void 0 ? void 0 : _a.gmt_offset) !== null && _b !== void 0 ? _b : (_c = app_store.app_store.property.country) === null || _c === void 0 ? void 0 : _c.gmt_offset) !== null && _d !== void 0 ? _d : 0) * 60;
        const now = moment.hooks().utcOffset(offsetInMinutes);
        let currentBracket = null;
        let currentBracketStart = null;
        for (const dueAmount of dueAmounts !== null && dueAmounts !== void 0 ? dueAmounts : []) {
            if (dueAmount.type !== 'overdue') {
                continue;
            }
            // due_on carries no timezone: it is a wall-clock time at the hotel
            const start = moment.hooks.utc(dueAmount.due_on, 'MM/DD/YYYY hh:mm:ss A').utcOffset(offsetInMinutes, true);
            if (start.isSameOrBefore(now) && (!currentBracketStart || start.isAfter(currentBracketStart))) {
                currentBracket = dueAmount;
                currentBracketStart = start;
            }
        }
        return currentBracket;
    }
    async GeneratePaymentCaller({ token, params, onRedirect, onScriptRun, }) {
        const { data } = await property_service.axios.post('/Generate_Payment_Caller', Object.assign(Object.assign({}, params), { callback_url: utils.generateCheckoutUrl(app_store.app_store.property.perma_link) }), { headers: { Authorization: token } });
        if (data['ExceptionMsg'] !== '') {
            throw new Error(data.ExceptionMsg);
        }
        const res = data['My_Result'];
        if (res.type === 1) {
            onRedirect(res.caller);
        }
        else {
            onScriptRun(res.caller);
        }
        return res;
    }
    async requestBookingCancellation(booking_nbr) {
        // const { data } = await axios.post(`/Request_Booking_Cancelation`, { BOOK_NBR: booking_nbr });
        // if (data['ExceptionMsg'] !== '') {
        //   throw new Error(data.ExceptionMsg);
        // }
        // return data['My_Result'];
        const { data } = await property_service.axios.post(`/Change_Exposed_Booking_Status`, {
            book_nbr: booking_nbr,
            status: 'CANC_RA',
        });
        if (data['ExceptionMsg'] !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data['My_Result'];
    }
    async GetExposedApplicablePolicies({ params, book_date, }) {
        const { data } = await property_service.axios.post(`/Get_Exposed_Applicable_Policies`, params);
        if (data['ExceptionMsg'] !== '') {
            throw new Error(data.ExceptionMsg);
        }
        const result = data['My_Result'];
        return { data: result, amount: this.processApplicablePolicies(result, book_date).amount, room_type_id: params.room_type_id, rate_plan_id: params.rate_plan_id };
    }
    processApplicablePolicies(policies, book_date) {
        var _a, _b, _c, _d;
        const guaranteeAmount = ((_b = (_a = policies.find(po => po.type === 'guarantee')) === null || _a === void 0 ? void 0 : _a.brackets[0]) === null || _b === void 0 ? void 0 : _b.gross_amount) || 0;
        let cancellation = policies.find(po => { var _a; return po.type === 'cancelation' && ((_a = po === null || po === void 0 ? void 0 : po.brackets) === null || _a === void 0 ? void 0 : _a.some(b => utils.isBefore(new Date(b.due_on), book_date) || isSameDay(new Date(b.due_on), book_date))); });
        if (cancellation) {
            const cancellationAmount = (_d = (_c = cancellation.brackets.find(b => utils.isBefore(new Date(b.due_on), book_date) || isSameDay(new Date(b.due_on), book_date))) === null || _c === void 0 ? void 0 : _c.gross_amount) !== null && _d !== void 0 ? _d : null;
            return { amount: cancellationAmount > guaranteeAmount ? cancellationAmount : guaranteeAmount };
        }
        return { amount: guaranteeAmount };
    }
    /**
     * Determines whether the current time falls within a "free cancellation" bracket.
     *
     * The method identifies which cancellation bracket (based on `due_on` date)
     * the current time is within. A bracket is defined by a start date (`due_on`)
     * and ends at the start of the next bracket (or continues indefinitely if it's the last one).
     *
     * If the current bracket has an `amount` or `gross_amount` equal to `0`,
     * the booking is considered to be in the free cancellation period.
     *
     * @param {IExposedApplicablePolicies[]} policies - List of applicable policies containing cancellation brackets.
     * @returns {boolean} Returns `true` if currently in a free cancellation bracket (amount = 0), otherwise `false`.
     *
     * @example
     * const isFree = paymentService.checkFreeCancellationZone(policies);
     * if (isFree) {
     *   console.log('You are within the free cancellation period.');
     * }
     */
    checkFreeCancellationZone(policies) {
        var _a;
        const cancellationPolicies = policies === null || policies === void 0 ? void 0 : policies.find(p => p.type === 'cancelation');
        if (!cancellationPolicies || !Array.isArray(cancellationPolicies.brackets) || cancellationPolicies.brackets.length === 0) {
            return false;
        }
        const now = moment.hooks();
        // Ensure brackets are in ascending order by start date
        const brackets = [...cancellationPolicies.brackets].sort((a, b) => moment.hooks(a.due_on, 'YYYY-MM-DD').valueOf() - moment.hooks(b.due_on, 'YYYY-MM-DD').valueOf());
        // Find the bracket where: start <= now < nextStart (or open-ended if last)
        let currentBracket = null;
        for (let i = 0; i < brackets.length; i++) {
            const start = moment.hooks(brackets[i].due_on, 'YYYY-MM-DD');
            const nextStart = i < brackets.length - 1 ? moment.hooks(brackets[i + 1].due_on, 'YYYY-MM-DD') : null;
            if (now.isSameOrAfter(start) && (nextStart === null || now.isBefore(nextStart))) {
                currentBracket = brackets[i];
                break;
            }
        }
        if (!currentBracket) {
            // now is before the first bracket's start; by definition we're not inside any bracket
            return true;
        }
        const amt = (_a = currentBracket.gross_amount) !== null && _a !== void 0 ? _a : 0;
        return Number(amt) === 0;
    }
    getCancellationMessage(applicablePolicies, showCancellation = false, includeGuarantee = true) {
        var _a, _b;
        const cancellationMessage = (_a = applicablePolicies.find(t => t.type === 'cancelation')) === null || _a === void 0 ? void 0 : _a.combined_statement;
        let message = cancellationMessage ? `${showCancellation ? `<b><u>${localization_store.localizedWords.entries.Lcz_Cancelation}: </u></b>` : ''}${cancellationMessage}<br/>` : '<span></span>';
        if (includeGuarantee) {
            const guaranteeMessage = (_b = applicablePolicies.find(t => t.type === 'guarantee')) === null || _b === void 0 ? void 0 : _b.combined_statement;
            if (guaranteeMessage) {
                message += `${showCancellation ? `<b><u>${localization_store.localizedWords.entries.Lcz_Guarantee}: </u></b>` : ''}${guaranteeMessage}<br/>`;
            }
        }
        return {
            message,
            data: applicablePolicies,
        };
    }
    async fetchCancellationMessage(params) {
        var _a, _b;
        let applicablePolicies;
        if ('data' in params && params.data) {
            applicablePolicies = params.data;
        }
        else {
            const { id, roomTypeId, bookingNbr = (_a = utils.booking_store.fictus_booking_nbr) === null || _a === void 0 ? void 0 : _a.nbr } = params;
            const result = await this.GetExposedApplicablePolicies({
                book_date: new Date(),
                params: {
                    booking_nbr: bookingNbr,
                    currency_id: app_store.app_store.currencies.find(c => c.code.toLowerCase() === (app_store.app_store.userPreferences.currency_id.toLowerCase() || 'usd')).id,
                    language: app_store.app_store.userPreferences.language_id,
                    property_id: app_store.app_store.app_data.property_id,
                    rate_plan_id: id,
                    room_type_id: roomTypeId,
                },
            });
            applicablePolicies = result.data;
        }
        const message = (_b = applicablePolicies.find(t => t.type === 'cancelation')) === null || _b === void 0 ? void 0 : _b.combined_statement;
        return { message: message ? `${params.showCancelation ? '<b><u>Cancellation: </u></b>' : ''}${message}<br/>` : '<span></span>', data: applicablePolicies };
    }
    async getBookingPrepaymentAmount(booking) {
        var _a, _b;
        const list = this.setUpBooking(booking);
        let requests = await Promise.all(list.map(l => this.GetExposedApplicablePolicies({
            book_date: new Date(booking.booked_on.date),
            params: {
                booking_nbr: l.booking_nbr,
                currency_id: booking.currency.id,
                language: app_store.app_store.userPreferences.language_id,
                rate_plan_id: l.ratePlanId,
                room_type_id: l.roomTypeId,
                property_id: app_store.app_store.property.id,
            },
        })));
        const cancelation_message = (_a = requests[0].data.find(t => t.type === 'cancelation')) === null || _a === void 0 ? void 0 : _a.combined_statement;
        const guarantee_message = (_b = requests[0].data.find(t => t.type === 'guarantee')) === null || _b === void 0 ? void 0 : _b.combined_statement;
        const cancelation_policies = requests
            .map((r, idx) => {
            const c_data = r.data.find(f => f.type === 'cancelation');
            const { rp_name, rt_name } = list[idx];
            if (c_data) {
                return { statement: c_data.combined_statement, rp_name, rt_name };
            }
            return null;
        })
            .filter(f => f !== null);
        return { amount: requests.reduce((prev, curr) => prev + curr.amount, 0), cancelation_message, guarantee_message, cancelation_policies };
    }
    setUpBooking(booking) {
        let list = [];
        booking.rooms.map(r => list.push({ booking_nbr: booking.booking_nbr, ratePlanId: r.rateplan.id, roomTypeId: r.roomtype.id, rp_name: r.rateplan.name, rt_name: r.roomtype.name }));
        return list;
    }
    findClosestDate(data) {
        let closestDateObj = null;
        for (const item of data) {
            const currentDueDate = parseISO(item.due_on);
            if (!closestDateObj || utils.isBefore(currentDueDate, parseISO(closestDateObj.due_on))) {
                closestDateObj = item;
            }
        }
        return closestDateObj;
    }
}

exports.PaymentService = PaymentService;
exports.isSameDay = isSameDay;
exports.parseISO = parseISO;

//# sourceMappingURL=payment.service-b47ab055.js.map