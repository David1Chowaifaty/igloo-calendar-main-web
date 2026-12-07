import { ROOM_IN_OUT } from "../../models/booking.dto";
import { formatCount } from "../../utils/number";
import { isBlockUnit } from "../../utils/utils";
/** How many days either side of today the dashboard's day picker reaches. */
export const MAX_DAY_OFFSET = 7;
/**
 * Page size the dashboard requests. Card counts are computed from the loaded page,
 * so it's large enough to hold a normal property's arrivals / departures for one day.
 */
export const DASHBOARD_PAGE_SIZE = 100;
/** Quiet time after the last day change before the day is fetched, so stepping through several days only loads the last. */
export const DATE_CHANGE_DEBOUNCE_MS = 300;
/** Booking status of a cancelled booking. */
const CANCELLED_STATUS_CODE = '003';
/** Block status the calendar flags as out of service (`OUT_OF_SERVICE` in utils/booking). */
const OUT_OF_SERVICE_CODE = '004';
const roomsOf = (bookings) => (bookings ?? []).flatMap(b => b.rooms ?? []);
/**
 * Rooms still waiting to check in by `date` (arriving that day or overdue, as Get_Rooms_To_Check_In returns them)
 * that have no unit assigned yet — counted per room, not per booking.
 */
export function countUnassignedArrivals(bookings, date) {
    return roomsOf(bookings).filter(room => !room.unit && room.from_date <= date && (room.in_out?.code ?? ROOM_IN_OUT.IDLE) === ROOM_IN_OUT.IDLE).length;
}
/**
 * Rooms whose arrival day is before `date` and that still aren't checked in — the rows the arrivals table marks overdue.
 * `date` is the dashboard's selected day, which the table also measures overdue against (the store's day), so the card agrees with it.
 */
export function countOverdueArrivals(bookings, date) {
    return roomsOf(bookings).filter(room => room.from_date < date && (room.in_out?.code ?? ROOM_IN_OUT.IDLE) === ROOM_IN_OUT.IDLE).length;
}
/** Rooms whose departure day is before `date` (the selected day) and that are still checked in — the rows the departures table marks overdue. */
export function countOverdueDepartures(bookings, date) {
    return roomsOf(bookings).filter(room => room.to_date < date && room.in_out?.code === ROOM_IN_OUT.CHECKIN).length;
}
/** Units arriving on `date` — counted per room, not per booking. Non-PMS properties count these instead of the rooms to check in. */
export function countArrivingUnits(bookings, date) {
    return roomsOf(bookings).filter(room => room.from_date === date).length;
}
/** Units departing on `date` — counted per room, not per booking. */
export function countDepartingUnits(bookings, date) {
    return roomsOf(bookings).filter(room => room.to_date === date).length;
}
/** Whether a booking status change cancels a booking whose stay covers `date`, arrival and departure days included. */
export function isCancellationOn({ status_code, from_date, to_date }, date) {
    return status_code === CANCELLED_STATUS_CODE && !!from_date && !!to_date && from_date <= date && date <= to_date;
}
/** Rooms across all bookings — the in-house card counts rooms, not bookings. */
export function countRooms(bookings) {
    return roomsOf(bookings).length;
}
/** Adults, children and infants across all rooms — the in-house card's Ad-Ch-In line. */
export function sumOccupancy(bookings) {
    return roomsOf(bookings).reduce((total, room) => ({
        adults: total.adults + (room.occupancy?.adult_nbr ?? 0),
        children: total.children + (room.occupancy?.children_nbr ?? 0),
        infants: total.infants + (room.occupancy?.infant_nbr ?? 0),
    }), { adults: 0, children: 0, infants: 0 });
}
/**
 * Keeps only the rooms that are checked in (`in_out` 001) and whose stay covers `date`, departure day included
 * (a departing guest stays in-house until checked out). Bookings left with no such room are dropped.
 */
export function filterInHouse(bookings, date) {
    return (bookings ?? []).flatMap(booking => {
        const rooms = (booking.rooms ?? []).filter(room => room.in_out?.code === ROOM_IN_OUT.CHECKIN && room.from_date <= date && date <= room.to_date);
        return rooms.length ? [{ ...booking, rooms }] : [];
    });
}
/** The room types the dashboard counts: only active ones (`is_active` true). */
const activeRoomTypes = (roomTypes) => (roomTypes ?? []).filter(rt => rt.is_active);
/** Whether a room type is virtual: flagged `is_virtual` by the calendar or, when the calendar leaves the flag out, listed in `flags.virtualIds`. */
const isVirtual = (roomType, { virtualIds } = {}) => roomType?.is_virtual ?? (roomType?.id != null && !!virtualIds?.has(roomType.id));
/** The units the dashboard counts: only active ones — not flagged `is_active` false by the calendar or the property. */
const activeUnits = (roomType, { inactiveUnitIds } = {}) => (roomType.physicalrooms ?? []).filter(unit => unit.is_active !== false && !(unit.id != null && inactiveUnitIds?.has(unit.id)));
/**
 * The block holding a unit on `date`, detected like the calendar does (`getMyBookings` in utils/booking): an unavailable
 * half-day cell whose stay status is a block code. Only a block covering the night of `date` counts, so one that ended
 * this morning doesn't (a same-day block, from = to, does).
 */
