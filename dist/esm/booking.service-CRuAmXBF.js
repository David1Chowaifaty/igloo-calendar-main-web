import { a as axios } from './axios-B50ozOIF.js';
import './IBooking-CTtD1rpE.js';
import { e as extras } from './utils-BiLUlVzO.js';
import { a as addDaysISO } from './calendar-dates-D3hVfsrC.js';
import { a as calculateDaysBetweenDates, g as getMyBookings } from './booking-DLz5akxH.js';
import { c as calendar_data } from './calendar-data-C3JhmtqZ.js';
import { l as libExports } from './index-DeW5X45W.js';
import { L as LanguageSchema, P as PropertyIdSchema, T as TaxTypesSchema, D as DateSchema } from './commonSchemas-dzGb6I0x.js';
import { c as createStore } from './locales.store-DmT3qA3j.js';
import { h as hooks } from './moment-Mki5YqAR.js';
import { t } from './t-ubyOkpZ0.js';

class VariationService {
    /**
     * Formats a variation based on the number of infants and returns a formatted string.
     * @param {Object} params - The input parameters.
     * @param {Variation} params.baseVariation - The base variation object.
     * @param {Variation[]} params.variations - A list of available variations.
     * @param {number} params.infants - The number of infants to adjust the variation for.
     * @returns {string} A formatted string describing the variation adjusted for infants.
     */
    formatVariationBasedOnInfants(params) {
        const variation = this.getVariationBasedOnInfants(params);
        if (!variation) {
            return '';
        }
        return this.formatVariation(variation, params.infants);
    }
    /**
     * Calculates the discounted amount for a variation adjusted for the number of infants.
     * @param {Object} params - The input parameters.
     * @param {Variation} params.baseVariation - The base variation object.
     * @param {Variation[]} params.variations - A list of available variations.
     * @param {number} params.infants - The number of infants to consider for adjustments.
     * @returns {number} The discounted amount for the selected variation, or 0 if no discounted amount is available.
     */
    calculateVariationAmount(params) {
        return this.getVariationBasedOnInfants(params)?.discounted_amount || 0;
    }
    /**
     * Finds the appropriate variation from a list of variations based on the number of infants.
     * @param {Object} params - The input parameters.
     * @param {Variation} params.baseVariation - The base variation object.
     * @param {Variation[]} params.variations - A list of available variations.
     * @param {number} params.infants - The number of infants to adjust for.
     * @returns {Variation} The matching variation or the base variation if no match is found.
     */
    getVariationBasedOnInfants({ variations, baseVariation, infants }) {
        if (!baseVariation) {
            return null;
        }
        const { adult_nbr, child_nbr } = baseVariation;
        return variations?.find(v => v.adult_nbr === adult_nbr && v.child_nbr === Math.max(0, child_nbr - Math.max(0, infants))) || baseVariation;
    }
    /**
     * Formats a variation object into a human-readable string, adjusted for the number of infants.
     * @param {Variation} variation - The variation object to format.
     * @param {number} infant_nbr - The number of infants to adjust for.
     * @returns {string} A formatted string representing the variation.
     * @private
     */
    formatVariation({ child_nbr, adult_nbr }, infant_nbr) {
        const adultNumber = Number(adult_nbr) || 0;
        const infantNumber = Math.max(Number(infant_nbr) || 0, 0);
        const adultLabel = adultNumber > 1 ? t('Lcz_Adults').toLowerCase() : t('Lcz_Adult').toLowerCase();
        const childLabel = child_nbr > 1 ? t('Lcz_Children').toLowerCase() : t('Lcz_Child').toLowerCase();
        const infantLabel = infantNumber > 1 ? t('Lcz_Infants', { fallback: 'infants' })?.toLowerCase() : t('Lcz_Infant', { fallback: 'infant' })?.toLowerCase();
        const parts = [`${adultNumber} ${adultLabel}`, child_nbr ? `${child_nbr} ${childLabel}` : '', infantNumber ? `${infantNumber} ${infantLabel}` : ''];
        return parts.filter(Boolean).join('&nbsp&nbsp&nbsp&nbsp');
    }
}

const bookedByGuestBaseData = {
    id: -1,
    email: '',
    company: '',
    agent_booking_nbr: null,
    firstName: '',
    lastName: '',
    countryId: '',
    phone_prefix: '',
    mobile: '',
    selectedArrivalTime: '',
    emailGuest: true,
    note: '',
    cardNumber: '',
    cardHolderName: '',
    expiryMonth: '',
    expiryYear: '',
};
// -----------------------------------------------------------------------------
// Store Initialization
// -----------------------------------------------------------------------------
/**
 * Builds a fresh initial state on every call so `reset()` never re-uses nested objects
 * (or `moment()` dates) from a previous session.
 */
const createInitialState = () => ({
    bookedByGuest: { ...bookedByGuestBaseData },
    bookedByGuestManuallyEdited: false,
    bookingDraft: {
        agent: null,
        dates: {
            checkIn: hooks().startOf('day'),
            checkOut: hooks().add(1, 'day'),
        },
        occupancy: {
            adults: null,
            children: null,
        },
        source: null,
        dayUse: false,
        dayUseHours: {
            from: '',
            to: '',
        },
    },
    selects: {
        sources: [],
        ratePricingMode: [],
        arrivalTime: [],
        bedPreferences: [],
        countries: [],
    },
    checkout_guest: null,
    guest: null,
    tax_statement: null,
    roomTypes: [],
    enableBooking: false,
    resetBooking: false,
    ratePlanSelections: {},
    selectedPaymentMethod: null,
    isInFreeCancelationZone: false,
    bookingAvailabilityParams: {
        from_date: null,
        to_date: null,
        adult_nbr: 0,
        child_nbr: 0,
        infant_nbr: 0,
    },
    booking: null,
    fictus_booking_nbr: null,
    event_type: { type: 'PLUS_BOOKING' },
    dayUseSelection: null,
});
let { state: booking_store, onChange: onRoomTypeChange, reset } = createStore(createInitialState);
// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------
/**
 * Clears the booking store. Optionally rehydrates dropdowns and guest info when keeping the modal open.
 */
function resetBookingStore(closeModal) {
    const { bookingDraft, selects, bookedByGuest } = booking_store;
    reset();
    if (!closeModal) {
        setBookingDraft(bookingDraft);
        updateBookedByGuest(bookedByGuest);
        setBookingSelectOptions(selects);
    }
}
/**
 * Convenience helper that resets shared state while keeping the modal visible.
 */
function resetAvailability() {
    resetBookingStore(false);
}
/**
 * Updates booking draft pieces (dates, occupancy, source) while keeping unrelated keys intact.
 */
function setBookingDraft(params) {
    booking_store.bookingDraft = {
        ...booking_store.bookingDraft,
        ...params,
        dates: {
            ...booking_store.bookingDraft.dates,
            ...params.dates,
        },
        occupancy: {
            ...booking_store.bookingDraft.occupancy,
            ...params.occupancy,
        },
        dayUseHours: {
            ...booking_store.bookingDraft.dayUseHours,
            ...params.dayUseHours,
        },
    };
    if (params.source) {
        setBookingDraft({ agent: resolveAgentFromBookingSource(params.source) });
    }
}
/**
 * Returns the linked travel agent if the source type is TRAVEL_AGENCY.
 */
