'use strict';

var index = require('./index-CLqkDPTC.js');
var calendarData = require('./calendar-data-CSznH-WR.js');
var utils = require('./utils-3PF0V9Qb.js');
var axios = require('./axios-EresIryl.js');
var moment = require('./moment-CdViwxPQ.js');
var commonSchemas = require('./commonSchemas-DZjzbV_j.js');

// src/components/ir-sales-by-channel/types.ts
/* ---------- Report (input) ---------- */
index.libExports.z.object({
    code: index.libExports.z.string(),
    id: index.libExports.z.number(),
    symbol: index.libExports.z.string(),
});
const ChannelReportBaseSchema = index.libExports.z.object({
    NIGHTS: index.libExports.z.number(),
    PCT: index.libExports.z.number(),
    REVENUE: index.libExports.z.number(),
    SOURCE: index.libExports.z.string(),
    PROPERTY_ID: index.libExports.z.number(),
    PROPERTY_NAME: index.libExports.z.string(),
    currency: index.libExports.z.string(),
    SOURCE_ICON: index.libExports.z.string(),
});
/**
 * Transforms UPPER_SNAKE_CASE keys to lowercase at parse time.
 * Output type is exactly the lowercased version of the base schema.
 */
const ExtendedChanelReportBaseSchema = ChannelReportBaseSchema.extend({
    last_year: ChannelReportBaseSchema.optional(),
});
const ChannelReportResultSchema = index.libExports.z.array(ExtendedChanelReportBaseSchema).nullable();
/* ---------- Params ---------- */
const ChannelSalesParamsSchema = index.libExports.z.object({
    AC_ID: index.libExports.z.string().optional(),
    BOOK_CASE: index.libExports.z.string().min(1),
    FROM_DATE: index.libExports.z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD format'),
    TO_DATE: index.libExports.z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD format'),
    WINDOW: index.libExports.z.coerce.number().int().nonnegative(),
    // Accepts true/false, "true"/"false", 1/0; defaults to false
    is_export_to_excel: index.libExports.z.coerce.boolean().optional().default(false),
    LIST_AC_ID: index.libExports.z.array(index.libExports.z.number()).nullable(),
});
/* ---------- Filters ---------- */
ChannelSalesParamsSchema.extend({
    include_previous_year: index.libExports.z.boolean(),
});
const parseChannelReportResult = (data) => ChannelReportResultSchema.parse(data);
const parseChannelSalesParams = (data) => ChannelSalesParamsSchema.parse(data);

