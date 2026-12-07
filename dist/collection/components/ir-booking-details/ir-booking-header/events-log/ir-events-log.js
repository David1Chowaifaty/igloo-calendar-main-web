import { h } from "@stencil/core";
import { t } from "../../../../services/locale/t";
import { formatDate } from "../../../../utils/date/index";
import { formatNumber } from "../../../../utils/number";
const pad = (n) => formatNumber(n, { minimumIntegerDigits: 2, useGrouping: false });
export class IrEventsLog {
    /** Booking events, rendered in the order received. */
    events = [];
    render() {
        if (!this.events?.length) {
            return h("ir-empty-state", { class: "events-log__empty" });
        }
        return (h("div", { class: "events-log" }, h("table", { class: "events-log__table" }, h("thead", { class: "sr-only" }, h("tr", null, h("th", { scope: "col" }, t('Lcz_DateLabel', { fallback: 'Date' })), h("th", { scope: "col" }, t('Lcz_Status', { fallback: 'Status' })), h("th", { scope: "col" }, t('Lcz_User', { fallback: 'User' })))), h("tbody", null, this.events.map(e => (h("tr", { key: e.id, class: "events-log__row", "data-testid": "events-log-entry" }, h("td", { class: "events-log__cell events-log__cell--when" }, h("span", { class: "events-log__date" }, formatDate(e.date, 'MMM DD, YYYY')), h("span", { class: "events-log__time" }, pad(e.hour), ":", pad(e.minute), ":", pad(e.second))), h("td", { class: "events-log__cell events-log__cell--event" }, h("span", { class: "events-log__event" }, e.type)), h("td", { class: "events-log__cell events-log__cell--user" }, e.user))))))));
    }
    static get is() { return "ir-events-log"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-events-log.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-events-log.css"]
        };
    }
    static get properties() {
        return {
            "events": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "ExposedBookingEvent[]",
                    "resolved": "ExposedBookingEvent[]",
                    "references": {
                        "ExposedBookingEvent": {
                            "location": "import",
                            "path": "@/models/booking.dto",
                            "id": "src/models/booking.dto.ts::ExposedBookingEvent",
                            "referenceLocation": "ExposedBookingEvent"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Booking events, rendered in the order received."
                },
                "getter": false,
                "setter": false,
                "defaultValue": "[]"
            }
        };
    }
}
