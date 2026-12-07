import { h } from "@stencil/core";
import { t } from "../../../../../services/locale/t";
/**
 * Side drawer showing a booking's events log (who did what, and when).
 */
export class IrEventsLogDrawer {
    hostElement;
    /** Controls whether the drawer is open. */
    open;
    /** Booking events, rendered in the order received. */
    events = [];
    /** Emitted when the drawer is dismissed (close button, Escape or light dismiss). */
    eventsLogDrawerClosed;
    handleDrawerHide = (event) => {
        event.stopImmediatePropagation();
        event.stopPropagation();
        this.eventsLogDrawerClosed.emit({ source: event.detail?.source ?? this.hostElement });
    };
    render() {
        return (h("ir-drawer", { key: 'c4e1287ef5cc32ab84e510a155ac4cc54868ef97', open: this.open, label: t('Lcz_EventsLog', { fallback: 'Events log' }), onDrawerHide: this.handleDrawerHide, style: {
                '--ir-drawer-width': '52rem',
                '--ir-drawer-background-color': 'var(--wa-color-surface-default)',
            } }, this.open && h("ir-events-log", { key: 'fe7b7bd52bc9138a277c0d60bc63a31a3977240e', events: this.events })));
    }
    static get is() { return "ir-events-log-drawer"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-events-log-drawer.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-events-log-drawer.css"]
        };
    }
    static get properties() {
        return {
            "open": {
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
                    "text": "Controls whether the drawer is open."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "open"
            },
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
    static get events() {
        return [{
                "method": "eventsLogDrawerClosed",
                "name": "eventsLogDrawerClosed",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the drawer is dismissed (close button, Escape or light dismiss)."
                },
                "complexType": {
                    "original": "{ source: Element }",
                    "resolved": "{ source: Element; }",
                    "references": {
                        "Element": {
                            "location": "import",
                            "path": "@stencil/core",
                            "id": "node_modules::Element",
                            "referenceLocation": "Element"
                        }
                    }
                }
            }];
    }
    static get elementRef() { return "hostElement"; }
}