const SetPropertyCalendarExtraParamsSchema = index.libExports.z.object({
    property_id: commonSchemas.PropertyIdSchema,
    value: index.libExports.z.string(),
});
const SetAcExtraParamsSchema = index.libExports.z.object({
    AC_ID: commonSchemas.PropertyIdSchema,
    EXTRA_KEY: index.libExports.z.string(),
    EXTRA_VALUE: index.libExports.z.string(),
});
const AllowedPropertiesSchema = index.libExports.z.array(index.libExports.z.object({ id: index.libExports.z.number(), name: index.libExports.z.string() })).nullable();
const SetRoomCalendarExtraParamsSchema = index.libExports.z.object({
    property_id: commonSchemas.PropertyIdSchema,
    room_identifier: index.libExports.z.string(),
    value: index.libExports.z.string(),
});
const FetchNotificationsParamsSchema = index.libExports.z.object({
    property_id: index.libExports.z.coerce.number(),
});
const FetchNotificationsResultSchema = index.libExports.z.array(index.libExports.z.object({ message: index.libExports.z.string(), type: index.libExports.z.enum(['financial', 'availability_alert']) }));
const ExposedRectifierParamsSchema = index.libExports.z.object({
    property_id: commonSchemas.PropertyIdSchema,
    room_type_ids: index.libExports.z.array(index.libExports.z.number()).min(1),
    from: index.libExports.z.string().refine(date => {
        const _date = moment.hooks(date, 'YYYY-MM-DD');
        if (!moment.hooks.isMoment(_date)) {
            return false;
        }
        return true;
    }),
    to: index.libExports.z.string().refine(date => {
        const _date = moment.hooks(date, 'YYYY-MM-DD');
        if (!moment.hooks.isMoment(_date)) {
            return false;
        }
        return true;
    }),
});
const FetchUnBookableRoomsSchema = index.libExports.z.object({
    property_ids: index.libExports.z.array(commonSchemas.PropertyIdSchema),
    period_to_check: index.libExports.z.coerce.number(),
    consecutive_period: index.libExports.z.coerce.number(),
});
const CategorySchema = index.libExports.z.object({
    code: index.libExports.z.string(),
    description: index.libExports.z.string(),
});
const taxationModes = {
    INCLUSIVE: '001',
    NOT_APPLICABLE: '002',
};
const TaxCategorySchema = index.libExports.z.object({
    category: CategorySchema,
    taxation_mode: CategorySchema,
    pct: index.libExports.z.number(),
    default_price: index.libExports.z.number().nullable().optional(),
    property_id: index.libExports.z.number().optional(),
});
const HandleExposedPropertyTaxCategoriesParamsSchema = index.libExports.z.object({
    property_id: commonSchemas.PropertyIdSchema,
    VAT_INCLUDED_CODE: index.libExports.z.string(),
    VAT_PC: index.libExports.z.number(),
    CITY_TAX_INCLUDED_CODE: index.libExports.z.string(),
    CITY_TAX_PCT: index.libExports.z.number(),
    SERVICE_CHARGE_INCLUDED_CODE: index.libExports.z.string().optional(),
    BABY_COT_PRICING_MODEL: index.libExports.z.string().optional(),
    SERVICE_CHARGE_PCT: index.libExports.z.number().optional(),
    tax_categories: index.libExports.z.array(TaxCategorySchema),
    TAXATION_STRATEGY: index.libExports.z.string(),
    DAY_USE_BLOCK: index.libExports.z
        .union([index.libExports.z.literal('0'), index.libExports.z.literal('1')])
        .nullable()
        .optional()
        .default(null),
});
const SetPropertyGapConfigParamsSchema = index.libExports.z.object({
    property_id: commonSchemas.PropertyIdSchema,
    gap_rule_code: index.libExports.z.string(),
    gap_lookahead_days: index.libExports.z.number(),
});
const GetUnifiedFolioParamsSchema = index.libExports.z.object({
    property_id: commonSchemas.PropertyIdSchema,
    from_date: commonSchemas.DateSchema.nullable(),
    to_date: commonSchemas.DateSchema.nullable(),
    target_type: index.libExports.z.string().nullable(),
    doc_type: index.libExports.z.string().nullable(),
    fd_type_code: index.libExports.z.string().nullable(),
    doc_number: index.libExports.z.string().nullable(),
    agent_id: index.libExports.z.string().optional().nullable().default(null),
    guest_id: index.libExports.z.string().optional().nullable().default(null),
    booking_number: index.libExports.z.string().nullable(),
    page_index: index.libExports.z.number().int().nonnegative(),
    page_size: index.libExports.z.number().int().positive(),
    o_Total_Rows: index.libExports.z.number().int().nullable(),
    is_export_to_excel: index.libExports.z.boolean(),
    Link_excel: index.libExports.z.string(),
});
// A unified folio row can be tied either to an agent account or to a guest.
const UnifiedFolioTargetTypeSchema = index.libExports.z.enum(['AGENT', 'GUEST']);
const UnifiedFolioRecordSchema = index.libExports.z.object({
    TARGET_TYPE: UnifiedFolioTargetTypeSchema,
    AGENT_ID: index.libExports.z.number().nullable().optional(),
    AGENT_NAME: index.libExports.z.string().nullable().optional(),
    GUEST_ID: index.libExports.z.number().nullable().optional(),
    GUEST_NAME: index.libExports.z.string().nullable().optional(),
    GUEST_EMAIL: index.libExports.z.string().nullable().optional(),
    BOOKING_ID: index.libExports.z.number().nullable().optional(),
    BOOKING_NUMBER: index.libExports.z.string().nullable().optional(),
    DOC_ID: index.libExports.z.number().nullable().optional(),
    DOC_NUMBER: index.libExports.z.string().nullable().optional(),
    DOC_DATE: index.libExports.z.string().nullable().optional(),
    DOC_TYPE: index.libExports.z.string().nullable().optional(),
    DOC_HOUR: index.libExports.z.number().nullable().optional(),
    DOC_MINUTE: index.libExports.z.number().nullable().optional(),
    FD_TYPE_CODE: index.libExports.z.string().nullable().optional(),
    CURRENCY_ID: index.libExports.z.number().nullable().optional(),
    TOTAL_AMOUNT: index.libExports.z.number().nullable().optional(),
    CREDIT: index.libExports.z.number().nullable().optional(),
    DEBIT: index.libExports.z.number().nullable().optional(),
    NET_AMOUNT: index.libExports.z.number().nullable().optional(),
    TAX_AMOUNT: index.libExports.z.number().nullable().optional(),
});
index.libExports.z.array(UnifiedFolioRecordSchema);
const PrintGuestFolioDocParamsSchema = index.libExports.z.object({
    property_id: commonSchemas.PropertyIdSchema,
    booking_nbr: commonSchemas.BookingNumberSchema,
    mode: index.libExports.z.string(),
    reference: index.libExports.z.string(),
    extras: index.libExports.z.string().optional(),
});
const GetExposedBookingsByInvoicedStatusParamsSchema = index.libExports.z.object({
    property_id: commonSchemas.PropertyIdSchema,
    booking_nbr: commonSchemas.BookingNumberSchema,
    from_date: commonSchemas.DateSchema,
    to_date: commonSchemas.DateSchema,
    source: index.libExports.z.string().optional(),
    is_totally_invoiced: index.libExports.z.boolean().optional().default(false),
    start_row: index.libExports.z.number().default(0),
    end_row: index.libExports.z.number(),
});
const GetDayUseBookingsForCalendarParamsSchema = index.libExports.z.object({
    property_id: commonSchemas.PropertyIdSchema,
    from_date: commonSchemas.DateSchema,
    to_date: commonSchemas.DateSchema,
});
const CalculateNetAmountParamsSchema = index.libExports.z.object({
    property_id: commonSchemas.PropertyIdSchema,
    amount: index.libExports.z.number(),
    taxes_to_include: commonSchemas.TaxTypesSchema,
});
const CloneRatesParamsSchema = index.libExports.z.object({
    AC_ID: index.libExports.z.number().int().nullish(),
    SOURCE_FROM_DATE: index.libExports.z.string(),
    SOURCE_TO_DATE: index.libExports.z.string(),
    TARGET_FROM_DATE: index.libExports.z.string(),
    VALUE_TO_ADD: index.libExports.z.number().nullish(),
    PERCENTAGE_TO_ADD: index.libExports.z.number().nullish(),
    SELECTED_ROOM_TYPE_IDS: index.libExports.z.array(index.libExports.z.number().int()),
    DAYS_OF_WEEK: index.libExports.z.array(index.libExports.z.number().int()),
    IS_COPY_MLS: index.libExports.z.boolean().nullish(),
});
const GetDeletedBookingsParamsSchema = index.libExports.z.object({
    property_id: commonSchemas.PropertyIdSchema,
    date: commonSchemas.DateSchema,
});

