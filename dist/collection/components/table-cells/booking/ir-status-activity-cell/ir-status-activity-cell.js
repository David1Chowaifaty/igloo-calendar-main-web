import { Fragment, Host, h } from "@stencil/core";
import { t } from "../../../../services/locale/t";
import { formatDate } from "../../../../utils/date/index";
import { formatNumber } from "../../../../utils/number";
export class IrStatusActivityCell {
    isRequestToCancel;
    status;
    /** Pass `modified` from `isBookingModified()` — the single source of truth for this badge. */
    showModifiedBadge;
    /** Pass `lastManipulation` from `isBookingModified()`; only used for the badge's tooltip. */
    lastManipulation;
    bookingNumber;
    render() {
        const hasManipulation = !!this.lastManipulation;
        const badgeId = `manipulation_badge_${this.bookingNumber}`;
        return (h(Host, { key: '83d1e9ca813fc8338fdf43a212ffd814c5fb2026' }, h("ir-booking-status-tag", { key: 'a7880d52e8e45b5e38165cf80559cbdf218df8ed', status: this.status, isRequestToCancel: this.isRequestToCancel }), this.showModifiedBadge && (h(Fragment, { key: 'a3eede9dc117bbec07d8e8ab068b74cda1cdf434' }, hasManipulation && (h("wa-tooltip", { key: '311829877a199c2fb967c1fcf6a6b80857d72daf', for: badgeId }, t('Lcz_ModifiedByTooltip', {
            fallback: 'Modified by %1 at %2 %3:%4',
            params: [
                this.lastManipulation.user,
                formatDate(this.lastManipulation.date, 'MMM DD, YYYY'),
                formatNumber(Number(this.lastManipulation.hour), { minimumIntegerDigits: 2, useGrouping: false }),
                formatNumber(Number(this.lastManipulation.minute), { minimumIntegerDigits: 2, useGrouping: false }),
            ],
        }))), h("p", { key: 'd589b7745cf1dbbfaaee019628c6d2ca6418d9d6', class: "status-activity__modified", id: hasManipulation ? badgeId : undefined }, t('Lcz_Modified', { fallback: 'Modified' }))))));
    }
    static get is() { return "ir-status-activity-cell"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-status-activity-cell.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-status-activity-cell.css"]
        };
    }
    static get properties() {
        return {
            "isRequestToCancel": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "is-request-to-cancel"
            },
            "status": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "Booking['status']",
                    "resolved": "Status",
                    "references": {
                        "Booking": {
                            "location": "import",
                            "path": "@/models/booking.dto",
                            "id": "src/models/booking.dto.ts::Booking",
                            "referenceLocation": "Booking"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false
            },
            "showModifiedBadge": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Pass `modified` from `isBookingModified()` \u2014 the single source of truth for this badge."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "show-modified-badge"
            },
            "lastManipulation": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "OTAManipulations",
                    "resolved": "{ user: string; date: string; hour: string; minute: string; }",
                    "references": {
                        "OTAManipulations": {
                            "location": "import",
                            "path": "@/models/booking.dto",
                            "id": "src/models/booking.dto.ts::OTAManipulations",
                            "referenceLocation": "OTAManipulations"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Pass `lastManipulation` from `isBookingModified()`; only used for the badge's tooltip."
                },
                "getter": false,
                "setter": false
            },
            "bookingNumber": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "booking-number"
            }
        };
    }
}
