import { FunctionalComponent } from '../../stencil-public-runtime';
import type { Poi } from "../../services/countries/index";
interface RowActionProps {
    icon: 'edit' | 'trash-can';
    /** Accessible name, e.g. "Edit Beirut". */
    label: string;
    onAction: () => void;
}
/** Icon button used in the rows of the countries tables. Styled by `searchable-table.css`. */
export declare const RowAction: FunctionalComponent<RowActionProps>;
/** Opens the coordinates of a row in Google Maps, in a new tab. */
export declare const MapAction: FunctionalComponent<{
    place: Pick<Poi, 'name' | 'latitude' | 'longitude'>;
}>;
/** Labelled button that adds a row to a table. */
export declare const AddAction: FunctionalComponent<{
    label: string;
    onAction: () => void;
}>;
export {};
