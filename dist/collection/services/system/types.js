import { z } from "zod";
import { DateSchema } from "../commonSchemas";
/**
 * Params for `Get_Exposed_Ota_Rate_Parity_Alert` (Superadmin / MPO only).
 * `run_date` and `checkin_date` default to `null`, letting the BLC pick the latest run and its check-in date.
 */
export const GetExposedOtaRateParityAlertParamsSchema = z.object({
    run_date: DateSchema.nullable().optional().default(null),
    checkin_date: DateSchema.nullable().optional().default(null),
    max_channels: z.number().int().positive().optional().default(5),
});
