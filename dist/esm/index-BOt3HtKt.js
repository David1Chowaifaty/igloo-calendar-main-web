import { l as libExports } from './index-DeW5X45W.js';
import { c as calendar_data } from './calendar-data-Dj5rodIb.js';
import { h as downloadFile } from './utils-Bn4T9CUN.js';
import { a as axios } from './axios-B50ozOIF.js';
import { h as hooks } from './moment-Mki5YqAR.js';
import { P as PropertyIdSchema, D as DateSchema, B as BookingNumberSchema, T as TaxTypesSchema } from './commonSchemas-w7ahfEkC.js';

// src/components/ir-sales-by-channel/types.ts
/* ---------- Report (input) ---------- */
libExports.z.object({
    code: libExports.z.string(),
    id: libExports.z.number(),
    symbol: libExports.z.string(),
});
const ChannelReportBaseSchema = libExports.z.object({
    NIGHTS: libExports.z.number(),
    PCT: libExports.z.number(),
    REVENUE: libExports.z.number(),
    SOURCE: libExports.z.string(),
    PROPERTY_ID: libExports.z.number(),
    PROPERTY_NAME: libExports.z.string(),
    currency: libExports.z.string(),
    SOURCE_ICON: libExports.z.string(),
});
/**
 * Transforms UPPER_SNAKE_CASE keys to lowercase at parse time.
 * Output type is exactly the lowercased version of the base schema.
 */
const ExtendedChanelReportBaseSchema = ChannelReportBaseSchema.extend({
    last_year: ChannelReportBaseSchema.optional(),
});
const ChannelReportResultSchema = libExports.z.array(ExtendedChanelReportBaseSchema).nullable();
/* ---------- Params ---------- */
const ChannelSalesParamsSchema = libExports.z.object({
    AC_ID: libExports.z.string().optional(),
    BOOK_CASE: libExports.z.string().min(1),
    FROM_DATE: libExports.z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD format'),
    TO_DATE: libExports.z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD format'),
    WINDOW: libExports.z.coerce.number().int().nonnegative(),
    // Accepts true/false, "true"/"false", 1/0; defaults to false
    is_export_to_excel: libExports.z.coerce.boolean().optional().default(false),
    LIST_AC_ID: libExports.z.array(libExports.z.number()).nullable(),
});
/* ---------- Filters ---------- */
ChannelSalesParamsSchema.extend({
    include_previous_year: libExports.z.boolean(),
});
const parseChannelReportResult = (data) => ChannelReportResultSchema.parse(data);
const parseChannelSalesParams = (data) => ChannelSalesParamsSchema.parse(data);

