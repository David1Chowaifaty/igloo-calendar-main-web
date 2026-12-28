import { Host, h } from "@stencil/core";
import { v4 } from "uuid";
import { PoiBaseSchema } from "../../../services/countries/index";
import { t } from "../../../services/locale/t";
import { getGoogleMapsUrl, isLink, parseCoordinate, parseCoordinates } from "../coordinate";
/** Latitude and longitude inputs with a link to the spot on Google Maps, shared by the city and point of interest forms. */
export class IrCoordinateFields {
    latitude;
    longitude;
    /**
     * The coordinates exactly as typed. Kept apart from the numbers because those drop what is
     * still being typed: "26.", on the way to "26.9", would be written back as "26".
     */
    text = { latitude: '', longitude: '' };
    /** Whether the last text pasted was a link without coordinates in it. */
    isLinkRefused = false;
    /** Carries only what changed: one axis, or both from a link. Null when the text is not a number. */
    coordinatesChange;
    mapButtonId = `map-button__id-${v4()}`;
    componentWillLoad() {
        this.text = { latitude: this.latitude?.toString() ?? '', longitude: this.longitude?.toString() ?? '' };
    }
    /** A Google Maps link pasted in either input fills both. Any other text is pasted as usual. */
    handlePaste = (event) => {
        const pasted = event.clipboardData?.getData('text') ?? '';
        const coordinates = parseCoordinates(pasted);
        this.isLinkRefused = !coordinates && isLink(pasted);
        if (coordinates || this.isLinkRefused)
            event.preventDefault();
        if (!coordinates)
            return;
        this.text = { latitude: coordinates.latitude.toString(), longitude: coordinates.longitude.toString() };
        this.coordinatesChange.emit(coordinates);
    };
    renderField(axis, label) {
        return (h("ir-validator", { schema: PoiBaseSchema.shape[axis], value: this[axis], valueEvent: "" }, h("ir-input", { label: label, inputmode: "decimal", value: this.text[axis], "onText-change": (e) => {
                this.isLinkRefused = false;
                this.text = { ...this.text, [axis]: e.detail };
                this.coordinatesChange.emit({ [axis]: parseCoordinate(e.detail) });
            } })));
    }
    renderMapButton() {
        const label = t('Lcz_ViewOnGoogleMaps', { fallback: 'View on Google Maps' });
        const url = getGoogleMapsUrl(this);
        return [
            // Its show and hide events would reach the drawer around it, which takes them for its own.
            h("wa-tooltip", { for: this.mapButtonId, "onwa-show": e => e.stopPropagation(), "onwa-hide": e => e.stopPropagation() }, label),
            h("ir-custom-button", { id: this.mapButtonId, class: "map-button", variant: "neutral", appearance: "outlined", disabled: !url, href: url, target: "_blank", rel: "noopener noreferrer", "data-testid": "view-on-google-maps" }, h("wa-icon", { name: "map-location-dot", label: label })),
        ];
    }
    render() {
        return (h(Host, { key: '91032a27d800342a1eac570256d960e5978cb500', onPaste: this.handlePaste }, this.renderField('latitude', t('Lcz_Latitude', { fallback: 'Latitude' })), this.renderField('longitude', t('Lcz_Longitude', { fallback: 'Longitude' })), this.renderMapButton(), h("p", { key: 'd674124aa6e4eacd16c497c7fc8909e49174e26e', class: { 'hint': true, 'hint--error': this.isLinkRefused }, role: "status" }, this.isLinkRefused
            ? t('Lcz_LinkWithoutCoordinates', { fallback: 'This link has no coordinates in it. Open it, then copy the full address from your browser.' })
            : t('Lcz_PasteGoogleMapsLink', { fallback: 'You can paste a Google Maps link in either field.' }))));
    }
    static get is() { return "ir-coordinate-fields"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-coordinate-fields.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-coordinate-fields.css"]
        };
    }
    static get properties() {
        return {
            "latitude": {
                "type": "number",
                "mutable": false,
                "complexType": {
                    "original": "number | null",
                    "resolved": "number",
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
                "attribute": "latitude"
            },
            "longitude": {
                "type": "number",
                "mutable": false,
                "complexType": {
                    "original": "number | null",
                    "resolved": "number",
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
                "attribute": "longitude"
            }
        };
    }
    static get states() {
        return {
            "text": {},
            "isLinkRefused": {}
        };
    }
    static get events() {
        return [{
                "method": "coordinatesChange",
                "name": "coordinatesChange",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Carries only what changed: one axis, or both from a link. Null when the text is not a number."
                },
                "complexType": {
                    "original": "CoordinatesChange",
                    "resolved": "\"latitude\" | \"longitude\" | number",
                    "references": {
                        "CoordinatesChange": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ir-countries/ir-coordinate-fields/ir-coordinate-fields.tsx",
                            "id": "src/components/ir-countries/ir-coordinate-fields/ir-coordinate-fields.tsx::CoordinatesChange"
                        }
                    }
                }
            }];
    }
}
