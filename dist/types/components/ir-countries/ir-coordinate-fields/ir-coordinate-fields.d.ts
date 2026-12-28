import { EventEmitter } from '../../../stencil-public-runtime';
type Axis = 'latitude' | 'longitude';
export type CoordinatesChange = Partial<Record<Axis, number | null>>;
/** Latitude and longitude inputs with a link to the spot on Google Maps, shared by the city and point of interest forms. */
export declare class IrCoordinateFields {
    latitude: number | null;
    longitude: number | null;
    /**
     * The coordinates exactly as typed. Kept apart from the numbers because those drop what is
     * still being typed: "26.", on the way to "26.9", would be written back as "26".
     */
    text: Record<Axis, string>;
    /** Whether the last text pasted was a link without coordinates in it. */
    isLinkRefused: boolean;
    /** Carries only what changed: one axis, or both from a link. Null when the text is not a number. */
    coordinatesChange: EventEmitter<CoordinatesChange>;
    private mapButtonId;
    componentWillLoad(): void;
    /** A Google Maps link pasted in either input fills both. Any other text is pasted as usual. */
    private handlePaste;
    private renderField;
    private renderMapButton;
    render(): any;
}
export {};
