import { f as formatDate, d as formatTime } from './ir-date-XXNYhmSL.js';
import './moment-Mki5YqAR.js';
import { i as isAlpha } from './utils-D-dlFcfS.js';

/** Month name (3 letters), day, year — localized, and Hijri when that preference is active. */
const _formatDate = (date) => formatDate(date, 'MMM DD, YYYY');
/** Day number/month number plus the weekday name. */
const _getDay = (date) => formatDate(date, 'DD/MM ddd');
/**
 * Formats an hour/minute pair, honouring the platform's 12h/24h preference. Builds a real `Date`
 * rather than parsing `'9:5'` as a date string, which moment's loose parser handles unreliably.
 */
const _formatTime = (hour, minute) => {
    const date = new Date();
    date.setHours(Number(hour) || 0, Number(minute) || 0, 0, 0);
    return formatTime(date);
};
/**
 * Base URL of the booking printing screen (mode and other params get appended). Alpha pages
 * (`window.environment === 'alpha'`) print through the `IRPrinting_alpha` gateway app.
 */
const getPrintingHost = () => (isAlpha() ? 'test.bookingmystay.com' : 'gateway.igloorooms.com/PrintBooking');
const getPrintingBaseUrl = (aname, bookingNumber) => {
    return `https://${getPrintingHost()}/${aname}/printing/fd?id=${bookingNumber}`;
};
/**
 * Registration card (consent document) of one room, served by the same printing app as the
 * booking print. `token` is the short-living token; it's left out when it couldn't be fetched.
 */
const getRegistrationCardUrl = ({ aname, bookingNumber, roomIdentifier, token }) => {
    let url = `https://${getPrintingHost()}/${aname}/printing/doc?mode=consent&id=${encodeURIComponent(bookingNumber)}&room_identifier=${encodeURIComponent(roomIdentifier)}`;
    if (isAlpha()) {
        url += '&environment=alpha';
    }
    if (token) {
        url += `&token=${encodeURIComponent(token)}`;
    }
    return url;
};
/**
 * Full URL of the booking printing screen: `baseUrl` (from `getPrintingBaseUrl`) plus the print mode, every
 * payload entry as a query param (e.g. `strip_prices=true`), the alpha flag and the short-living token.
 */
const getPrintingUrl = ({ baseUrl, options, token }) => {
    let url = `${baseUrl}&mode=${encodeURIComponent(options.mode)}`;
    if ('payload' in options && options.payload) {
        url +=
            '&' +
                Object.entries(options.payload)
                    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)
                    .join('&');
    }
    if (isAlpha()) {
        url += '&environment=alpha';
    }
    if (token) {
        url += `&token=${encodeURIComponent(token)}`;
    }
    return url;
};
const isAgentMode = (agent) => {
    return agent && agent.payment_mode.code !== '002';
};

export { _formatTime as _, getRegistrationCardUrl as a, getPrintingUrl as b, _formatDate as c, _getDay as d, getPrintingBaseUrl as g, isAgentMode as i };