const SetPropertyCalendarExtraParamsSchema = libExports.z.object({
    property_id: PropertyIdSchema,
    value: libExports.z.string(),
});
const SetAcExtraParamsSchema = libExports.z.object({
    AC_ID: PropertyIdSchema,
    EXTRA_KEY: libExports.z.string(),
    EXTRA_VALUE: libExports.z.string(),
});
const AllowedPropertiesSchema = libExports.z.array(libExports.z.object({ id: libExports.z.number(), name: libExports.z.string() })).nullable();
const SetRoomCalendarExtraParamsSchema = libExports.z.object({
    property_id: PropertyIdSchema,
    room_identifier: libExports.z.string(),
    value: libExports.z.string(),
});
const FetchNotificationsParamsSchema = libExports.z.object({
    property_id: libExports.z.coerce.number(),
});
const FetchNotificationsResultSchema = libExports.z.array(libExports.z.object({ message: libExports.z.string(), type: libExports.z.enum(['financial', 'availability_alert']) }));
const ExposedRectifierParamsSchema = libExports.z.object({
    property_id: PropertyIdSchema,
    room_type_ids: libExports.z.array(libExports.z.number()).min(1),
    from: libExports.z.string().refine(date => {
        const _date = hooks(date, 'YYYY-MM-DD');
        if (!hooks.isMoment(_date)) {
            return false;
        }
        return true;
    }),
    to: libExports.z.string().refine(date => {
        const _date = hooks(date, 'YYYY-MM-DD');
        if (!hooks.isMoment(_date)) {
            return false;
        }
        return true;
    }),
});
const FetchUnBookableRoomsSchema = libExports.z.object({
    property_ids: libExports.z.array(PropertyIdSchema),
    period_to_check: libExports.z.coerce.number(),
    consecutive_period: libExports.z.coerce.number(),
});
const CategorySchema = libExports.z.object({
    code: libExports.z.string(),
    description: libExports.z.string(),
});
const taxationModes = {
    INCLUSIVE: '001',
    NOT_APPLICABLE: '002',
};
const TaxCategorySchema = libExports.z.object({
    category: CategorySchema,
    taxation_mode: CategorySchema,
    pct: libExports.z.number(),
    default_price: libExports.z.number().nullable().optional(),
    property_id: libExports.z.number().optional(),
});
const HandleExposedPropertyTaxCategoriesParamsSchema = libExports.z.object({
    property_id: PropertyIdSchema,
    VAT_INCLUDED_CODE: libExports.z.string(),
    VAT_PC: libExports.z.number(),
    CITY_TAX_INCLUDED_CODE: libExports.z.string(),
    CITY_TAX_PCT: libExports.z.number(),
    SERVICE_CHARGE_INCLUDED_CODE: libExports.z.string().optional(),
    BABY_COT_PRICING_MODEL: libExports.z.string().optional(),
    SERVICE_CHARGE_PCT: libExports.z.number().optional(),
    tax_categories: libExports.z.array(TaxCategorySchema),
    TAXATION_STRATEGY: libExports.z.string(),
    DAY_USE_BLOCK: libExports.z
        .union([libExports.z.literal('0'), libExports.z.literal('1')])
        .nullable()
        .optional()
        .default(null),
});
const SetPropertyGapConfigParamsSchema = libExports.z.object({
    property_id: PropertyIdSchema,
    gap_rule_code: libExports.z.string(),
    gap_lookahead_days: libExports.z.number(),
});
const GetUnifiedFolioParamsSchema = libExports.z.object({
    property_id: PropertyIdSchema,
    from_date: DateSchema.nullable(),
    to_date: DateSchema.nullable(),
    target_type: libExports.z.string().nullable(),
    doc_type: libExports.z.string().nullable(),
    fd_type_code: libExports.z.string().nullable(),
    doc_number: libExports.z.string().nullable(),
    agent_id: libExports.z.string().optional().nullable().default(null),
    guest_id: libExports.z.string().optional().nullable().default(null),
    booking_number: libExports.z.string().nullable(),
    page_index: libExports.z.number().int().nonnegative(),
    page_size: libExports.z.number().int().positive(),
    o_Total_Rows: libExports.z.number().int().nullable(),
    is_export_to_excel: libExports.z.boolean(),
    Link_excel: libExports.z.string(),
});
// A unified folio row can be tied either to an agent account or to a guest.
const UnifiedFolioTargetTypeSchema = libExports.z.enum(['AGENT', 'GUEST']);
const UnifiedFolioRecordSchema = libExports.z.object({
    TARGET_TYPE: UnifiedFolioTargetTypeSchema,
    AGENT_ID: libExports.z.number().nullable().optional(),
    AGENT_NAME: libExports.z.string().nullable().optional(),
    GUEST_ID: libExports.z.number().nullable().optional(),
    GUEST_NAME: libExports.z.string().nullable().optional(),
    GUEST_EMAIL: libExports.z.string().nullable().optional(),
    BOOKING_ID: libExports.z.number().nullable().optional(),
    BOOKING_NUMBER: libExports.z.string().nullable().optional(),
    DOC_ID: libExports.z.number().nullable().optional(),
    DOC_NUMBER: libExports.z.string().nullable().optional(),
    DOC_DATE: libExports.z.string().nullable().optional(),
    DOC_TYPE: libExports.z.string().nullable().optional(),
    DOC_HOUR: libExports.z.number().nullable().optional(),
    DOC_MINUTE: libExports.z.number().nullable().optional(),
    FD_TYPE_CODE: libExports.z.string().nullable().optional(),
    CURRENCY_ID: libExports.z.number().nullable().optional(),
    TOTAL_AMOUNT: libExports.z.number().nullable().optional(),
    CREDIT: libExports.z.number().nullable().optional(),
    DEBIT: libExports.z.number().nullable().optional(),
    NET_AMOUNT: libExports.z.number().nullable().optional(),
    TAX_AMOUNT: libExports.z.number().nullable().optional(),
});
libExports.z.array(UnifiedFolioRecordSchema);
const PrintGuestFolioDocParamsSchema = libExports.z.object({
    property_id: PropertyIdSchema,
    booking_nbr: BookingNumberSchema,
    mode: libExports.z.string(),
    reference: libExports.z.string(),
    extras: libExports.z.string().optional(),
});
const GetExposedBookingsByInvoicedStatusParamsSchema = libExports.z.object({
    property_id: PropertyIdSchema,
    booking_nbr: BookingNumberSchema,
    from_date: DateSchema,
    to_date: DateSchema,
    source: libExports.z.string().optional(),
    is_totally_invoiced: libExports.z.boolean().optional().default(false),
    start_row: libExports.z.number().default(0),
    end_row: libExports.z.number(),
});
const GetDayUseBookingsForCalendarParamsSchema = libExports.z.object({
    property_id: PropertyIdSchema,
    from_date: DateSchema,
    to_date: DateSchema,
});
const CalculateNetAmountParamsSchema = libExports.z.object({
    property_id: PropertyIdSchema,
    amount: libExports.z.number(),
    taxes_to_include: TaxTypesSchema,
});
const CloneRatesParamsSchema = libExports.z.object({
    AC_ID: libExports.z.number().int().nullish(),
    SOURCE_FROM_DATE: libExports.z.string(),
    SOURCE_TO_DATE: libExports.z.string(),
    TARGET_FROM_DATE: libExports.z.string(),
    VALUE_TO_ADD: libExports.z.number().nullish(),
    PERCENTAGE_TO_ADD: libExports.z.number().nullish(),
    SELECTED_ROOM_TYPE_IDS: libExports.z.array(libExports.z.number().int()),
    DAYS_OF_WEEK: libExports.z.array(libExports.z.number().int()),
    IS_COPY_MLS: libExports.z.boolean().nullish(),
});
const GetDeletedBookingsParamsSchema = libExports.z.object({
    property_id: PropertyIdSchema,
    date: DateSchema,
});

