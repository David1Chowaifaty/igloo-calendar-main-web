'use strict';

var axios = require('./axios-EresIryl.js');
var utils = require('./utils-rlC-4-Fr.js');
var index = require('./index-CLqkDPTC.js');
var commonSchemas = require('./commonSchemas-C9ysfI69.js');

const AssignUnitParamsSchema = index.libExports.z.object({
    booking_nbr: commonSchemas.BookingNumberSchema,
    identifier: index.libExports.z.string(),
    pr_id: index.libExports.z.number().int(),
    check_in: index.libExports.z.boolean(),
});
const GetAggregatedUnAssignedRoomsByDateRangeParamsSchema = commonSchemas.LanguageSchema.extend({
    propertyid: commonSchemas.PropertyIdSchema,
    from_date: commonSchemas.DateSchema,
    to_date: commonSchemas.DateSchema,
});

class UnassignedUnitsService {
    async assignUnit(props) {
        try {
            const payload = AssignUnitParamsSchema.parse(props);
            const { data } = await axios.axios.post(`/Assign_Exposed_Room`, {
                ...payload,
                extras: utils.extras,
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
        const { data } = await axios.axios.post('/Get_UnAssigned_Dates_Light', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
}

exports.UnassignedUnitsService = UnassignedUnitsService;
