import { h } from "@stencil/core";
import { t } from "../../services/locale/t";
import { getGoogleMapsUrl } from "./coordinate";
/** Icon button used in the rows of the countries tables. Styled by `searchable-table.css`. */
export const RowAction = ({ icon, label, onAction }) => (h("ir-custom-button", { class: { 'row-action': true, 'row-action--danger': icon === 'trash-can', 'pressable': true }, appearance: "plain", variant: "neutral", onClickHandler: onAction }, h("wa-icon", { name: icon, label: label })));
/** Opens the coordinates of a row in Google Maps, in a new tab. */
export const MapAction = ({ place }) => {
    const url = getGoogleMapsUrl(place);
    return (h("ir-custom-button", { class: "row-action pressable", appearance: "plain", variant: "neutral", disabled: !url, href: url, target: "_blank", rel: "noopener noreferrer" }, h("wa-icon", { name: "map-location-dot", label: t('Lcz_ViewNamedOnGoogleMaps', { fallback: 'View %1 on Google Maps', params: [place.name] }) })));
};
/** Labelled button that adds a row to a table. */
export const AddAction = ({ label, onAction }) => (h("ir-custom-button", { class: "pressable", appearance: "outlined", variant: "neutral", onClickHandler: onAction }, h("wa-icon", { name: "plus", slot: "start" }), label));