class PropertyService {
    async printGuestFolioDoc(params) {
        const payload = PrintGuestFolioDocParamsSchema.parse(params);
        const { data } = await axios.post('/Print_Guest_Folio_Doc', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
    async handleExposedPropertyTaxCategories(params) {
        const payload = HandleExposedPropertyTaxCategoriesParamsSchema.parse(params);
        const { data } = await axios.post('/Handle_Exposed_Property_Tax_Categories', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data;
    }
    async getDeletedBookings(params) {
        const payload = GetDeletedBookingsParamsSchema.parse(params);
        const { data } = await axios.post('/Get_Deleted_Bookings', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
    async setPropertyGapConfig(params) {
        const payload = SetPropertyGapConfigParamsSchema.parse(params);
        const { data } = await axios.post('/Set_Property_Gap_Config', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data;
    }
    async getExposedBookingsByInvoicedStatus(params) {
        const payload = GetExposedBookingsByInvoicedStatusParamsSchema.parse(params);
        const { data } = await axios.post('/Get_Exposed_Bookings_By_Invoiced_Status', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
    async getExposedProperty(params) {
        try {
            const { data } = await axios.post(`/Get_Exposed_Property`, params);
            if (data.ExceptionMsg !== '') {
                throw new Error(data.ExceptionMsg);
            }
            const results = data.My_Result;
            calendar_data.property = { ...results };
            calendar_data.adultChildConstraints = results.adult_child_constraints;
            calendar_data.allowedBookingSources = results.allowed_booking_sources;
            calendar_data.allowed_payment_methods = results.allowed_payment_methods;
            calendar_data.currency = results.currency;
            calendar_data.is_vacation_rental = results.is_vacation_rental;
            calendar_data.pickup_service = results.pickup_service;
            calendar_data.max_nights = results.max_nights;
            calendar_data.roomsInfo = results.roomtypes;
            calendar_data.taxes = results.taxes;
            calendar_data.id = results.id;
            calendar_data.country = results.country;
            calendar_data.name = results.name;
            calendar_data.is_automatic_check_in_out = results.is_automatic_check_in_out;
            calendar_data.tax_statement = results.tax_statement;
            calendar_data.is_frontdesk_enabled = results.is_frontdesk_enabled;
            calendar_data.is_pms_enabled = results.is_pms_enabled;
            const spitTime = results?.time_constraints?.check_out_till?.split(':');
            calendar_data.checkin_checkout_hours = {
                offset: results.city.gmt_offset,
                hour: Number(spitTime[0] || 0),
                minute: Number(spitTime[1] || 0),
            };
            return data;
        }
        catch (error) {
            console.log(error);
            throw new Error(error);
        }
    }
    async getActiveOptimExposedProperties() {
        const { data } = await axios.post('/Get_Active_Optim_Exposed_Properties', {});
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return AllowedPropertiesSchema.parse(data.My_Result);
    }
    async exposedRectifier(params) {
        const payload = ExposedRectifierParamsSchema.parse(params);
        const { data } = await axios.post('/Exposed_Rectifier', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
    /** Stores one of the property's extras; `getExposedProperty` returns them all in `extra_info`. */
    async setAcExtra(params) {
        const payload = SetAcExtraParamsSchema.parse(params);
        const { data } = await axios.post('/Set_Ac_extra', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
    async setPropertyCalendarExtra(params) {
        const payload = SetPropertyCalendarExtraParamsSchema.parse(params);
        const { data } = await axios.post('/Set_Property_Calendar_Extra', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
    async setRoomCalendarExtra(params) {
        const payload = SetRoomCalendarExtraParamsSchema.parse(params);
        const { data } = await axios.post('/Set_Room_Calendar_Extra', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
    async getChannelSales(params) {
        const _params = parseChannelSalesParams(params);
        const { data } = await axios.post('/Get_Channel_Sales', _params);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        if (params.is_export_to_excel) {
            downloadFile(data.My_Params_Get_Channel_Sales.Link_excel);
        }
        return parseChannelReportResult(data.My_Result);
    }
    async getExposedAllowedProperties() {
        const { data } = await axios.post('/Get_Exposed_Allowed_Properties', {});
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return AllowedPropertiesSchema.parse(data.My_Result);
    }
    async searchExposedAllowedProperties(searchTerm) {
        const payload = searchTerm ? { search_term: searchTerm } : {};
        const { data } = await axios.post('/Get_Exposed_Allowed_Properties', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return Array.isArray(data.My_Result) ? data.My_Result : [];
    }
    async getUnifiedFolio(params) {
        const payload = GetUnifiedFolioParamsSchema.parse(params);
        const { data } = await axios.post('/Get_Unified_Folio', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        const params_echo = data.My_Params_Get_Unified_Folio;
        if (payload.is_export_to_excel && params_echo?.Link_excel) {
            downloadFile(params_echo.Link_excel);
        }
        const rows = data.My_Result ?? [];
        const total = params_echo?.o_Total_Rows ?? rows.length;
        return { rows, total };
    }
    async getCountrySales(params) {
        const { data } = await axios.post('/Get_Country_Sales', params);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        if (params.is_export_to_excel) {
            downloadFile(data.My_Params_Get_Country_Sales.Link_excel);
        }
        return data.My_Result;
    }
    async getDailyRevenueReport(params) {
        const { data } = await axios.post('/Get_Daily_Revenue_Report', params);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        if (params.is_export_to_excel) {
            downloadFile(data.My_Params_Get_Daily_Revenue_Report.Link_excel);
        }
        return data.My_Result;
    }
    async cloneRates(params) {
        const payload = CloneRatesParamsSchema.parse(params);
        const { data } = await axios.post('/Clone_Rates', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
    }
    async setExposedCleaningFrequency(params) {
        const { data } = await axios.post('/Set_Exposed_Cleaning_Frequency', params);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
    async getMonthlyStats(params) {
        const { data } = await axios.post('/Get_Monthly_Stats', params);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        if (params.is_export_to_excel) {
            downloadFile(data.My_Params_Get_Monthly_Stats.Link_excel);
        }
        return data.My_Result;
    }
    async fetchNotifications(property_id) {
        const payload = FetchNotificationsParamsSchema.parse({ property_id });
        const { data } = await axios.post('/Fetch_Notifications', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return FetchNotificationsResultSchema.parse(data.My_Result);
    }
    async fetchUnBookableRooms(params) {
        const payload = FetchUnBookableRoomsSchema.parse(params);
        const { data } = await axios.post('/Fetch_UnBookable_Rooms', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
    async setExposedGapNightsPolicy(params) {
        const { data } = await axios.post('/Set_Exposed_Gap_Nights_Policy', params);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
    async getDayUseBookingsForCalendar(params) {
        const payload = GetDayUseBookingsForCalendarParamsSchema.parse(params);
        const { data } = await axios.post('/Get_Day_Use_Bookings_For_Calendar', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
    async calculateNetAmount(params) {
        const payload = CalculateNetAmountParamsSchema.parse(params);
        const { data } = await axios.post('/Calculate_Net_Amount', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
}

export { ExposedRectifierParamsSchema as E, PropertyService as P, taxationModes as t };
