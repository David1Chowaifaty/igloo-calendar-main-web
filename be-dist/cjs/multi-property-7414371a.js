'use strict';

/** Value used by the "All" option of the city / area selects. */
const ALL_LOCATIONS = '';
const indexCache = new WeakMap();
const EMPTY_INDEX = {
    cities: [],
    areas: [],
    areasByCity: new Map(),
    cityByArea: new Map(),
    roomTypeIdsByCity: new Map(),
    roomTypeIdsByArea: new Map(),
    showCitySelect: false,
    showAreaSelect: false,
};
function normalizeArea(area) {
    var _a;
    return (_a = area === null || area === void 0 ? void 0 : area.trim().toLowerCase()) !== null && _a !== void 0 ? _a : '';
}
function pushToMap(map, key, value) {
    const existing = map.get(key);
    if (existing) {
        existing.push(value);
    }
    else {
        map.set(key, [value]);
    }
}
const byName = (a, b) => a.name.localeCompare(b.name);
/**
 * Builds (once per roomtypes array) the unique cities / areas of a multi-property
 * and the room type ids belonging to each of them.
 */
function getLocationIndex(roomtypes) {
    var _a;
    if (!(roomtypes === null || roomtypes === void 0 ? void 0 : roomtypes.length)) {
        return EMPTY_INDEX;
    }
    const cached = indexCache.get(roomtypes);
    if (cached) {
        return cached;
    }
    const cities = new Map();
    const areas = new Map();
    const areasByCity = new Map();
    const roomTypeIdsByCity = new Map();
    const roomTypeIdsByArea = new Map();
    for (const roomtype of roomtypes) {
        if (!roomtype.is_active) {
            continue;
        }
        const cityId = ((_a = roomtype.city) === null || _a === void 0 ? void 0 : _a.id) != null ? roomtype.city.id.toString() : null;
        if (cityId) {
            if (!cities.has(cityId)) {
                cities.set(cityId, { id: cityId, name: roomtype.city.name });
            }
            pushToMap(roomTypeIdsByCity, cityId, roomtype.id);
        }
        const areaId = normalizeArea(roomtype.area);
        if (areaId) {
            if (!areas.has(areaId)) {
                const area = { id: areaId, name: roomtype.area.trim(), cityId: cityId !== null && cityId !== void 0 ? cityId : ALL_LOCATIONS };
                areas.set(areaId, area);
                if (cityId) {
                    pushToMap(areasByCity, cityId, area);
                }
            }
            pushToMap(roomTypeIdsByArea, areaId, roomtype.id);
        }
    }
    const cityByArea = new Map();
    for (const area of areas.values()) {
        cityByArea.set(area.id, area.cityId);
    }
    for (const cityAreas of areasByCity.values()) {
        cityAreas.sort(byName);
    }
    const index = {
        cities: [...cities.values()].sort(byName),
        areas: [...areas.values()].sort(byName),
        areasByCity,
        cityByArea,
        roomTypeIdsByCity,
        roomTypeIdsByArea,
        showCitySelect: cities.size > 1,
        showAreaSelect: areas.size > 1,
    };
    indexCache.set(roomtypes, index);
    return index;
}
/** Areas available for the given city, or every area when no city is selected. */
function getAreaOptions(index, cityId) {
    var _a;
    if (!cityId) {
        return index.areas;
    }
    return (_a = index.areasByCity.get(cityId)) !== null && _a !== void 0 ? _a : [];
}
/**
 * Sanitizes a (possibly user-provided) selection:
 * unknown or hidden values fall back to "All", and an area always implies its city.
 */
function resolveLocationSelection(index, raw) {
    var _a;
    let city = index.showCitySelect && (raw === null || raw === void 0 ? void 0 : raw.city) && index.roomTypeIdsByCity.has(raw.city) ? raw.city : ALL_LOCATIONS;
    let area = ALL_LOCATIONS;
    const areaId = normalizeArea(raw === null || raw === void 0 ? void 0 : raw.area);
    if (index.showAreaSelect && areaId && index.roomTypeIdsByArea.has(areaId)) {
        area = areaId;
        if (index.showCitySelect) {
            city = (_a = index.cityByArea.get(areaId)) !== null && _a !== void 0 ? _a : city;
        }
    }
    return { city, area };
}
/** Selecting a city keeps the current area only if it belongs to that city ("All" cities resets the area). */
function applyCityChange(index, current, city) {
    const keepArea = !!city && !!current.area && index.cityByArea.get(current.area) === city;
    return { city, area: keepArea ? current.area : ALL_LOCATIONS };
}
/** Selecting an area automatically selects its city. */
function applyAreaChange(index, current, area) {
    var _a;
    if (!area) {
        return Object.assign(Object.assign({}, current), { area: ALL_LOCATIONS });
    }
    return { city: index.showCitySelect ? (_a = index.cityByArea.get(area)) !== null && _a !== void 0 ? _a : current.city : current.city, area };
}
/** Room type ids to send to Check_Availability. An empty array means all room types. */
function getRoomTypeIdsForSelection(index, selection) {
    var _a, _b;
    const { city, area } = resolveLocationSelection(index, selection);
    if (area) {
        return (_a = index.roomTypeIdsByArea.get(area)) !== null && _a !== void 0 ? _a : [];
    }
    if (city) {
        return (_b = index.roomTypeIdsByCity.get(city)) !== null && _b !== void 0 ? _b : [];
    }
    return [];
}
/** Same as getRoomTypeIdsForSelection, but only applies to multi-properties. */
function getPropertyRoomTypeIdsForSelection(property, selection) {
    if (!(property === null || property === void 0 ? void 0 : property.is_multi_property)) {
        return [];
    }
    return getRoomTypeIdsForSelection(getLocationIndex(property.roomtypes), selection);
}
function buildLocationQueryParams(selection) {
    const params = [];
    if (selection === null || selection === void 0 ? void 0 : selection.city) {
        params.push(`city=${encodeURIComponent(selection.city)}`);
    }
    if (selection === null || selection === void 0 ? void 0 : selection.area) {
        params.push(`area=${encodeURIComponent(selection.area)}`);
    }
    return params;
}

exports.ALL_LOCATIONS = ALL_LOCATIONS;
exports.applyAreaChange = applyAreaChange;
exports.applyCityChange = applyCityChange;
exports.buildLocationQueryParams = buildLocationQueryParams;
exports.getAreaOptions = getAreaOptions;
exports.getLocationIndex = getLocationIndex;
exports.getPropertyRoomTypeIdsForSelection = getPropertyRoomTypeIdsForSelection;
exports.resolveLocationSelection = resolveLocationSelection;

//# sourceMappingURL=multi-property-7414371a.js.map