class PropertyService {
    async printGuestFolioDoc(params) {
        const payload = PrintGuestFolioDocParamsSchema.parse(params);
        const { data } = await axios.axios.post('/Print_Guest_Folio_Doc', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
    async handleExposedPropertyTaxCategories(params) {
        const payload = HandleExposedPropertyTaxCategoriesParamsSchema.parse(params);
        const { data } = await axios.axios.post('/Handle_Exposed_Property_Tax_Categories', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data;
    }
    async getDeletedBookings(params) {
        const payload = GetDeletedBookingsParamsSchema.parse(params);
        const { data } = await axios.axios.post('/Get_Deleted_Bookings', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
    async setPropertyGapConfig(params) {
        const payload = SetPropertyGapConfigParamsSchema.parse(params);
        const { data } = await axios.axios.post('/Set_Property_Gap_Config', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data;
    }
    async getExposedBookingsByInvoicedStatus(params) {
        const payload = GetExposedBookingsByInvoicedStatusParamsSchema.parse(params);
        const { data } = await axios.axios.post('/Get_Exposed_Bookings_By_Invoiced_Status', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
    async getExposedProperty(params) {
        try {
            const { data } = await axios.axios.post(`/Get_Exposed_Property`, params);
            if (data.ExceptionMsg !== '') {
                throw new Error(data.ExceptionMsg);
            }
            const results = data.My_Result;
            calendarData.calendar_data.property = { ...results };
            calendarData.calendar_data.adultChildConstraints = results.adult_child_constraints;
            calendarData.calendar_data.allowedBookingSources = results.allowed_booking_sources;
            calendarData.calendar_data.allowed_payment_methods = results.allowed_payment_methods;
            calendarData.calendar_data.currency = results.currency;
            calendarData.calendar_data.is_vacation_rental = results.is_vacation_rental;
            calendarData.calendar_data.pickup_service = results.pickup_service;
            calendarData.calendar_data.max_nights = results.max_nights;
            calendarData.calendar_data.roomsInfo = results.roomtypes;
            calendarData.calendar_data.taxes = results.taxes;
            calendarData.calendar_data.id = results.id;
            calendarData.calendar_data.country = results.country;
            calendarData.calendar_data.name = results.name;
            calendarData.calendar_data.is_automatic_check_in_out = results.is_automatic_check_in_out;
            calendarData.calendar_data.tax_statement = results.tax_statement;
            calendarData.calendar_data.is_frontdesk_enabled = results.is_frontdesk_enabled;
            calendarData.calendar_data.is_pms_enabled = results.is_pms_enabled;
            const spitTime = results?.time_constraints?.check_out_till?.split(':');
            calendarData.calendar_data.checkin_checkout_hours = {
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
        const { data } = await axios.axios.post('/Get_Active_Optim_Exposed_Properties', {});
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return AllowedPropertiesSchema.parse(data.My_Result);
    }
    async exposedRectifier(params) {
        const payload = ExposedRectifierParamsSchema.parse(params);
        const { data } = await axios.axios.post('/Exposed_Rectifier', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
    /** Stores one of the property's extras; `getExposedProperty` returns them all in `extra_info`. */
    async setAcExtra(params) {
        const payload = SetAcExtraParamsSchema.parse(params);
        const { data } = await axios.axios.post('/Set_Ac_extra', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
    async setPropertyCalendarExtra(params) {
        const payload = SetPropertyCalendarExtraParamsSchema.parse(params);
        const { data } = await axios.axios.post('/Set_Property_Calendar_Extra', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
    async setRoomCalendarExtra(params) {
        const payload = SetRoomCalendarExtraParamsSchema.parse(params);
        const { data } = await axios.axios.post('/Set_Room_Calendar_Extra', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
    async getChannelSales(params) {
        const _params = parseChannelSalesParams(params);
        const { data } = await axios.axios.post('/Get_Channel_Sales', _params);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        if (params.is_export_to_excel) {
            utils.downloadFile(data.My_Params_Get_Channel_Sales.Link_excel);
        }
        return parseChannelReportResult(data.My_Result);
    }
    async getExposedAllowedProperties() {
        const { data } = await axios.axios.post('/Get_Exposed_Allowed_Properties', {});
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return AllowedPropertiesSchema.parse(data.My_Result);
    }
    async searchExposedAllowedProperties(searchTerm) {
        const payload = searchTerm ? { search_term: searchTerm } : {};
        const { data } = await axios.axios.post('/Get_Exposed_Allowed_Properties', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return Array.isArray(data.My_Result) ? data.My_Result : [];
    }
    async getUnifiedFolio(params) {
        const payload = GetUnifiedFolioParamsSchema.parse(params);
        const { data } = await axios.axios.post('/Get_Unified_Folio', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        const params_echo = data.My_Params_Get_Unified_Folio;
        if (payload.is_export_to_excel && params_echo?.Link_excel) {
            utils.downloadFile(params_echo.Link_excel);
        }
        const rows = data.My_Result ?? [];
        const total = params_echo?.o_Total_Rows ?? rows.length;
        return { rows, total };
    }
    async getCountrySales(params) {
        const { data } = await axios.axios.post('/Get_Country_Sales', params);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        if (params.is_export_to_excel) {
            utils.downloadFile(data.My_Params_Get_Country_Sales.Link_excel);
        }
        return data.My_Result;
    }
    async getDailyRevenueReport(params) {
        const { data } = await axios.axios.post('/Get_Daily_Revenue_Report', params);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        if (params.is_export_to_excel) {
            utils.downloadFile(data.My_Params_Get_Daily_Revenue_Report.Link_excel);
        }
        return data.My_Result;
    }
    async cloneRates(params) {
        const payload = CloneRatesParamsSchema.parse(params);
        const { data } = await axios.axios.post('/Clone_Rates', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
    }
    async setExposedCleaningFrequency(params) {
        const { data } = await axios.axios.post('/Set_Exposed_Cleaning_Frequency', params);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
    async getMonthlyStats(params) {
        const { data } = await axios.axios.post('/Get_Monthly_Stats', params);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        if (params.is_export_to_excel) {
            utils.downloadFile(data.My_Params_Get_Monthly_Stats.Link_excel);
        }
        return data.My_Result;
    }
    async fetchNotifications(property_id) {
        const payload = FetchNotificationsParamsSchema.parse({ property_id });
        const { data } = await axios.axios.post('/Fetch_Notifications', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return FetchNotificationsResultSchema.parse(data.My_Result);
    }
    async fetchUnBookableRooms(params) {
        const payload = FetchUnBookableRoomsSchema.parse(params);
        const { data } = await axios.axios.post('/Fetch_UnBookable_Rooms', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
    async setExposedGapNightsPolicy(params) {
        const { data } = await axios.axios.post('/Set_Exposed_Gap_Nights_Policy', params);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
    async getDayUseBookingsForCalendar(params) {
        const payload = GetDayUseBookingsForCalendarParamsSchema.parse(params);
        const { data } = await axios.axios.post('/Get_Day_Use_Bookings_For_Calendar', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
    async calculateNetAmount(params) {
        const payload = CalculateNetAmountParamsSchema.parse(params);
        const { data } = await axios.axios.post('/Calculate_Net_Amount', payload);
        if (data.ExceptionMsg !== '') {
            throw new Error(data.ExceptionMsg);
        }
        return data.My_Result;
    }
}

exports.ExposedRectifierParamsSchema = ExposedRectifierParamsSchema;
exports.PropertyService = PropertyService;
exports.taxationModes = taxationModes;
