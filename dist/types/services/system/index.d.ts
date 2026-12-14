import { ICurrency } from "../../models/property";
import { GetExposedOtaRateParityAlertParams, RateParityAlert } from './types';
export declare class SystemService {
    validateOTP(params: {
        METHOD_NAME: string;
        OTP: string;
    }): Promise<any>;
    resendOTP(params: {
        METHOD_NAME: string;
    }): Promise<any>;
    checkOTPNecessity(params: {
        METHOD_NAME: string;
    }): Promise<any>;
    getExposedCurrencies(): Promise<ICurrency[]>;
    /** Google Hotels rate parity alert. Restricted to Superadmin (USER_TYPE_CODE '1') and MPO ('4'). */
    getExposedOtaRateParityAlert(params?: GetExposedOtaRateParityAlertParams): Promise<RateParityAlert>;
}