function resolveAgentFromBookingSource(source) {
    const matchedSource = calendar_data.property?.allowed_booking_sources?.find(s => s.id.toString() === source.id.toString());
    if (matchedSource?.type === 'TRAVEL_AGENCY') {
        const agent = calendar_data.property.agents?.find(a => a.id.toString() === matchedSource.tag);
        return agent ?? null;
    }
    return null;
}
/**
 * Updates dropdown lookup datasets (sources, bed preferences, etc.).
 */
function setBookingSelectOptions(params) {
    booking_store.selects = {
        ...booking_store.selects,
        ...params,
    };
}
/**
 * Ensures the selected variation still exists on the server payload.
 */
function resolveSelectedVariation(variations, selected_variation) {
    if (!variations) {
        return null;
    }
    if (!selected_variation || booking_store.resetBooking) {
        return getDefaultVariation(variations);
    }
    return variations?.find(v => v.adult_nbr === selected_variation.adult_nbr && v.child_nbr === selected_variation.child_nbr) ?? getDefaultVariation(variations);
}
/**
 * Returns the best matching variation for a rate plan.
 *
 * - For **EDIT_BOOKING** events, attempts to match the variation that corresponds
 *   to the booking's original occupancy (`bookingDraft.defaultOccupancy`).
 *   Falls back to `variations[0]` if no match is found.
 * - For all other event types, returns `variations[0]`.
 *
 * @param variations - The list of available variations for the rate plan.
 * @returns The matched `Variation`, or `null` if the list is empty/undefined.
 */
function getDefaultVariation(variations) {
    if (!variations) {
        return null;
    }
    if (booking_store.event_type?.type === 'EDIT_BOOKING') {
        const { defaultOccupancy } = booking_store.bookingDraft;
        if (defaultOccupancy) {
            return variations.find(v => v.adult_nbr === defaultOccupancy.adults && v.child_nbr === defaultOccupancy.children) ?? variations[0];
        }
    }
    return variations[0];
}
/**
 * Keeps `ratePlanSelections` in sync when backend refreshes available room types.
 */
onRoomTypeChange('roomTypes', (newValue) => {
    const currentSelections = booking_store.ratePlanSelections;
    const ratePlanSelections = {};
    newValue.forEach(roomType => {
        if (!roomType.is_active)
            return;
        ratePlanSelections[roomType.id] = ratePlanSelections[roomType.id] || {};
        roomType.rateplans.forEach(ratePlan => {
            if (!ratePlan.is_active || !ratePlan?.variations?.length)
                return;
            const currentRatePlanSelection = currentSelections[roomType.id]?.[ratePlan.id];
            ratePlanSelections[roomType.id][ratePlan.id] =
                currentRatePlanSelection && Object.keys(currentRatePlanSelection).length > 0
                    ? {
                        ...currentRatePlanSelection,
                        ratePlan,
                        selected_variation: resolveSelectedVariation(ratePlan.variations, currentRatePlanSelection.selected_variation) ?? null,
                        visibleInventory: roomType.inventory,
                        reserved: roomType.inventory === 0 ? 0 : booking_store.resetBooking ? 0 : currentRatePlanSelection.reserved,
                        checkoutVariations: roomType.inventory === 0 ? [] : currentRatePlanSelection.checkoutVariations,
                        checkoutBedSelection: roomType.inventory === 0 ? [] : currentRatePlanSelection.checkoutBedSelection,
                        checkoutSmokingSelection: roomType.inventory === 0 ? [] : currentRatePlanSelection.checkoutSmokingSelection,
                        guestName: roomType.inventory === 0 ? [] : currentRatePlanSelection.guestName,
                        roomtype: {
                            ...currentRatePlanSelection.roomtype,
                        },
                    }
                    : {
                        reserved: 0,
                        rp_amount: 0,
                        view_mode: '001',
                        guest: null,
                        visibleInventory: roomType.inventory,
                        selected_variation: getDefaultVariation(ratePlan?.variations),
                        ratePlan,
                        guestName: [],
                        is_bed_configuration_enabled: roomType.is_bed_configuration_enabled,
                        roomtype: {
                            ...roomType,
                            physicalrooms: null,
                            rateplans: null,
                            availabilities: null,
                        },
                        checkoutVariations: [],
                        checkoutBedSelection: [],
                        checkoutSmokingSelection: [],
                    };
        });
    });
    booking_store.ratePlanSelections = ratePlanSelections;
    booking_store.resetBooking = false;
});
// -----------------------------------------------------------------------------
// State Mutators
// -----------------------------------------------------------------------------
/**
 * Partially updates the booked-by guest snapshot, preserving other properties.
 */
function updateBookedByGuest(params) {
    booking_store.bookedByGuest = {
        ...booking_store.bookedByGuest,
        ...params,
    };
}
/**
 * Updates the guest list assigned to a specific rate plan selection.
 */
function updateRoomGuest({ guest, ratePlanId, roomTypeId, ratePlanSelection, }) {
    booking_store.ratePlanSelections = {
        ...booking_store.ratePlanSelections,
        [roomTypeId]: {
            ...booking_store.ratePlanSelections[roomTypeId],
            [ratePlanId]: { ...ratePlanSelection, guest: [...guest] },
        },
    };
}
/**
 * Recomputes remaining visible inventory for a room type whenever selections change.
 */
function updateInventory(roomTypeId) {
    const roomTypeSelection = booking_store.ratePlanSelections[roomTypeId];
    if (!roomTypeSelection) {
        return;
    }
    const roomTypeData = booking_store.roomTypes.find(rt => rt.id === roomTypeId);
    if (!roomTypeData) {
        return;
    }
    const totalReserved = Object.values(roomTypeSelection).reduce((acc, ratePlan) => acc + ratePlan.reserved, 0);
    let hasChanges = false;
    const newRatePlans = Object.entries(roomTypeSelection).reduce((acc, [ratePlanId, ratePlan]) => {
        const roomsExcludingCurrent = totalReserved - ratePlan.reserved;
        const availableRooms = Math.max(roomTypeData.inventory - roomsExcludingCurrent, 0);
        if (ratePlan.visibleInventory !== availableRooms) {
            hasChanges = true;
            acc[ratePlanId] = { ...ratePlan, visibleInventory: availableRooms };
        }
        else {
            acc[ratePlanId] = ratePlan;
        }
        return acc;
    }, {});
    if (hasChanges) {
        booking_store.ratePlanSelections = {
            ...booking_store.ratePlanSelections,
            [roomTypeId]: newRatePlans,
        };
    }
}
/**
 * Returns true when any room type currently has at least one reservation selected.
 */
function hasAtLeastOneRoomSelected() {
    return Object.values(booking_store.ratePlanSelections).some(roomTypeSelection => Object.values(roomTypeSelection).some(ratePlan => ratePlan.reserved > 0));
}
/**
 * Applies a patch of values to the given room type & rate plan combination.
 */
function updateRoomParams({ ratePlanId, roomTypeId, params }) {
    booking_store.ratePlanSelections = {
        ...booking_store.ratePlanSelections,
        [Number(roomTypeId)]: {
            ...booking_store.ratePlanSelections[Number(roomTypeId)],
            [ratePlanId]: {
                ...booking_store.ratePlanSelections[roomTypeId][ratePlanId],
                ...params,
            },
        },
    };
}
/**
 * Reserves a number of rooms for a rate plan and bootstraps its selection entry if needed.
 */
