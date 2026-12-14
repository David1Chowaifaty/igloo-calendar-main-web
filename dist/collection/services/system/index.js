import axios from "axios";
import { GetExposedOtaRateParityAlertParamsSchema } from "./types";
export class SystemService {
    async validateOTP(params) {
        const { data } = await axios.post('/Validate_Exposed_OTP', params);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data;
    }
    async resendOTP(params) {
        const { data } = await axios.post('/Resend_Exposed_OTP', params);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data;
    }
    async checkOTPNecessity(params) {
        const { data } = await axios.post('/Check_OTP_Necessity', params);
        return data;
    }
    async getExposedCurrencies() {
        const { data } = await axios.post('/Get_Exposed_Currencies', {});
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
    /** Google Hotels rate parity alert. Restricted to Superadmin (USER_TYPE_CODE '1') and MPO ('4'). */
    async getExposedOtaRateParityAlert(params = {}) {
        const payload = GetExposedOtaRateParityAlertParamsSchema.parse(params);
        const { data } = await axios.post('/Get_Exposed_Ota_Rate_Parity_Alert', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
}
