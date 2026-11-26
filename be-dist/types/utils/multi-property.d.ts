import { IExposedProperty, RoomType } from "../models/property";
/** Value used by the "All" option of the city / area selects. */
export declare const ALL_LOCATIONS = "";
export type LocationSelection = {
    city: string;
    area: string;
};
export type LocationOption = {
    id: string;
    name: string;
};
export type AreaOption = LocationOption & {
    cityId: string;
};
export type LocationIndex = {
    cities: LocationOption[];
    areas: AreaOption[];
    areasByCity: Map<string, AreaOption[]>;
    cityByArea: Map<string, string>;
    roomTypeIdsByCity: Map<string, number[]>;
    roomTypeIdsByArea: Map<string, number[]>;
    showCitySelect: boolean;
    showAreaSelect: boolean;
};
export declare function normalizeArea(area?: string | null): string;
/**
 * Builds (once per roomtypes array) the unique cities / areas of a multi-property
 * and the room type ids belonging to each of them.
 */
export declare function getLocationIndex(roomtypes: RoomType[] | null | undefined): LocationIndex;
/** Areas available for the given city, or every area when no city is selected. */
export declare function getAreaOptions(index: LocationIndex, cityId: string): AreaOption[];
/**
 * Sanitizes a (possibly user-provided) selection:
 * unknown or hidden values fall back to "All", and an area always implies its city.
 */
export declare function resolveLocationSelection(index: LocationIndex, raw: Partial<LocationSelection> | null | undefined): LocationSelection;
/** Selecting a city keeps the current area only if it belongs to that city ("All" cities resets the area). */
export declare function applyCityChange(index: LocationIndex, current: LocationSelection, city: string): LocationSelection;
/** Selecting an area automatically selects its city. */
export declare function applyAreaChange(index: LocationIndex, current: LocationSelection, area: string): LocationSelection;
/** Room type ids to send to Check_Availability. An empty array means all room types. */
export declare function getRoomTypeIdsForSelection(index: LocationIndex, selection: Partial<LocationSelection> | null | undefined): number[];
/** Same as getRoomTypeIdsForSelection, but only applies to multi-properties. */
export declare function getPropertyRoomTypeIdsForSelection(property: IExposedProperty | null | undefined, selection: Partial<LocationSelection> | null | undefined): number[];
export declare function buildLocationQueryParams(selection: Partial<LocationSelection> | null | undefined): string[];