function reserveRooms({ ratePlanId, roomTypeId, rooms, guest }) {
    const roomType = booking_store.roomTypes?.find(r => r.id === roomTypeId);
    if (!roomType) {
        throw new Error(`Invalid room type id ${roomTypeId}`);
    }
    const ratePlan = roomType.rateplans.find(r => r.id?.toString() === ratePlanId.toString());
    if (!ratePlan) {
        throw new Error(`Invalid rate plan ${ratePlanId},${roomTypeId}:${JSON.stringify(roomType.rateplans?.map(d => d.id))}`);
    }
    let newGuest = Array.from({ length: rooms }, () => ({ first_name: '', last_name: '', unit: null, bed_preference: null, infant_nbr: null }));
    if (guest) {
        newGuest = guest;
    }
    // Build on copies — mutating the store's nested objects in place bypasses change detection.
    const roomTypeSelection = { ...(booking_store.ratePlanSelections[roomTypeId] ?? {}) };
    if (!roomTypeSelection[ratePlanId]) {
        roomTypeSelection[ratePlanId] = {
            guestName: [],
            reserved: 0,
            view_mode: '001',
            rp_amount: 0,
            guest: newGuest,
            is_bed_configuration_enabled: roomType.is_bed_configuration_enabled,
            visibleInventory: 0,
            selected_variation: null,
            ratePlan,
            checkoutVariations: [],
            checkoutBedSelection: [],
            checkoutSmokingSelection: [],
            roomtype: {
                id: roomType.id,
                name: roomType.name,
                physicalrooms: null,
                rateplans: null,
                availabilities: null,
                inventory: roomType.inventory,
                rate: roomType.rate,
                bedding_setup: roomType.bedding_setup,
                smoking_option: roomType.smoking_option,
                is_bed_configuration_enabled: roomType.is_bed_configuration_enabled,
            },
        };
    }
    booking_store.ratePlanSelections = {
        ...booking_store.ratePlanSelections,
        [Number(roomTypeId)]: {
            ...roomTypeSelection,
            [ratePlanId]: {
                ...roomTypeSelection[ratePlanId],
                reserved: rooms,
                checkoutVariations: [],
                guest: newGuest,
            },
        },
    };
    updateInventory(roomTypeId);
}
// -----------------------------------------------------------------------------
// Selectors & Derived Data
// -----------------------------------------------------------------------------
/**
 * Safely retrieves the selection payload for a specific room type/rate plan pair.
 */
function getVisibleInventory(roomTypeId, ratePlanId) {
    if (!booking_store.ratePlanSelections || !booking_store.ratePlanSelections[roomTypeId]) {
        return {
            reserved: 0,
            guest: null,
            visibleInventory: 0,
            selected_variation: null,
            ratePlan: null,
            guestName: [],
            is_bed_configuration_enabled: false,
            checkoutVariations: [],
            checkoutBedSelection: [],
            checkoutSmokingSelection: [],
            rp_amount: 0,
            view_mode: '001',
            roomtype: null,
        };
    }
    return booking_store.ratePlanSelections[roomTypeId][ratePlanId];
}
/**
 * Generic setter for store keys when more specific helpers are unnecessary.
 */
function modifyBookingStore(key, value) {
    booking_store[key] = value;
}
/**
 * Sets (or clears) the physical unit + price chosen in the day-use step-1 unit list.
 */
function setDayUseSelection(selection) {
    booking_store.dayUseSelection = selection;
}
/**
 * Returns the amount displayed for a rate plan, honoring overrides and nightly view.
 */
async function getRatePlanDisplayAmount({ rateplanSelection, totalNights, index, bookingService, variationService, }) {
    if (rateplanSelection.is_amount_modified) {
        const net = rateplanSelection.view_mode === '001' ? rateplanSelection.rp_amount : rateplanSelection.rp_amount * totalNights;
        const tax = await bookingService.calculateExclusiveTax({
            property_id: calendar_data?.property?.id,
            amount: net,
        });
        return net + tax;
    }
    const guestInfo = rateplanSelection.guest ? rateplanSelection.guest[index] : null;
    let variation = rateplanSelection.selected_variation;
    if (guestInfo?.infant_nbr) {
        variation = variationService.getVariationBasedOnInfants({
            variations: rateplanSelection.ratePlan.variations,
            baseVariation: rateplanSelection.selected_variation,
            infants: guestInfo?.infant_nbr,
        });
    }
    return variation?.discounted_gross_amount ?? 0;
}
/**
 * Aggregates the total booking price combining all selected rate plans.
 */
async function getBookingTotalPrice() {
    const dateDiff = calculateDaysBetweenDates(booking_store.bookingDraft.dates.checkIn.format('YYYY-MM-DD'), booking_store.bookingDraft.dates.checkOut.format('YYYY-MM-DD'));
    const bookingService = new BookingService();
    const variationService = new VariationService();
    let totalPrice = 0;
    for (const roomTypeSelection of Object.values(booking_store.ratePlanSelections)) {
        for (const ratePlan of Object.values(roomTypeSelection)) {
            if (ratePlan.reserved === 0)
                continue;
            if (ratePlan.is_amount_modified) {
                // Modified amounts don't vary per room; avoid repeating the tax request for each room.
                const rateAmount = await getRatePlanDisplayAmount({
                    bookingService,
                    variationService,
                    index: 0,
                    rateplanSelection: ratePlan,
                    totalNights: dateDiff,
                });
                totalPrice += rateAmount * ratePlan.reserved;
                continue;
            }
            for (let roomIndex = 0; roomIndex < ratePlan.reserved; roomIndex++) {
                totalPrice += await getRatePlanDisplayAmount({
                    bookingService,
                    variationService,
                    index: roomIndex,
                    rateplanSelection: ratePlan,
                    totalNights: dateDiff,
                });
            }
        }
    }
    return Number(totalPrice.toFixed(2));
}
/**
 * Counts the number of reserved rooms across all rate plans.
 */
function calculateTotalRooms() {
    return Object.values(booking_store.ratePlanSelections).reduce((total, value) => {
        return (total +
            Object.values(value).reduce((innerTotal, ratePlan) => {
                if (ratePlan.reserved === 0) {
                    return innerTotal;
                }
                return innerTotal + ratePlan.reserved;
            }, 0));
    }, 0);
}
/**
 * Clears all reserved rooms and resets per-rate-plan metadata.
 */
function resetReserved() {
    const updatedSelections = Object.entries(booking_store.ratePlanSelections).reduce((acc, [roomTypeId, ratePlans]) => {
        const roomType = booking_store.roomTypes.find(rt => rt.id.toString() === roomTypeId.toString());
        acc[roomTypeId] = Object.entries(ratePlans).reduce((rpAcc, [ratePlanId, ratePlan]) => {
            const initialInventory = roomType?.inventory ?? ratePlan.roomtype?.inventory ?? ratePlan.visibleInventory;
            rpAcc[ratePlanId] = {
                ...ratePlan,
                reserved: 0,
                guest: null,
                guestName: [],
                checkoutVariations: [],
                checkoutBedSelection: [],
                checkoutSmokingSelection: [],
                visibleInventory: initialInventory ?? 0,
            };
            return rpAcc;
        }, {});
        return acc;
    }, {});
    booking_store.ratePlanSelections = { ...updatedSelections };
}
/**
 * Flags whether the booked-by guest fields were manually edited (for UX hints elsewhere).
 */
