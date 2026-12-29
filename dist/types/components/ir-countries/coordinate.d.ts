import { z } from 'zod';
declare const CoordinatesSchema: z.ZodObject<Pick<{
    id: z.ZodDefault<z.ZodNumber>;
    name: z.ZodString;
    latitude: z.ZodNumber;
    longitude: z.ZodNumber;
    is_pickup_location: z.ZodBoolean;
    is_area: z.ZodBoolean;
}, "latitude" | "longitude">, "strip", z.ZodTypeAny, {
    latitude?: number;
    longitude?: number;
}, {
    latitude?: number;
    longitude?: number;
}>;
export type Coordinates = z.infer<typeof CoordinatesSchema>;
type Axis = keyof Coordinates;
/** Reads a typed latitude or longitude. Null when it is not a number. */
export declare function parseCoordinate(text: string): number | null;
/** Google Maps with a pin at the coordinates. Empty while they are not a place. */
export declare function getGoogleMapsUrl(coordinates: Partial<Coordinates>): string;
/** Reads both coordinates out of a Google Maps link, or out of the text Google Maps copies. */
export declare function parseCoordinates(text: string): Coordinates | null;
export declare const isLink: (text: string) => boolean;
/** Reads the text of one coordinate's cell: that coordinate, or both when it holds a link. Null when it is neither. */
export declare function parseCoordinateCell(axis: Axis, text: string): Partial<Coordinates> | null;
export {};
