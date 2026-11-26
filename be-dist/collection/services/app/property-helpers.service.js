import booking_store from "../../stores/booking";
import axios from "axios";
import { addDays, format } from "date-fns";
import { PropertyService } from "../api/property.service";
import app_store from "../../stores/app.store";
import { PickupService } from "./pickup.service";
export class PropertyHelpers {
    async convertPickup(pickup, hasDifferentCurrency) {
        var _a;
        let selected_option = pickup.selected_option;
        let total = Number(pickup.due_upon_booking);
        let currency = app_store.property.currency;
        if (hasDifferentCurrency) {
            const pickupService = new PickupService();
            const propertyService = new PropertyService();
            const { pickup_service } = await propertyService.getExposedProperty({
                sync: false,
                id: app_store.property.id,
                currency_id: app_store.property.currency.code,
                aname: '',
                language: 'en',
                perma_link: '',
            });
            selected_option = pickup_service.allowed_options.find(o => o.id === pickup.selected_option.id);
            total = Number(pickupService
                .updateDue({
                amount: selected_option.amount,
                code: selected_option.pricing_model.code,
                numberOfPersons: pickupService.calculateTotalPersons(),
                number_of_vehicles: pickup.number_of_vehicles,
            })
                .toFixed(2));
        }
        let res = {};
        const [hour, minute] = pickup.arrival_time.split(':');
        res = {
            booking_nbr: null,
            is_remove: false,
            currency,
            date: pickup.arrival_date.format('YYYY-MM-DD'),
            details: pickup.flight_details || null,
            hour: Number(hour),
            minute: Number(minute),
            nbr_of_units: pickup.number_of_vehicles,
            selected_option,
            total,
            agent: booking_store.bookingAvailabilityParams.agent ? { id: (_a = booking_store.bookingAvailabilityParams.agent) === null || _a === void 0 ? void 0 : _a.id } : null,
        };
        return res;
    }
    updateBookingStore(data) {
        try {
            const newRoomtypes = data.My_Result;
            const { adult_nbr, child_nbr } = data.My_Params_Check_Availability;
            const sortedRoomTypes = this.sortRoomTypes(newRoomtypes, { adult_nbr, child_nbr });
            booking_store.roomTypes = [...sortedRoomTypes.map(rt => { var _a; return (Object.assign(Object.assign({}, rt), { rateplans: (_a = rt.rateplans) === null || _a === void 0 ? void 0 : _a.map(rp => { var _a; return (Object.assign(Object.assign({}, rp), { variations: this.sortVariations((_a = rp === null || rp === void 0 ? void 0 : rp.variations) !== null && _a !== void 0 ? _a : []) })); }) })); })];
            booking_store.enableBooking = true;
        }
        catch (error) {
            console.error(error);
        }
    }
    collectRoomTypeIds(props) {
        return props.rt_id ? [props.rt_id] : [];
    }
    collectRatePlanIds(props) {
        return props.rp_id ? [props.rp_id] : [];
    }
    generateDays(from_date, to_date, amount) {
        const endDate = to_date;
        let currentDate = from_date;
        const days = [];
        while (currentDate < endDate) {
            days.push({
                date: format(currentDate, 'yyyy-MM-dd'),
                amount: amount,
                cost: null,
            });
            currentDate = addDays(currentDate, 1);
        }
        return days;
    }
    extractFirstNameAndLastName(index, guestName) {
        const names = guestName[index].split(' ');
        return { first_name: names[0] || null, last_name: names[1] || null };
    }
    async fetchAvailabilityData(props, roomtypeIds, rateplanIds) {
        const response = await axios.post(`/Check_Availability`, Object.assign(Object.assign({}, props), { from_date: props.from_date.locale('en').format('YYYY-MM-DD'), to_date: props.to_date.locale('en').format('YYYY-MM-DD'), room_type_ids: roomtypeIds, rate_plan_ids: rateplanIds, skip_getting_assignable_units: true, is_specific_variation: true, is_backend: false }));
        const result = response.data;
        if (result.ExceptionMsg !== '') {
            throw new Error(result.ExceptionMsg);
        }
        return result;
    }
    sortRoomTypes(roomTypes, userCriteria) {
        const getRatePlanPrices = (rateplan) => {
            var _a;
            return (_a = rateplan.flatMap(plan => { var _a; return (_a = plan.variations) === null || _a === void 0 ? void 0 : _a.map(variation => { var _a; return (_a = variation.discounted_amount) !== null && _a !== void 0 ? _a : 0; }); })) === null || _a === void 0 ? void 0 : _a.filter(Boolean);
        };
        return roomTypes.sort((a, b) => {
            var _a, _b;
            // Priority to available rooms
            if (a.is_available_to_book && !b.is_available_to_book)
                return -1;
            if (!a.is_available_to_book && b.is_available_to_book)
                return 1;
            // Check for exact matching variations based on user criteria
            const matchA = (_a = a.rateplans) === null || _a === void 0 ? void 0 : _a.some(plan => { var _a; return (_a = plan.variations) === null || _a === void 0 ? void 0 : _a.some(variation => variation.adult_nbr === userCriteria.adult_nbr && variation.child_nbr === userCriteria.child_nbr); });
            const matchB = (_b = b.rateplans) === null || _b === void 0 ? void 0 : _b.some(plan => { var _a; return (_a = plan.variations) === null || _a === void 0 ? void 0 : _a.some(variation => variation.adult_nbr === userCriteria.adult_nbr && variation.child_nbr === userCriteria.child_nbr); });
            if (matchA && !matchB)
                return -1;
            if (!matchA && matchB)
                return 1;
            // Sort by the highest variation amount
            const maxVariationA = Math.max(...getRatePlanPrices(a.rateplans));
            const maxVariationB = Math.max(...getRatePlanPrices(b.rateplans));
            if (maxVariationA < maxVariationB)
                return -1;
            if (maxVariationA > maxVariationB)
                return 1;
            //Sort by roomtype name
            const rtName1 = a.name.toLowerCase();
            const rtName2 = b.name.toLowerCase();
            if (rtName1 < rtName2) {
                return -1;
            }
            if (rtName1 > rtName2) {
                return 1;
            }
            return 0;
        });
    }
    // private sortRoomTypes(roomTypes: RoomType[], userCriteria: { adult_nbr: number; child_nbr: number }): RoomType[] {
    //   return roomTypes.sort((a, b) => {
    //     // Priority to available rooms
    //     if (a.is_available_to_book && !b.is_available_to_book) return -1;
    //     if (!a.is_available_to_book && b.is_available_to_book) return 1;
    //     // Check for variations where is_calculated is true and amount is 0 or null
    //     const zeroCalculatedA = a.rateplans?.some(plan => plan.variations?.some(variation => variation.discounted_amount === 0 || variation.discounted_amount === null));
    //     const zeroCalculatedB = b.rateplans?.some(plan => plan.variations?.some(variation => variation.discounted_amount === 0 || variation.discounted_amount === null));
    //     // Prioritize these types to be before inventory 0 but after all available ones
    //     if (zeroCalculatedA && !zeroCalculatedB) return 1;
    //     if (!zeroCalculatedA && zeroCalculatedB) return -1;
    //     // Check for exact matching variations based on user criteria
    //     const matchA = a.rateplans?.some(plan =>
    //       plan.variations?.some(variation => variation.adult_nbr === userCriteria.adult_nbr && variation.child_nbr === userCriteria.child_nbr),
    //     );
    //     const matchB = b.rateplans?.some(plan =>
    //       plan.variations?.some(variation => variation.adult_nbr === userCriteria.adult_nbr && variation.child_nbr === userCriteria.child_nbr),
    //     );
    //     if (matchA && !matchB) return -1;
    //     if (!matchA && matchB) return 1;
    //     // Sort by the highest variation amount
    //     const maxVariationA = Math.max(...a.rateplans.flatMap(plan => plan.variations?.map(variation => variation.discounted_amount ?? 0)));
    //     const maxVariationB = Math.max(...b.rateplans.flatMap(plan => plan.variations?.map(variation => variation.discounted_amount ?? 0)));
    //     if (maxVariationA < maxVariationB) return -1;
    //     if (maxVariationA > maxVariationB) return 1;
    //     return 0;
    //   });
    // }
    sortVariations(variations) {
        return variations.sort((a, b) => {
            // Sort by adult_nbr in descending order first
            if (b.adult_nbr !== a.adult_nbr) {
                return b.adult_nbr - a.adult_nbr;
            }
            // If adult_nbr is the same, sort by child_nbr in descending order
            return b.child_nbr - a.child_nbr;
        });
    }
}
//# sourceMappingURL=property-helpers.service.js.map