function setBookedByGuestManualEditState(isEdited) {
    booking_store.bookedByGuestManuallyEdited = isEdited;
}
/**
 * Returns a flat array of each reserved room along with its guest/context.
 */
function getReservedRooms() {
    const reservedRooms = [];
    Object.entries(booking_store.ratePlanSelections).forEach(([roomTypeId, ratePlans]) => {
        Object.entries(ratePlans).forEach(([ratePlanId, ratePlanSelection]) => {
            if (!ratePlanSelection.reserved) {
                return;
            }
            const guests = ratePlanSelection.guest ?? [];
            for (let reservationIndex = 0; reservationIndex < ratePlanSelection.reserved; reservationIndex++) {
                reservedRooms.push({
                    roomTypeId: Number(roomTypeId),
                    ratePlanId: Number(ratePlanId),
                    reservationIndex,
                    guest: guests[reservationIndex] ?? null,
                    ratePlanSelection,
                });
            }
        });
    });
    return reservedRooms;
}
/**
 * Syncs the primary guest's first or last name to the first reserved room,
 * but only if that field has not already been filled.
 */
function syncFirstRoomGuestName(field, value) {
    const firstRoom = getReservedRooms()[0];
    if (!firstRoom || !firstRoom.guest || firstRoom.guest[field]) {
        return;
    }
    const guests = [...(firstRoom.ratePlanSelection.guest ?? [])];
    guests[firstRoom.reservationIndex] = {
        ...guests[firstRoom.reservationIndex],
        [field]: value,
    };
    updateRoomGuest({
        ratePlanSelection: firstRoom.ratePlanSelection,
        ratePlanId: firstRoom.ratePlanId,
        roomTypeId: firstRoom.roomTypeId,
        guest: guests,
    });
}
/**
 * Fills empty first/last names on reserved rooms with a placeholder.
 * Meant to run right before validating/submitting a reservation with multiple rooms.
 */
function fillMissingReservedGuestNames(placeholder = 'tba') {
    Object.entries(booking_store.ratePlanSelections).forEach(([roomTypeId, ratePlans]) => {
        Object.entries(ratePlans).forEach(([ratePlanId, ratePlanSelection]) => {
            if (!ratePlanSelection.reserved || !ratePlanSelection.guest) {
                return;
            }
            let hasChanges = false;
            const guests = ratePlanSelection.guest.map((guest, index) => {
                if (index >= ratePlanSelection.reserved || !guest) {
                    return guest;
                }
                const needsFirstName = !guest.first_name?.trim();
                const needsLastName = !guest.last_name?.trim();
                if (!needsFirstName && !needsLastName) {
                    return guest;
                }
                hasChanges = true;
                return {
                    ...guest,
                    first_name: needsFirstName ? placeholder : guest.first_name,
                    last_name: needsLastName ? placeholder : guest.last_name,
                };
            });
            if (hasChanges) {
                updateRoomGuest({
                    ratePlanSelection,
                    ratePlanId: Number(ratePlanId),
                    roomTypeId: Number(roomTypeId),
                    guest: guests,
                });
            }
        });
    });
}

