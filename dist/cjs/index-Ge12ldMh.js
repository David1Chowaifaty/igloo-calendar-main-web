'use strict';

var axios = require('./axios-EresIryl.js');
var index = require('./index-CLqkDPTC.js');
var commonSchemas = require('./commonSchemas-DZjzbV_j.js');

/**
 * Params for `Get_Exposed_Ota_Rate_Parity_Alert` (Superadmin / MPO only).
 * `run_date` and `checkin_date` default to `null`, letting the BLC pick the latest run and its check-in date.
 * `specific_property_id` limits the run to one property; it's left out of the request when not given.
 */
const GetExposedOtaRateParityAlertParamsSchema = index.libExports.z.object({
    specific_property_id: index.libExports.z.number().int().positive().optional(),
    run_date: commonSchemas.DateSchema.nullable().optional().default(null),
    checkin_date: commonSchemas.DateSchema.nullable().optional().default(null),
    max_channels: index.libExports.z.number().int().positive().optional().default(5),
});

class SystemService {
    async validateOTP(params) {
        const { data } = await axios.axios.post('/Validate_Exposed_OTP', params);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data;
    }
    async resendOTP(params) {
        const { data } = await axios.axios.post('/Resend_Exposed_OTP', params);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data;
    }
    async checkOTPNecessity(params) {
        const { data } = await axios.axios.post('/Check_OTP_Necessity', params);
        return data;
    }
    async getExposedCurrencies() {
        const { data } = await axios.axios.post('/Get_Exposed_Currencies', {});
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
    /** Google Hotels rate parity alert. Restricted to Superadmin (USER_TYPE_CODE '1') and MPO ('4'). */
    async getExposedOtaRateParityAlert(params = {}) {
        const payload = GetExposedOtaRateParityAlertParamsSchema.parse(params);
        const { data } = await axios.axios.post('/Get_Exposed_Ota_Rate_Parity_Alert', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
}

exports.SystemService = SystemService;