function blockOn(cell, date) {
    return [cell?.right_cell, cell?.left_cell].find(half => {
        if (half?.Is_Available !== false || !isBlockUnit(half.STAY_STATUS_CODE)) {
            return false;
        }
        const { from_date, to_date } = half.My_Block_Info ?? {};
        return from_date <= date && (date < to_date || from_date === to_date);
    });
}
/**
 * Counts the units blocked on `date` across every active unit of every active, real (not virtual) room type, each unit once:
 * out of service (status 004) and blocked (the other block statuses, 002 and 003).
 */
export function countBlockedUnits(roomTypes, date, flags) {
    let outOfService = 0;
    let blocked = 0;
    const realRoomTypes = activeRoomTypes(roomTypes).filter(rt => !isVirtual(rt, flags));
    for (const unit of realRoomTypes.flatMap(rt => activeUnits(rt, flags))) {
        const block = blockOn(unit.calendar_cell, date);
        if (!block) {
            continue;
        }
        if (block.STAY_STATUS_CODE === OUT_OF_SERVICE_CODE) {
            outOfService++;
        }
        else {
            blocked++;
        }
    }
    return { outOfService, blocked };
}
/**
 * Whether a unit is booked for the night: its right half-day cell (the night) is unavailable and holds a booking,
 * not a block (002, 003, 004).
 */
function isBooked(cell) {
    const night = cell?.right_cell;
    return night?.Is_Available === false && !isBlockUnit(night.STAY_STATUS_CODE);
}
/**
 * A room type's booked and total units. The total is its active units — never `exposed_inventory.total`, which counts
 * inactive ones too. Booked is the active units booked for the night (see `isBooked`).
 */
function roomTypeOccupancy(roomType, flags) {
    const units = activeUnits(roomType, flags);
    return {
        booked: units.filter(unit => isBooked(unit.calendar_cell)).length,
        total: units.length,
    };
}
function occupancyOf(roomTypes, flags) {
    let booked = 0;
    let total = 0;
    for (const roomType of roomTypes) {
        const figure = roomTypeOccupancy(roomType, flags);
        booked += figure.booked;
        total += figure.total;
    }
    return { booked, total, percent: total > 0 ? (booked / total) * 100 : 0 };
}
/**
 * The day's occupancy across the active units of active room types, real and virtual apart. A room type is virtual when the
 * calendar flags it (`is_virtual`) or its id is in `flags.virtualIds`. `virtual` is `undefined` when no room type is virtual.
 */
export function computeOccupancy(roomTypes, flags = {}) {
    const active = activeRoomTypes(roomTypes);
    const virtual = active.filter(rt => isVirtual(rt, flags));
    return {
        real: occupancyOf(active.filter(rt => !isVirtual(rt, flags)), flags),
        virtual: virtual.length ? occupancyOf(virtual, flags) : undefined,
    };
}
/**
 * The day's unit breakdown across active room types: available and total units summed from the calendar's per-room-type `exposed_inventory`
 * (a count no room type returns stays `undefined` rather than reading as 0), out of service and blocked counted from the active units' cells,
 * and the occupancy of real and virtual room types (see `computeOccupancy`).
 */
export function sumUnits(roomTypes, date, flags) {
    const active = activeRoomTypes(roomTypes);
    const inventories = active
        .filter(rt => !isVirtual(rt, flags))
        .map(rt => rt.exposed_inventory)
        .filter(Boolean);
    const sum = (field) => (inventories.some(inv => typeof inv[field] === 'number') ? inventories.reduce((total, inv) => total + (inv[field] ?? 0), 0) : undefined);
    return {
        available: sum('rts') ?? 0,
        ...countBlockedUnits(active, date, flags),
        total: sum('total'),
        occupancy: computeOccupancy(active, flags),
    };
}
/** Rooms across all bookings whose room type is real, not virtual — flagged `is_virtual` on the room's room type or listed in `flags.virtualIds`. */
export function countRealRooms(bookings, flags) {
    return roomsOf(bookings).filter(room => !isVirtual(room.roomtype, flags)).length;
}
/** Revenue per available room = ADR × occupancy. */
export function computeRevPar(adr, occupancyPercent) {
    return (adr * occupancyPercent) / 100;
}
/** Largest count a summary card shows in full; above it the card shows the compact form, so it never needs more than six characters. */
const CARD_COUNT_FULL_MAX = 99_999;
/**
 * Count for a summary card, in the active language and digit script: in full up to 99,999 ("98,765"), compact beyond
 * ("123.5K", "1.2M"); empty for a missing value.
 */
export function formatCardCount(value) {
    if (value === null || value === undefined || Number.isNaN(value))
        return '';
    if (Math.abs(value) <= CARD_COUNT_FULL_MAX)
        return formatCount(value);
    return formatCount(value, { notation: 'compact', maximumFractionDigits: 1 });
}