const NumberOrStringSchema = libExports.z.union([libExports.z.number(), libExports.z.string().optional()]);
const CurrencySchema$1 = libExports.z.object({
    id: libExports.z.number(),
});
const CurrencyWithCodeSchema = CurrencySchema$1.extend({
    code: libExports.z.string().optional(),
});
const ItemSchema$1 = libExports.z.object({
    amount: libExports.z.number(),
    type: libExports.z.string().optional(),
    key: libExports.z.union([libExports.z.number(), libExports.z.string().optional()]),
    description: libExports.z.string().optional().optional().default(''),
});
const TargetSchema = libExports.z.object({
    code: libExports.z.string().optional(),
    description: libExports.z.string().optional(),
});
libExports.z.object({
    unit_id: libExports.z.number(),
    from_date: libExports.z.string().optional(),
    to_date: libExports.z.string().optional(),
});
libExports.z.object({
    starter: libExports.z.string().optional(),
});
LanguageSchema.extend({
    booking_nbr: libExports.z.string().optional(),
    currency_id: libExports.z.number(),
    rate_plan_id: libExports.z.number(),
    room_type_id: libExports.z.number(),
    property_id: libExports.z.number(),
    is_preserve_history: libExports.z.boolean().optional(),
    room_identifier: libExports.z.string().optional().optional(),
});
libExports.z.object({
    booking_nbr: libExports.z.string().optional(),
    room_identifier: libExports.z.string().optional(),
    status: libExports.z.string().optional(),
});
LanguageSchema.extend({
    booking_nbr: libExports.z.string().optional(),
    currency_id: libExports.z.number(),
});
const RestrictionSchema = libExports.z.object({
    room_type_id: NumberOrStringSchema,
    night: libExports.z.string().optional(),
});
libExports.z.object({
    is_closed: libExports.z.boolean(),
    restrictions: libExports.z.array(RestrictionSchema),
    operation_type: libExports.z.string().optional().optional(),
});
libExports.z.object({
    book_nbr: libExports.z.string().optional(),
    status: libExports.z.string().optional(),
});
const AdultChildCountSchema = libExports.z.object({
    adult: libExports.z.number(),
    child: libExports.z.number(),
});
LanguageSchema.extend({
    from_date: libExports.z.string().optional(),
    to_date: libExports.z.string().optional(),
    propertyid: libExports.z.number(),
    adultChildCount: AdultChildCountSchema,
    room_type_ids: libExports.z.array(libExports.z.number()),
    room_type_ids_to_update: libExports.z.array(libExports.z.number()).optional(),
    rate_plan_ids: libExports.z.array(libExports.z.number()).optional(),
    currency: CurrencyWithCodeSchema,
    is_in_agent_mode: libExports.z.boolean().optional(),
    agent_id: NumberOrStringSchema.optional(),
});
const AvailabilityBracketSchema = libExports.z.object({
    from_date: libExports.z.string().optional(),
    to_date: libExports.z.string().optional(),
});
libExports.z.object({
    unit_id: libExports.z.number(),
    block_status_code: libExports.z.enum(['003', '004', '002']).optional(),
    description: libExports.z.string().optional().optional(),
    property_id: libExports.z.number(),
    brackets: libExports.z.array(AvailabilityBracketSchema),
});
const SetDepartureTimePropsSchema = libExports.z.object({
    property_id: libExports.z.number(),
    room_identifier: libExports.z.string().optional(),
    code: libExports.z.string().optional(),
});
libExports.z.object({
    service: libExports.z.custom(),
    booking_nbr: NumberOrStringSchema,
    is_remove: libExports.z.boolean(),
});
/*Arrivals */
const GetRoomsToCheckInPropsSchema = LanguageSchema.extend({
    property_id: libExports.z.string(),
    check_in_date: libExports.z.string(),
    page_index: libExports.z.number().default(1),
    page_size: libExports.z.number().default(10),
});
/*Departures */
const GetRoomsToCheckOutPropsSchema = LanguageSchema.extend({
    property_id: libExports.z.string(),
    check_out_date: libExports.z.string(),
    page_index: libExports.z.number().default(1),
    page_size: libExports.z.number().default(10),
});
/* INVOICE TYPES */
const GetBookingInvoiceInfoPropsSchema = LanguageSchema.extend({
    booking_nbr: libExports.z.string().optional(),
});
const VoidInvoicePropsSchema = libExports.z.object({
    invoice_nbr: libExports.z.string().optional(),
    reason: libExports.z.string().optional(),
    property_id: PropertyIdSchema,
});
const InvoiceSchema$1 = libExports.z.object({
    booking_nbr: libExports.z.string().optional(),
    currency: CurrencySchema$1,
    target: TargetSchema,
    Date: libExports.z.string().optional(),
    nbr: libExports.z.string().optional(),
    remark: libExports.z.string().optional(),
    billed_to_name: libExports.z.string().optional(),
    billed_to_tax: libExports.z.string().optional(),
    items: libExports.z.array(ItemSchema$1),
});
const IssueInvoicePropsSchema = libExports.z.object({
    is_proforma: libExports.z.boolean().optional().default(false),
    property_id: libExports.z.number(),
    invoice: InvoiceSchema$1,
});
const PrintInvoicePropsSchema = libExports.z.object({
    invoice_nbr: libExports.z.string().optional(),
    property_id: libExports.z.number(),
    mode: libExports.z.enum(['invoice', 'creditnote', 'proforma']),
    invoice: InvoiceSchema$1.optional(),
});
const ExposedGuestSchema = libExports.z.object({
    address: libExports.z.null(),
    alternative_email: libExports.z.null(),
    cci: libExports.z.null(),
    city: libExports.z.null(),
    country: libExports.z.null(),
    country_id: libExports.z.number(),
    country_phone_prefix: libExports.z.string(),
    dob: libExports.z.null(),
    email: libExports.z.string(),
    first_name: libExports.z.string(),
    id: libExports.z.number(),
    id_info: libExports.z.null(),
    is_main: libExports.z.boolean(),
    last_name: libExports.z.string(),
    mobile: libExports.z.string(),
    mobile_without_prefix: libExports.z.string(),
    nbr_confirmed_bookings: libExports.z.number(),
    notes: libExports.z.null(),
    password: libExports.z.null(),
    subscribe_to_news_letter: libExports.z.null(),
});
libExports.z.array(ExposedGuestSchema);
const SetHbPreferencePropsSchema = libExports.z.object({
    property_id: libExports.z.number(),
    room_identifier: libExports.z.string(),
    code: libExports.z.union([libExports.z.literal('001'), libExports.z.literal('002')]),
});
const CalculateExclusiveTaxPropsSchema = libExports.z.object({
    property_id: libExports.z.number().min(1),
    amount: libExports.z.number(),
    taxes_to_include: TaxTypesSchema,
});
const AckExposedRevisionPropsSchema = libExports.z.object({
    revision_id: libExports.z.number(),
});
const VoidPaymentPropsSchema = libExports.z.object({
    receipt_nbr: libExports.z.string(),
    booking_nbr: libExports.z.string(),
});
const CalculateOptimBaseGrossAmountParamsSchema = libExports.z.object({
    booking_nbr: libExports.z.string(),
});
const SimulateDirectBookingParamsSchema = libExports.z.object({
    booking_nbr: libExports.z.string(),
});
const DoDayUseParamsSchema = LanguageSchema.extend({
    is_to_block: libExports.z.boolean().optional().default(false),
    booking: libExports.z.object({
        property: libExports.z.object({
            id: libExports.z.number(),
        }),
        occupancy: libExports.z
            .object({
            adult_nbr: libExports.z.number().nullable(),
            children_nbr: libExports.z.number().nullable(),
            infant_nbr: libExports.z.number().nullable(),
        })
            .optional()
            .nullable(),
        currency: libExports.z.object({
            id: libExports.z.number(),
        }),
        source: libExports.z.object({
            code: libExports.z.string().min(1),
        }),
        guest: libExports.z.object({
            first_name: libExports.z.string().min(1),
            last_name: libExports.z.string().min(1),
            email: libExports.z.union([libExports.z.string().trim().email(), libExports.z.literal('')]),
            mobile: libExports.z.string(),
        }),
        from_date: libExports.z.string().min(1),
        to_date: libExports.z.string().min(1),
        status: libExports.z.object({
            code: libExports.z.string().min(1),
        }),
        remark: libExports.z.string(),
    }),
    extra_service: libExports.z.object({
        pr_id: libExports.z.number(),
        category: libExports.z.object({
            code: libExports.z.string().min(1),
        }),
        description: libExports.z.string().optional().default(''),
        start_date: libExports.z.string().min(1),
        end_date: libExports.z.string().min(1),
        from_time: libExports.z.string().min(1),
        to_time: libExports.z.string().min(1),
        net_amount: libExports.z.number(),
        tax_amount: libExports.z.number(),
        gross_amount: libExports.z.number(),
        currency_id: libExports.z.number(),
        price: libExports.z.number(),
    }),
});
const SetArrivalTimePropsSchema = libExports.z.object({
    property_id: PropertyIdSchema,
    room_identifier: libExports.z.string(),
    code: libExports.z.string(),
});
const GetCalendarDataParamsSchema = LanguageSchema.extend({
    propertyid: PropertyIdSchema,
    from_date: DateSchema,
    to_date: DateSchema,
});

const CurrencySchema = libExports.z.object({
    code: libExports.z.string(),
    id: libExports.z.number(),
    symbol: libExports.z.string(),
});
const StatusSchema = libExports.z.object({
    code: libExports.z.string(),
    description: libExports.z.any(),
});
const ItemSchema = libExports.z.object({
    amount: libExports.z.number(),
    booking_nbr: libExports.z.string(),
    currency: CurrencySchema,
    description: libExports.z.any(),
    invoice_nbr: libExports.z.string(),
    is_invoiceable: libExports.z.boolean(),
    key: libExports.z.number(),
    status: StatusSchema,
    system_id: libExports.z.number(),
    type: libExports.z.string(),
});
const CreditNoteSchema = libExports.z.object({
    date: libExports.z.string(),
    nbr: libExports.z.string(),
    reason: libExports.z.string(),
    system_id: libExports.z.string().nullable(),
    user: libExports.z.string().nullable(),
});
const InvoiceSchema = libExports.z.object({
    billed_to_name: libExports.z.any(),
    billed_to_tax: libExports.z.any(),
    booking_nbr: libExports.z.string(),
    credit_note: CreditNoteSchema.nullable(),
    currency: CurrencySchema,
    date: libExports.z.string(),
    items: libExports.z.array(ItemSchema),
    nbr: libExports.z.string(),
    pdf_url: libExports.z.any(),
    remark: libExports.z.string(),
    status: StatusSchema,
    system_id: libExports.z.number(),
    target: libExports.z.any(),
    user: libExports.z.string().nullable(),
    total_amount: libExports.z.any(),
});
const InvoiceableItemReasonSchema = libExports.z.object({
    code: libExports.z.enum(['001', '002', '003']),
    description: libExports.z.string().nullable(),
});
const InvoiceableItemSchema = libExports.z.object({
    amount: libExports.z.number(),
    booking_nbr: libExports.z.string(),
    currency: CurrencySchema,
    invoice_nbr: libExports.z.string().nullable(),
    is_invoiceable: libExports.z.boolean(),
    key: libExports.z.number(),
    status: libExports.z.any(),
    system_id: libExports.z.any(),
    reason: InvoiceableItemReasonSchema.nullable(),
    type: libExports.z.enum(['BSA', 'BSP', 'BSE', 'PAYMENT']),
});
const BookingInvoiceInfoSchema = libExports.z.object({
    invoiceable_items: libExports.z.array(InvoiceableItemSchema),
    invoices: libExports.z.array(InvoiceSchema).nullable(),
});

