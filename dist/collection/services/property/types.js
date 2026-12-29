import moment from "moment";
import { z } from "zod";
import { BookingNumberSchema, DateSchema, PropertyIdSchema, TaxTypesSchema } from "../commonSchemas";
export const SetPropertyCalendarExtraParamsSchema = z.object({
    property_id: PropertyIdSchema,
    value: z.string(),
});
export const SetAcExtraParamsSchema = z.object({
    AC_ID: PropertyIdSchema,
    EXTRA_KEY: z.string(),
    EXTRA_VALUE: z.string(),
});
export const AllowedPropertiesSchema = z.array(z.object({ id: z.number(), name: z.string() })).nullable();
export const SetRoomCalendarExtraParamsSchema = z.object({
    property_id: PropertyIdSchema,
    room_identifier: z.string(),
    value: z.string(),
});
export const FetchNotificationsParamsSchema = z.object({
    property_id: z.coerce.number(),
});
export const FetchNotificationsResultSchema = z.array(z.object({ message: z.string(), type: z.enum(['financial', 'availability_alert']) }));
export const ExposedRectifierParamsSchema = z.object({
    property_id: PropertyIdSchema,
    room_type_ids: z.array(z.number()).min(1),
    from: z.string().refine(date => {
        const _date = moment(date, 'YYYY-MM-DD');
        if (!moment.isMoment(_date)) {
            return false;
        }
        return true;
    }),
    to: z.string().refine(date => {
        const _date = moment(date, 'YYYY-MM-DD');
        if (!moment.isMoment(_date)) {
            return false;
        }
        return true;
    }),
});
export const FetchUnBookableRoomsSchema = z.object({
    property_ids: z.array(PropertyIdSchema),
    period_to_check: z.coerce.number(),
    consecutive_period: z.coerce.number(),
});
export const CategorySchema = z.object({
    code: z.string(),
    description: z.string(),
});
export const taxationModes = {
    INCLUSIVE: '001',
    EXCLUSIVE: '000',
    NOT_APPLICABLE: '002',
};
export const TaxCategorySchema = z.object({
    category: CategorySchema,
    taxation_mode: CategorySchema,
    pct: z.number(),
    default_price: z.number().nullable().optional(),
    property_id: z.number().optional(),
});
export const HandleExposedPropertyTaxCategoriesParamsSchema = z.object({
    property_id: PropertyIdSchema,
    VAT_INCLUDED_CODE: z.string(),
    VAT_PC: z.number(),
    CITY_TAX_INCLUDED_CODE: z.string(),
    CITY_TAX_PCT: z.number(),
    SERVICE_CHARGE_INCLUDED_CODE: z.string().optional(),
    BABY_COT_PRICING_MODEL: z.string().optional(),
    SERVICE_CHARGE_PCT: z.number().optional(),
    tax_categories: z.array(TaxCategorySchema),
    TAXATION_STRATEGY: z.string(),
    DAY_USE_BLOCK: z
        .union([z.literal('0'), z.literal('1')])
        .nullable()
        .optional()
        .default(null),
});
export const SetPropertyGapConfigParamsSchema = z.object({
    property_id: PropertyIdSchema,
    gap_rule_code: z.string(),
    gap_lookahead_days: z.number(),
});
export const GetUnifiedFolioParamsSchema = z.object({
    property_id: PropertyIdSchema,
    from_date: DateSchema.nullable(),
    to_date: DateSchema.nullable(),
    target_type: z.string().nullable(),
    doc_type: z.string().nullable(),
    fd_type_code: z.string().nullable(),
    doc_number: z.string().nullable(),
    agent_id: z.string().optional().nullable().default(null),
    guest_id: z.string().optional().nullable().default(null),
    booking_number: z.string().nullable(),
    page_index: z.number().int().nonnegative(),
    page_size: z.number().int().positive(),
    o_Total_Rows: z.number().int().nullable(),
    is_export_to_excel: z.boolean(),
    Link_excel: z.string(),
});
// A unified folio row can be tied either to an agent account or to a guest.
export const UnifiedFolioTargetTypeSchema = z.enum(['AGENT', 'GUEST']);
export const UnifiedFolioRecordSchema = z.object({
    TARGET_TYPE: UnifiedFolioTargetTypeSchema,
    AGENT_ID: z.number().nullable().optional(),
    AGENT_NAME: z.string().nullable().optional(),
    GUEST_ID: z.number().nullable().optional(),
    GUEST_NAME: z.string().nullable().optional(),
    GUEST_EMAIL: z.string().nullable().optional(),
    BOOKING_ID: z.number().nullable().optional(),
    BOOKING_NUMBER: z.string().nullable().optional(),
    DOC_ID: z.number().nullable().optional(),
    DOC_NUMBER: z.string().nullable().optional(),
    DOC_DATE: z.string().nullable().optional(),
    DOC_TYPE: z.string().nullable().optional(),
    DOC_HOUR: z.number().nullable().optional(),
    DOC_MINUTE: z.number().nullable().optional(),
    FD_TYPE_CODE: z.string().nullable().optional(),
    CURRENCY_ID: z.number().nullable().optional(),
    TOTAL_AMOUNT: z.number().nullable().optional(),
    CREDIT: z.number().nullable().optional(),
    DEBIT: z.number().nullable().optional(),
    NET_AMOUNT: z.number().nullable().optional(),
    TAX_AMOUNT: z.number().nullable().optional(),
});
export const GetUnifiedFolioResultSchema = z.array(UnifiedFolioRecordSchema);
export const PrintGuestFolioDocParamsSchema = z.object({
    property_id: PropertyIdSchema,
    booking_nbr: BookingNumberSchema,
    mode: z.string(),
    reference: z.string(),
    extras: z.string().optional(),
});
export const GetExposedBookingsByInvoicedStatusParamsSchema = z.object({
    property_id: PropertyIdSchema,
    booking_nbr: BookingNumberSchema,
    from_date: DateSchema,
    to_date: DateSchema,
    source: z.string().optional(),
    is_totally_invoiced: z.boolean().optional().default(false),
    start_row: z.number().default(0),
    end_row: z.number(),
});
export const GetDayUseBookingsForCalendarParamsSchema = z.object({
    property_id: PropertyIdSchema,
    from_date: DateSchema,
    to_date: DateSchema,
});
export const CalculateNetAmountParamsSchema = z.object({
    property_id: PropertyIdSchema,
    amount: z.number(),
    taxes_to_include: TaxTypesSchema,
});
export const CloneRatesParamsSchema = z.object({
    AC_ID: z.number().int().nullish(),
    SOURCE_FROM_DATE: z.string(),
    SOURCE_TO_DATE: z.string(),
    TARGET_FROM_DATE: z.string(),
    VALUE_TO_ADD: z.number().nullish(),
    PERCENTAGE_TO_ADD: z.number().nullish(),
    SELECTED_ROOM_TYPE_IDS: z.array(z.number().int()),
    DAYS_OF_WEEK: z.array(z.number().int()),
    IS_COPY_MLS: z.boolean().nullish(),
});
export const GetDeletedBookingsParamsSchema = z.object({
    property_id: PropertyIdSchema,
    date: DateSchema,
});
