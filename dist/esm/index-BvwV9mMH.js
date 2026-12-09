import { a as axios } from './axios-B50ozOIF.js';
import { e as extras } from './utils-CReTU-Oq.js';
import { l as libExports } from './index-DeW5X45W.js';
import { B as BookingNumberSchema, L as LanguageSchema, D as DateSchema, P as PropertyIdSchema } from './commonSchemas-D5MFbfV4.js';

const AssignUnitParamsSchema = libExports.z.object({
    booking_nbr: BookingNumberSchema,
    identifier: libExports.z.string(),
    pr_id: libExports.z.number().int(),
    check_in: libExports.z.boolean(),
});
const GetAggregatedUnAssignedRoomsByDateRangeParamsSchema = LanguageSchema.extend({
    propertyid: PropertyIdSchema,
    from_date: DateSchema,
    to_date: DateSchema,
});

class UnassignedUnitsService {
    async assignUnit(props) {
        try {
            const payload = AssignUnitParamsSchema.parse(props);
            const { data } = await axios.post(`/Assign_Exposed_Room`, {
                ...payload,
                extras,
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
    async getAggregatedUnAssignedRoomsByDateRange(params) {
        const payload = GetAggregatedUnAssignedRoomsByDateRangeParamsSchema.parse(params);
        const { data } = await axios.post('/Get_UnAssigned_Dates_Light', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
}

export { UnassignedUnitsService as U };