class BookingService {
    async unBlockUnitByPeriod(props) {
        const { data } = await axios.post(`/Unblock_Unit_By_Period`, props);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data;
    }
    async getNextValue(props) {
        const { data } = await axios.post(`/Get_Next_Value`, props);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data;
    }
    async getExposedApplicablePolicies(props) {
        const { data } = await axios.post(`/Get_Exposed_Applicable_Policies`, props);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result ?? [];
    }
    async handleExposedRoomInOut(props) {
        const { data } = await axios.post(`/Handle_Exposed_Room_InOut`, props);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data;
    }
    async handleRoomCheckout(props) {
        const { data } = await axios.post(`/Handle_Room_Checkout`, props);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data;
    }
    async GetPenaltyStatement(params) {
        const { data } = await axios.post('/Get_Penalty_Statement', params);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
    async setExposedRestrictionPerRoomType(params) {
        const { data } = await axios.post(`/Set_Exposed_Restriction_Per_Room_Type`, {
            operation_type: params.operation_type ?? 'close_open',
            ...params,
        });
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data;
    }
    async getLov() {
        const { data } = await axios.post(`/Get_LOV`, {});
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data;
    }
    async sendBookingConfirmationEmail(booking_nbr, language) {
        const { data } = await axios.post(`/Send_Booking_Confirmation_Email`, {
            booking_nbr,
            language,
        });
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
    /** Properties served by the V4 calendar endpoint, which returns `My_Result` as a JSON string. */
    getExposedCalendarRoute(propertyid) {
        const v4Candidates = new Set([373, 1221, 42, 26]);
        const isV4 = v4Candidates.has(Number(propertyid));
        return { route: isV4 ? 'Get_Exposed_Calendar_V4' : 'Get_Exposed_Calendar', isV4 };
    }
    async postExposedCalendar(params) {
        const payload = GetCalendarDataParamsSchema.parse(params);
        const { route, isV4 } = this.getExposedCalendarRoute(payload.propertyid);
        const { data } = await axios.post(`/${route}`, {
            ...payload,
            extras,
            include_sales_rate_plans: true,
        });
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        const res = isV4 ? JSON.parse(data.My_Result) : data.My_Result;
        return { payload, route, data, months: res.months };
    }
    /** Raw calendar days for the range, without the booking mapping `getCalendarData` does. */
    async fetchExposedCalendarDays(params) {
        const { months } = await this.postExposedCalendar(params);
        return (months ?? []).flatMap(month => month.days);
    }
    async getCalendarData(params) {
        try {
            const { payload, route, data, months } = await this.postExposedCalendar(params);
            const customMonths = [];
            const myBooking = await getMyBookings(months);
            const days = months
                .map(month => {
                customMonths.push({
                    daysCount: month.days.length,
                    monthName: month.description,
                    firstDayValue: month.days[0]?.value,
                });
                return month.days.map(day => {
                    return {
                        value: day.value,
                        dayDisplayName: day.description,
                        rate: day.room_types,
                        unassigned_units_nbr: day.unassigned_units_nbr,
                        occupancy: day.occupancy,
                    };
                });
            })
                .flat();
            return Promise.resolve({
                ExceptionCode: null,
                ExceptionMsg: '',
                My_Params_Get_Rooming_Data: {
                    AC_ID: payload.propertyid,
                    FROM: data[`My_Params_${route}`].from_date,
                    TO: data[`My_Params_${route}`].to_date,
                },
                days,
                months: customMonths,
                myBookings: myBooking,
                defaultMonths: months,
            });
        }
        catch (error) {
            console.error(error);
        }
    }
    async handleExposedRoomGuests(props) {
        const { data } = await axios.post('/Handle_Exposed_Room_Guests', props);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data;
    }
    async fetchGuest(email) {
        try {
            const { data } = await axios.post(`/Get_Exposed_Guest`, { email });
            if (data.ExceptionMsg !== '') {
                throw new Error(data.ExceptionMsg);
            }
            return data.My_Result;
        }
        catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }
    async changeExposedBookingStatus(props) {
        try {
            const { data } = await axios.post(`/Change_Exposed_Booking_Status`, props);
            if (data.ExceptionMsg !== '') {
                throw new Error(data.ExceptionMsg);
            }
            return data.My_Result;
        }
        catch (error) {
            throw new Error(error);
        }
    }
    async fetchPMSLogs(booking_nbr) {
        try {
            const { data } = await axios.post(`/Get_Exposed_PMS_Logs`, { booking_nbr });
            if (data.ExceptionMsg !== '') {
                throw new Error(data.ExceptionMsg);
            }
            return data.My_Result;
        }
        catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }
    async setHbPreference(props) {
        const payload = SetHbPreferencePropsSchema.parse(props);
        const { data } = await axios.post('/Set_HB_Preference', payload);
        return data;
    }
    async ackExposedRevision(props) {
        const payload = AckExposedRevisionPropsSchema.parse(props);
        const { data } = await axios.post('/Ack_Exposed_Revision', payload);
        return data;
    }
    async getExposedBookingEvents(booking_nbr) {
        try {
            const { data } = await axios.post(`/Get_Exposed_Booking_Events`, { booking_nbr });
            if (data.ExceptionMsg !== '') {
                throw new Error(data.ExceptionMsg);
            }
            return data.My_Result;
        }
        catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }
    async editExposedGuest(guest, book_nbr) {
        try {
            const { data } = await axios.post(`/Edit_Exposed_Guest`, { ...guest, book_nbr });
            if (data.ExceptionMsg !== '') {
                throw new Error(data.ExceptionMsg);
            }
            return data.My_Result;
        }
        catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }
    async getBookingAvailability(props) {
        try {
            const { adultChildCount, currency, is_backend = true, skip_store, ...rest } = props;
            const { data } = await axios.post(`/Check_Availability`, {
                ...rest,
                adult_nbr: adultChildCount.adult,
                child_nbr: adultChildCount.child,
                currency_ref: currency.code,
                skip_getting_assignable_units: !calendar_data.is_frontdesk_enabled,
                is_backend: is_backend,
            });
            if (data.ExceptionMsg !== '') {
                throw new Error(data.ExceptionMsg);
            }
            const results = this.modifyRateplans(this.sortRoomTypes(data['My_Result'], { adult_nbr: Number(adultChildCount.adult), child_nbr: Number(adultChildCount.child) }));
            if (!skip_store) {
                booking_store.roomTypes = [...results];
                booking_store.tax_statement = { message: data.My_Result.tax_statement };
            }
            return results;
        }
        catch (error) {
            console.error(error);
            throw new Error(error);
        }
    }
    async calculateExclusiveTax(props) {
        const payload = CalculateExclusiveTaxPropsSchema.parse(props);
        const { data } = await axios.post('/Calculate_Exclusive_Tax', payload);
        return data.My_Result ?? 0;
    }
    sortRoomTypes(roomTypes, userCriteria) {
        return roomTypes.sort((a, b) => {
            // Priority to available rooms
            if (a.is_available_to_book && !b.is_available_to_book)
                return -1;
            if (!a.is_available_to_book && b.is_available_to_book)
                return 1;
            // Check for variations where is_calculated is true and amount is 0 or null
            const zeroCalculatedA = a.rateplans?.some(plan => plan.variations?.some(variation => variation.discounted_amount === 0 || variation.discounted_amount === null));
            const zeroCalculatedB = b.rateplans?.some(plan => plan.variations?.some(variation => variation.discounted_amount === 0 || variation.discounted_amount === null));
            // Prioritize these types to be before inventory 0 but after all available ones
            if (zeroCalculatedA && !zeroCalculatedB)
                return 1;
            if (!zeroCalculatedA && zeroCalculatedB)
                return -1;
            // Check for exact matching variations based on user criteria
            const matchA = a.rateplans?.some(plan => plan.variations?.some(variation => variation.adult_nbr === userCriteria.adult_nbr && variation.child_nbr === userCriteria.child_nbr));
            const matchB = b.rateplans?.some(plan => plan.variations?.some(variation => variation.adult_nbr === userCriteria.adult_nbr && variation.child_nbr === userCriteria.child_nbr));
            if (matchA && !matchB)
                return -1;
            if (!matchA && matchB)
                return 1;
            // Sort by the highest variation amount
            const maxVariationA = Math.max(...a.rateplans.flatMap(plan => plan.variations?.map(variation => variation.discounted_amount ?? 0)));
            const maxVariationB = Math.max(...b.rateplans.flatMap(plan => plan.variations?.map(variation => variation.discounted_amount ?? 0)));
            if (maxVariationA < maxVariationB)
                return -1;
            if (maxVariationA > maxVariationB)
                return 1;
            return 0;
        });
    }
    modifyRateplans(roomTypes) {
        return roomTypes?.map(rt => ({ ...rt, rateplans: rt.rateplans?.map(rp => ({ ...rp, variations: this.sortVariations(rp?.variations ?? []) })) }));
    }
    sortVariations(variations) {
        return variations.sort((a, b) => {
            if (a.adult_nbr !== b.adult_nbr) {
                return b.adult_nbr - a.adult_nbr;
            }
            return b.child_nbr - a.child_nbr;
        });
    }
    async getCountries(language) {
        try {
            const { data } = await axios.post(`/Get_Exposed_Countries`, {
                language,
            });
            if (data.ExceptionMsg !== '') {
                throw new Error(data.ExceptionMsg);
            }
            return data.My_Result;
        }
        catch (error) {
            console.error(error);
            throw new Error(error);
        }
    }
    async doBookingExtraService({ booking_nbr, service, is_remove }) {
        const { data } = await axios.post(`/Do_Booking_Extra_Service`, { ...service, booking_nbr, is_remove });
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
    async setArrivalTime(props) {
        const payload = SetArrivalTimePropsSchema.parse(props);
        const { data } = await axios.post(`/Set_Arrival_Time`, payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
    async getUserDefaultCountry() {
        try {
            let payload = { IP: '' };
            if (calendar_data?.property?.id) {
                payload = { ...payload, id: calendar_data.property.id };
            }
            const { data } = await axios.post(`/Get_Country_By_IP`, payload);
            if (data.ExceptionMsg !== '') {
                throw new Error(data.ExceptionMsg);
            }
            return data['My_Result'];
        }
        catch (error) {
            console.error(error);
            throw new Error(error);
        }
    }
    async blockUnit(params) {
        try {
            const { data } = await axios.post(`/Block_Exposed_Unit`, params);
            if (data.ExceptionMsg !== '') {
                throw new Error(data.ExceptionMsg);
            }
            console.log(data);
            return data['My_Params_Block_Exposed_Unit'];
        }
        catch (error) {
            console.error(error);
            throw new Error(error);
        }
    }
    async blockAvailabilityForBrackets(params) {
        try {
            const { data } = await axios.post(`/Block_Availability_For_Brackets`, params);
            if (data.ExceptionMsg !== '') {
                throw new Error(data.ExceptionMsg);
            }
            return data;
        }
        catch (error) {
            console.error(error);
            throw new Error(error);
        }
    }
    async setDepartureTime(props) {
        const payload = SetDepartureTimePropsSchema.parse(props);
        const { data } = await axios.post('/Set_Departure_Time', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data;
    }
    async getUserInfo(email) {
        try {
            const { data } = await axios.post(`/GET_EXPOSED_GUEST`, {
                email,
            });
            if (data.ExceptionMsg !== '') {
                throw new Error(data.ExceptionMsg);
            }
            return data.My_Result;
        }
        catch (error) {
            console.error(error);
            throw new Error(error);
        }
    }
    async getExposedBooking({ booking_nbr, language, withExtras = true, include_dp_pricing, is_calculate_totals = false, extras: _extras = extras, }) {
        try {
            const { data } = await axios.post(`/Get_Exposed_Booking`, {
                booking_nbr,
                language,
                is_calculate_totals,
                is_check_invoice_info: calendar_data?.property?.is_frontdesk_enabled,
                extras: withExtras ? _extras : null,
                is_calculate_dp_effect: include_dp_pricing,
                is_get_financial_snapshot: true,
            });
            if (data.ExceptionMsg !== '') {
                throw new Error(data.ExceptionMsg);
            }
            return { ...data.My_Result, rooms: data.My_Result.rooms ?? [] };
        }
        catch (error) {
            console.error(error);
        }
    }
    /** One entry per night from `from_date` up to (not including) `to_date`, both `YYYY-MM-DD`. */
    generateDays(from_date, to_date, amount) {
        const days = [];
        for (let date = from_date; date < to_date; date = addDaysISO(date, 1)) {
            days.push({ date, amount, cost: null });
        }
        return days;
    }
    calculateTotalRate(rate, totalNights, isRateModified, preference) {
        if (isRateModified && preference === 2) {
            return +rate;
        }
        return +rate / +totalNights;
    }
    async fetchExposedGuest(email, property_id) {
        try {
            const { data } = await axios.post(`/Fetch_Exposed_Guests`, {
                email,
                property_id,
            });
            if (data.ExceptionMsg !== '') {
                throw new Error(data.ExceptionMsg);
            }
            return data['My_Result'];
        }
        catch (error) {
            console.error(error);
            throw new Error(error);
        }
    }
    async fetchExposedBookings(booking_nbr, property_id, from_date, to_date) {
        try {
            const { data } = await axios.post(`/Fetch_Exposed_Bookings`, {
                booking_nbr,
                property_id,
                from_date,
                to_date,
            });
            if (data.ExceptionMsg !== '') {
                throw new Error(data.ExceptionMsg);
            }
            return data['My_Result'];
        }
        catch (error) {
            console.error(error);
            throw new Error(error);
        }
    }
    async voidPayment(props) {
        const payload = VoidPaymentPropsSchema.parse(props);
        const { data } = await axios.post('/Void_Payment', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data;
    }
    async getPCICardInfoURL(BOOK_NBR) {
        try {
            const { data } = await axios.post(`/Get_PCI_Card_Info_URL`, {
                BOOK_NBR,
            });
            if (data.ExceptionMsg !== '') {
                throw new Error(data.ExceptionMsg);
            }
            return data['My_Result'];
        }
        catch (error) {
            console.error(error);
            throw new Error(error);
        }
    }
    async doReservation(body) {
        const { data } = await axios.post(`/DoReservation`, { ...body, extras: body.extras ? body.extras : extras });
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        console.log(data['My_Result']);
        return data['My_Result'];
    }
    async bookUser({ bookedByInfoData, check_in, currency, extras = null, fromDate, guestData, pickup_info, propertyid, rooms, source, toDate, totalNights, arrivalTime, bookingNumber, defaultGuest, identifier, pr_id, }) {
        try {
            const fromDateStr = fromDate;
            const toDateStr = toDate;
            let guest = {
                email: bookedByInfoData.email === '' ? null : bookedByInfoData.email || null,
                first_name: bookedByInfoData.firstName,
                last_name: bookedByInfoData.lastName,
                country_id: bookedByInfoData.countryId === '' ? null : bookedByInfoData.countryId,
                city: null,
                mobile: bookedByInfoData.contactNumber === null ? '' : bookedByInfoData.contactNumber,
                phone_prefix: null,
                address: '',
                dob: null,
                subscribe_to_news_letter: bookedByInfoData.emailGuest || false,
                cci: bookedByInfoData.cardNumber
                    ? {
                        nbr: bookedByInfoData.cardNumber,
                        holder_name: bookedByInfoData.cardHolderName,
                        expiry_month: bookedByInfoData.expiryMonth,
                        expiry_year: bookedByInfoData.expiryYear,
                    }
                    : null,
            };
            if (defaultGuest) {
                guest = { ...defaultGuest, email: defaultGuest.email === '' ? null : defaultGuest.email };
            }
            if (bookedByInfoData.id) {
                guest = { ...guest, id: bookedByInfoData.id };
            }
            const body = {
                assign_units: true,
                check_in,
                is_pms: true,
                is_direct: true,
                is_in_loyalty_mode: false,
                promo_key: null,
                extras,
                booking: {
                    booking_nbr: bookingNumber || '',
                    from_date: fromDateStr,
                    to_date: toDateStr,
                    remark: bookedByInfoData.message || null,
                    property: {
                        id: propertyid,
                    },
                    source,
                    currency,
                    arrival: { code: arrivalTime ? arrivalTime : bookedByInfoData.selectedArrivalTime },
                    guest,
                    rooms: [
                        ...guestData.map(data => ({
                            identifier: identifier || null,
                            roomtype: {
                                id: data.roomCategoryId,
                                name: data.roomCategoryName,
                                physicalrooms: null,
                                rateplans: null,
                                availabilities: null,
                                inventory: data.inventory,
                                rate: data.rate / totalNights,
                            },
                            rateplan: {
                                id: data.ratePlanId,
                                name: data.ratePlanName,
                                rate_restrictions: null,
                                variations: null,
                                cancelation: data.cancelation,
                                guarantee: data.guarantee,
                            },
                            unit: typeof pr_id === 'undefined' && data.roomId === '' ? null : { id: +pr_id || +data.roomId },
                            occupancy: {
                                adult_nbr: data.adultCount,
                                children_nbr: data.childrenCount,
                                infant_nbr: null,
                            },
                            bed_preference: data.preference,
                            from_date: fromDateStr,
                            to_date: toDateStr,
                            notes: null,
                            days: this.generateDays(fromDateStr, toDateStr, this.calculateTotalRate(data.rate, totalNights, data.isRateModified, data.rateType)),
                            guest: {
                                email: null,
                                first_name: data.guestName,
                                last_name: null,
                                country_id: null,
                                city: null,
                                mobile: null,
                                address: null,
                                dob: null,
                                subscribe_to_news_letter: null,
                            },
                        })),
                        ...rooms,
                    ],
                },
                pickup_info,
            };
            console.log('book user payload', body);
            // const result = await this.doReservation(body);
            // return result;
        }
        catch (error) {
            console.error(error);
            throw new Error(error);
        }
    }
    /*Arrivals*/
    async getRoomsToCheckIn(props) {
        const payload = GetRoomsToCheckInPropsSchema.parse(props);
        const { data } = await axios.post('/Get_Rooms_To_Check_In', payload);
        return { bookings: data.My_Result, total_count: data.My_Params_Get_Rooms_To_Check_In?.total_count };
    }
    async getRoomsToCheckout(props) {
        const payload = GetRoomsToCheckOutPropsSchema.parse(props);
        const { data } = await axios.post('/Get_Rooms_To_Check_Out', payload);
        return { bookings: data.My_Result, total_count: data.My_Params_Get_Rooms_To_Check_Out?.total_count };
    }
    /*Departures */
    /* INVOICE */
    async getBookingInvoiceInfo(props) {
        const payload = GetBookingInvoiceInfoPropsSchema.parse(props);
        const { data } = await axios.post('/Get_Booking_Invoice_Info', payload);
        return BookingInvoiceInfoSchema.parse(data.My_Result);
    }
    async issueInvoice(props) {
        const p = IssueInvoicePropsSchema.parse(props);
        const { data } = await axios.post('/Issue_Invoice', p);
        return data;
    }
    async voidInvoice(props) {
        const payload = VoidInvoicePropsSchema.parse(props);
        const { data } = await axios.post('/Void_Invoice', payload);
        return data;
    }
    async printInvoice(props) {
        const payload = PrintInvoicePropsSchema.parse(props);
        const { data } = await axios.post('/Print_Invoice', payload);
        return data;
    }
    async calculateOptimBaseGrossAmount(params) {
        const payload = CalculateOptimBaseGrossAmountParamsSchema.parse(params);
        const { data } = await axios.post(`/Calculate_Optim_Base_Gross_Amount`, payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data['My_Result'];
    }
    async simulateDirectBooking(params) {
        const payload = SimulateDirectBookingParamsSchema.parse(params);
        const { data } = await axios.post(`/Simulate_Direct_Booking`, payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data['My_Result'];
    }
    async doDayUse(params) {
        const payload = DoDayUseParamsSchema.parse(params);
        const { data } = await axios.post('/Do_Day_Use', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data['My_Result'];
    }
}

export { BookingService as B, VariationService as V, resetReserved as a, booking_store as b, calculateTotalRooms as c, setBookingSelectOptions as d, reserveRooms as e, setBookedByGuestManualEditState as f, getVisibleInventory as g, updateBookedByGuest as h, updateRoomParams as i, setDayUseSelection as j, fillMissingReservedGuestNames as k, getReservedRooms as l, modifyBookingStore as m, resetAvailability as n, hasAtLeastOneRoomSelected as o, getBookingTotalPrice as p, syncFirstRoomGuestName as q, resetBookingStore as r, setBookingDraft as s, bookedByGuestBaseData as t, updateRoomGuest as u };
