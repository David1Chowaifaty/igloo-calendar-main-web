import { z } from 'zod';
import { Booking } from "../../models/booking.dto";
import { BookingInvoiceInfo } from "../../components/ir-invoice/types";
export type FetchedProperty = {
    A_NAME: string;
    COUNTRY_CODE: string;
    COUNTRY_NAME: string;
    PROPERTY_ID: number;
    PROPERTY_NAME: string;
};
export type LinkedProperty = {
    name: string;
    property_id: number;
    ApiClient: string;
};
export type CountrySalesParams = {
    AC_ID: number;
    WINDOW: number;
    FROM_DATE: string;
    TO_DATE: string;
    BOOK_CASE: string;
    is_export_to_excel: boolean;
};
export type DailyRevenueReportParams = {
    from_date: string;
    to_date: string;
    property_id: string;
    is_export_to_excel: boolean;
    /** Comma-separated channel values; empty/null means all sources. */
    source?: string | null;
};
export type MonthlyStatsParams = {
    property_id: number;
    from_date: string;
    to_date: string;
    is_export_to_excel?: boolean;
};
export interface MonthlyStatsResults {
    AverageOccupancy: number;
    DailyStats: DailyStat[];
    ExcelLink: null;
    PeakDays: PeakDay[];
    Occupancy_Difference_From_Previous_Month: number;
    TotalUnitsBooked: number;
    Total_Guests: number;
}
export declare const SetPropertyCalendarExtraParamsSchema: z.ZodObject<{
    property_id: z.ZodNumber;
    value: z.ZodString;
}, "strip", z.ZodTypeAny, {
    value?: string;
    property_id?: number;
}, {
    value?: string;
    property_id?: number;
}>;
export type SetPropertyCalendarExtraParams = z.infer<typeof SetPropertyCalendarExtraParamsSchema>;
export declare const SetAcExtraParamsSchema: z.ZodObject<{
    AC_ID: z.ZodNumber;
    EXTRA_KEY: z.ZodString;
    EXTRA_VALUE: z.ZodString;
}, "strip", z.ZodTypeAny, {
    AC_ID?: number;
    EXTRA_KEY?: string;
    EXTRA_VALUE?: string;
}, {
    AC_ID?: number;
    EXTRA_KEY?: string;
    EXTRA_VALUE?: string;
}>;
export type SetAcExtraParams = z.infer<typeof SetAcExtraParamsSchema>;
export interface PeakDay {
    Date: string;
    OccupancyPercent: number;
}
export interface DailyStat {
    Date: string;
    Adults: number;
    Children: number;
    Occupancy: number;
    Units_booked: number;
    Rooms_Revenue: number;
    ADR: number;
    Total_Guests: number | undefined;
}
export declare const AllowedPropertiesSchema: z.ZodNullable<z.ZodArray<z.ZodObject<{
    id: z.ZodNumber;
    name: z.ZodString;
}, "strip", z.ZodTypeAny, {
    name?: string;
    id?: number;
}, {
    name?: string;
    id?: number;
}>, "many">>;
export type AllowedProperties = z.infer<typeof AllowedPropertiesSchema>;
export declare const SetRoomCalendarExtraParamsSchema: z.ZodObject<{
    property_id: z.ZodNumber;
    room_identifier: z.ZodString;
    value: z.ZodString;
}, "strip", z.ZodTypeAny, {
    value?: string;
    property_id?: number;
    room_identifier?: string;
}, {
    value?: string;
    property_id?: number;
    room_identifier?: string;
}>;
export type SetRoomCalendarExtraParams = z.infer<typeof SetRoomCalendarExtraParamsSchema>;
export declare const FetchNotificationsParamsSchema: z.ZodObject<{
    property_id: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    property_id?: number;
}, {
    property_id?: number;
}>;
export declare const FetchNotificationsResultSchema: z.ZodArray<z.ZodObject<{
    message: z.ZodString;
    type: z.ZodEnum<["financial", "availability_alert"]>;
}, "strip", z.ZodTypeAny, {
    message?: string;
    type?: "financial" | "availability_alert";
}, {
    message?: string;
    type?: "financial" | "availability_alert";
}>, "many">;
export type FetchNotificationsResult = z.infer<typeof FetchNotificationsResultSchema>;
export declare const ExposedRectifierParamsSchema: z.ZodObject<{
    property_id: z.ZodNumber;
    room_type_ids: z.ZodArray<z.ZodNumber, "many">;
    from: z.ZodEffects<z.ZodString, string, string>;
    to: z.ZodEffects<z.ZodString, string, string>;
}, "strip", z.ZodTypeAny, {
    property_id?: number;
    room_type_ids?: number[];
    from?: string;
    to?: string;
}, {
    property_id?: number;
    room_type_ids?: number[];
    from?: string;
    to?: string;
}>;
export type ExposedRectifierParams = z.infer<typeof ExposedRectifierParamsSchema>;
export declare const FetchUnBookableRoomsSchema: z.ZodObject<{
    property_ids: z.ZodArray<z.ZodNumber, "many">;
    period_to_check: z.ZodNumber;
    consecutive_period: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    property_ids?: number[];
    period_to_check?: number;
    consecutive_period?: number;
}, {
    property_ids?: number[];
    period_to_check?: number;
    consecutive_period?: number;
}>;
export type FetchUnBookableRooms = z.infer<typeof FetchUnBookableRoomsSchema>;
export type FetchUnBookableRoomsResult = {
    first_night_not_bookable: string;
    property_id: number;
    room_type_id: number;
    room_type_name: string;
    total_room_types_nbr: number;
    aname: string;
    country: {
        cities: null;
        code: null;
        currency: null;
        flag: null;
        gmt_offset: number;
        id: number;
        market_places: null;
        name: string;
        phone_prefix: null;
    };
}[];
export declare const CategorySchema: z.ZodObject<{
    code: z.ZodString;
    description: z.ZodString;
}, "strip", z.ZodTypeAny, {
    code?: string;
    description?: string;
}, {
    code?: string;
    description?: string;
}>;
export type Category = z.infer<typeof CategorySchema>;
export declare const taxationModes: {
    INCLUSIVE: string;
    EXCLUSIVE: string;
    NOT_APPLICABLE: string;
};
export declare const TaxCategorySchema: z.ZodObject<{
    category: z.ZodObject<{
        code: z.ZodString;
        description: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        code?: string;
        description?: string;
    }, {
        code?: string;
        description?: string;
    }>;
    taxation_mode: z.ZodObject<{
        code: z.ZodString;
        description: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        code?: string;
        description?: string;
    }, {
        code?: string;
        description?: string;
    }>;
    pct: z.ZodNumber;
    default_price: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    property_id: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    property_id?: number;
    category?: {
        code?: string;
        description?: string;
    };
    taxation_mode?: {
        code?: string;
        description?: string;
    };
    pct?: number;
    default_price?: number;
}, {
    property_id?: number;
    category?: {
        code?: string;
        description?: string;
    };
    taxation_mode?: {
        code?: string;
        description?: string;
    };
    pct?: number;
    default_price?: number;
}>;
export type TaxCategory = z.infer<typeof TaxCategorySchema>;
export declare const HandleExposedPropertyTaxCategoriesParamsSchema: z.ZodObject<{
    property_id: z.ZodNumber;
    VAT_INCLUDED_CODE: z.ZodString;
    VAT_PC: z.ZodNumber;
    CITY_TAX_INCLUDED_CODE: z.ZodString;
    CITY_TAX_PCT: z.ZodNumber;
    SERVICE_CHARGE_INCLUDED_CODE: z.ZodOptional<z.ZodString>;
    BABY_COT_PRICING_MODEL: z.ZodOptional<z.ZodString>;
    SERVICE_CHARGE_PCT: z.ZodOptional<z.ZodNumber>;
    tax_categories: z.ZodArray<z.ZodObject<{
        category: z.ZodObject<{
            code: z.ZodString;
            description: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            code?: string;
            description?: string;
        }, {
            code?: string;
            description?: string;
        }>;
        taxation_mode: z.ZodObject<{
            code: z.ZodString;
            description: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            code?: string;
            description?: string;
        }, {
            code?: string;
            description?: string;
        }>;
        pct: z.ZodNumber;
        default_price: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        property_id: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        property_id?: number;
        category?: {
            code?: string;
            description?: string;
        };
        taxation_mode?: {
            code?: string;
            description?: string;
        };
        pct?: number;
        default_price?: number;
    }, {
        property_id?: number;
        category?: {
            code?: string;
            description?: string;
        };
        taxation_mode?: {
            code?: string;
            description?: string;
        };
        pct?: number;
        default_price?: number;
    }>, "many">;
    TAXATION_STRATEGY: z.ZodString;
    DAY_USE_BLOCK: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodUnion<[z.ZodLiteral<"0">, z.ZodLiteral<"1">]>>>>;
}, "strip", z.ZodTypeAny, {
    property_id?: number;
    DAY_USE_BLOCK?: "0" | "1";
    BABY_COT_PRICING_MODEL?: string;
    VAT_INCLUDED_CODE?: string;
    VAT_PC?: number;
    CITY_TAX_INCLUDED_CODE?: string;
    CITY_TAX_PCT?: number;
    SERVICE_CHARGE_INCLUDED_CODE?: string;
    SERVICE_CHARGE_PCT?: number;
    tax_categories?: {
        property_id?: number;
        category?: {
            code?: string;
            description?: string;
        };
        taxation_mode?: {
            code?: string;
            description?: string;
        };
        pct?: number;
        default_price?: number;
    }[];
    TAXATION_STRATEGY?: string;
}, {
    property_id?: number;
    DAY_USE_BLOCK?: "0" | "1";
    BABY_COT_PRICING_MODEL?: string;
    VAT_INCLUDED_CODE?: string;
    VAT_PC?: number;
    CITY_TAX_INCLUDED_CODE?: string;
    CITY_TAX_PCT?: number;
    SERVICE_CHARGE_INCLUDED_CODE?: string;
    SERVICE_CHARGE_PCT?: number;
    tax_categories?: {
        property_id?: number;
        category?: {
            code?: string;
            description?: string;
        };
        taxation_mode?: {
            code?: string;
            description?: string;
        };
        pct?: number;
        default_price?: number;
    }[];
    TAXATION_STRATEGY?: string;
}>;
export type HandleExposedPropertyTaxCategoriesParams = z.infer<typeof HandleExposedPropertyTaxCategoriesParamsSchema>;
export declare const SetPropertyGapConfigParamsSchema: z.ZodObject<{
    property_id: z.ZodNumber;
    gap_rule_code: z.ZodString;
    gap_lookahead_days: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    property_id?: number;
    gap_rule_code?: string;
    gap_lookahead_days?: number;
}, {
    property_id?: number;
    gap_rule_code?: string;
    gap_lookahead_days?: number;
}>;
export type SetPropertyGapConfigParams = z.infer<typeof SetPropertyGapConfigParamsSchema>;
export declare const GetUnifiedFolioParamsSchema: z.ZodObject<{
    property_id: z.ZodNumber;
    from_date: z.ZodNullable<z.ZodEffects<z.ZodString, string, string>>;
    to_date: z.ZodNullable<z.ZodEffects<z.ZodString, string, string>>;
    target_type: z.ZodNullable<z.ZodString>;
    doc_type: z.ZodNullable<z.ZodString>;
    fd_type_code: z.ZodNullable<z.ZodString>;
    doc_number: z.ZodNullable<z.ZodString>;
    agent_id: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodString>>>;
    guest_id: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodString>>>;
    booking_number: z.ZodNullable<z.ZodString>;
    page_index: z.ZodNumber;
    page_size: z.ZodNumber;
    o_Total_Rows: z.ZodNullable<z.ZodNumber>;
    is_export_to_excel: z.ZodBoolean;
    Link_excel: z.ZodString;
}, "strip", z.ZodTypeAny, {
    property_id?: number;
    from_date?: string;
    to_date?: string;
    target_type?: string;
    doc_type?: string;
    fd_type_code?: string;
    doc_number?: string;
    agent_id?: string;
    guest_id?: string;
    booking_number?: string;
    page_index?: number;
    page_size?: number;
    o_Total_Rows?: number;
    is_export_to_excel?: boolean;
    Link_excel?: string;
}, {
    property_id?: number;
    from_date?: string;
    to_date?: string;
    target_type?: string;
    doc_type?: string;
    fd_type_code?: string;
    doc_number?: string;
    agent_id?: string;
    guest_id?: string;
    booking_number?: string;
    page_index?: number;
    page_size?: number;
    o_Total_Rows?: number;
    is_export_to_excel?: boolean;
    Link_excel?: string;
}>;
export type GetUnifiedFolioParams = z.infer<typeof GetUnifiedFolioParamsSchema>;
export declare const UnifiedFolioTargetTypeSchema: z.ZodEnum<["AGENT", "GUEST"]>;
export type UnifiedFolioTargetType = z.infer<typeof UnifiedFolioTargetTypeSchema>;
export declare const UnifiedFolioRecordSchema: z.ZodObject<{
    TARGET_TYPE: z.ZodEnum<["AGENT", "GUEST"]>;
    AGENT_ID: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    AGENT_NAME: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    GUEST_ID: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    GUEST_NAME: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    GUEST_EMAIL: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    BOOKING_ID: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    BOOKING_NUMBER: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    DOC_ID: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    DOC_NUMBER: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    DOC_DATE: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    DOC_TYPE: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    DOC_HOUR: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    DOC_MINUTE: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    FD_TYPE_CODE: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    CURRENCY_ID: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    TOTAL_AMOUNT: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    CREDIT: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    DEBIT: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    NET_AMOUNT: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    TAX_AMOUNT: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
}, "strip", z.ZodTypeAny, {
    TARGET_TYPE?: "AGENT" | "GUEST";
    AGENT_ID?: number;
    AGENT_NAME?: string;
    GUEST_ID?: number;
    GUEST_NAME?: string;
    GUEST_EMAIL?: string;
    BOOKING_ID?: number;
    BOOKING_NUMBER?: string;
    DOC_ID?: number;
    DOC_NUMBER?: string;
    DOC_DATE?: string;
    DOC_TYPE?: string;
    DOC_HOUR?: number;
    DOC_MINUTE?: number;
    FD_TYPE_CODE?: string;
    CURRENCY_ID?: number;
    TOTAL_AMOUNT?: number;
    CREDIT?: number;
    DEBIT?: number;
    NET_AMOUNT?: number;
    TAX_AMOUNT?: number;
}, {
    TARGET_TYPE?: "AGENT" | "GUEST";
    AGENT_ID?: number;
    AGENT_NAME?: string;
    GUEST_ID?: number;
    GUEST_NAME?: string;
    GUEST_EMAIL?: string;
    BOOKING_ID?: number;
    BOOKING_NUMBER?: string;
    DOC_ID?: number;
    DOC_NUMBER?: string;
    DOC_DATE?: string;
    DOC_TYPE?: string;
    DOC_HOUR?: number;
    DOC_MINUTE?: number;
    FD_TYPE_CODE?: string;
    CURRENCY_ID?: number;
    TOTAL_AMOUNT?: number;
    CREDIT?: number;
    DEBIT?: number;
    NET_AMOUNT?: number;
    TAX_AMOUNT?: number;
}>;
export type UnifiedFolioRecord = z.infer<typeof UnifiedFolioRecordSchema>;
export declare const GetUnifiedFolioResultSchema: z.ZodArray<z.ZodObject<{
    TARGET_TYPE: z.ZodEnum<["AGENT", "GUEST"]>;
    AGENT_ID: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    AGENT_NAME: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    GUEST_ID: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    GUEST_NAME: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    GUEST_EMAIL: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    BOOKING_ID: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    BOOKING_NUMBER: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    DOC_ID: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    DOC_NUMBER: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    DOC_DATE: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    DOC_TYPE: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    DOC_HOUR: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    DOC_MINUTE: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    FD_TYPE_CODE: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    CURRENCY_ID: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    TOTAL_AMOUNT: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    CREDIT: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    DEBIT: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    NET_AMOUNT: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    TAX_AMOUNT: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
}, "strip", z.ZodTypeAny, {
    TARGET_TYPE?: "AGENT" | "GUEST";
    AGENT_ID?: number;
    AGENT_NAME?: string;
    GUEST_ID?: number;
    GUEST_NAME?: string;
    GUEST_EMAIL?: string;
    BOOKING_ID?: number;
    BOOKING_NUMBER?: string;
    DOC_ID?: number;
    DOC_NUMBER?: string;
    DOC_DATE?: string;
    DOC_TYPE?: string;
    DOC_HOUR?: number;
    DOC_MINUTE?: number;
    FD_TYPE_CODE?: string;
    CURRENCY_ID?: number;
    TOTAL_AMOUNT?: number;
    CREDIT?: number;
    DEBIT?: number;
    NET_AMOUNT?: number;
    TAX_AMOUNT?: number;
}, {
    TARGET_TYPE?: "AGENT" | "GUEST";
    AGENT_ID?: number;
    AGENT_NAME?: string;
    GUEST_ID?: number;
    GUEST_NAME?: string;
    GUEST_EMAIL?: string;
    BOOKING_ID?: number;
    BOOKING_NUMBER?: string;
    DOC_ID?: number;
    DOC_NUMBER?: string;
    DOC_DATE?: string;
    DOC_TYPE?: string;
    DOC_HOUR?: number;
    DOC_MINUTE?: number;
    FD_TYPE_CODE?: string;
    CURRENCY_ID?: number;
    TOTAL_AMOUNT?: number;
    CREDIT?: number;
    DEBIT?: number;
    NET_AMOUNT?: number;
    TAX_AMOUNT?: number;
}>, "many">;
export type GetUnifiedFolioResult = z.infer<typeof GetUnifiedFolioResultSchema>;
/** Paginated unified-folio response: the current page of rows plus the total count. */
export interface GetUnifiedFolioResponse {
    rows: GetUnifiedFolioResult;
    total: number;
}
export declare const PrintGuestFolioDocParamsSchema: z.ZodObject<{
    property_id: z.ZodNumber;
    booking_nbr: z.ZodString;
    mode: z.ZodString;
    reference: z.ZodString;
    extras: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    property_id?: number;
    reference?: string;
    booking_nbr?: string;
    mode?: string;
    extras?: string;
}, {
    property_id?: number;
    reference?: string;
    booking_nbr?: string;
    mode?: string;
    extras?: string;
}>;
export type PrintGuestFolioDocParams = z.infer<typeof PrintGuestFolioDocParamsSchema>;
export declare const GetExposedBookingsByInvoicedStatusParamsSchema: z.ZodObject<{
    property_id: z.ZodNumber;
    booking_nbr: z.ZodString;
    from_date: z.ZodEffects<z.ZodString, string, string>;
    to_date: z.ZodEffects<z.ZodString, string, string>;
    source: z.ZodOptional<z.ZodString>;
    is_totally_invoiced: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    start_row: z.ZodDefault<z.ZodNumber>;
    end_row: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    property_id?: number;
    booking_nbr?: string;
    source?: string;
    from_date?: string;
    to_date?: string;
    is_totally_invoiced?: boolean;
    start_row?: number;
    end_row?: number;
}, {
    property_id?: number;
    booking_nbr?: string;
    source?: string;
    from_date?: string;
    to_date?: string;
    is_totally_invoiced?: boolean;
    start_row?: number;
    end_row?: number;
}>;
export type GetExposedBookingsByInvoicedStatusParams = z.infer<typeof GetExposedBookingsByInvoicedStatusParamsSchema>;
export type ExposedBookingByInvoicedStatus = Booking & {
    invoice_info: BookingInvoiceInfo;
};
export type GetExposedBookingsByInvoicedStatusResult = {
    bookings: ExposedBookingByInvoicedStatus[];
    total_count: number;
};
export declare const GetDayUseBookingsForCalendarParamsSchema: z.ZodObject<{
    property_id: z.ZodNumber;
    from_date: z.ZodEffects<z.ZodString, string, string>;
    to_date: z.ZodEffects<z.ZodString, string, string>;
}, "strip", z.ZodTypeAny, {
    property_id?: number;
    from_date?: string;
    to_date?: string;
}, {
    property_id?: number;
    from_date?: string;
    to_date?: string;
}>;
export type GetDayUseBookingsForCalendarParams = z.infer<typeof GetDayUseBookingsForCalendarParamsSchema>;
export type DayUseBookings = {
    bh_id: number;
    book_nbr: string;
    from_time: string;
    gross_amount: number;
    guest_first_name: string;
    guest_last_name: string;
    net_amount: number;
    room_type_id: number;
    service_price: number;
    target_date: string;
    tax_amount: number;
    to_time: string;
    unit_id: number;
};
export declare const CalculateNetAmountParamsSchema: z.ZodObject<{
    property_id: z.ZodNumber;
    amount: z.ZodNumber;
    taxes_to_include: z.ZodOptional<z.ZodArray<z.ZodEnum<["VAT", "CITY_TAX", "SERVICE_CHARGE"]>, "many">>;
}, "strip", z.ZodTypeAny, {
    property_id?: number;
    amount?: number;
    taxes_to_include?: ("VAT" | "CITY_TAX" | "SERVICE_CHARGE")[];
}, {
    property_id?: number;
    amount?: number;
    taxes_to_include?: ("VAT" | "CITY_TAX" | "SERVICE_CHARGE")[];
}>;
export type CalculateNetAmountParams = z.infer<typeof CalculateNetAmountParamsSchema>;
export declare const CloneRatesParamsSchema: z.ZodObject<{
    AC_ID: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    SOURCE_FROM_DATE: z.ZodString;
    SOURCE_TO_DATE: z.ZodString;
    TARGET_FROM_DATE: z.ZodString;
    VALUE_TO_ADD: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    PERCENTAGE_TO_ADD: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    SELECTED_ROOM_TYPE_IDS: z.ZodArray<z.ZodNumber, "many">;
    DAYS_OF_WEEK: z.ZodArray<z.ZodNumber, "many">;
    IS_COPY_MLS: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
}, "strip", z.ZodTypeAny, {
    AC_ID?: number;
    SOURCE_FROM_DATE?: string;
    SOURCE_TO_DATE?: string;
    TARGET_FROM_DATE?: string;
    VALUE_TO_ADD?: number;
    PERCENTAGE_TO_ADD?: number;
    SELECTED_ROOM_TYPE_IDS?: number[];
    DAYS_OF_WEEK?: number[];
    IS_COPY_MLS?: boolean;
}, {
    AC_ID?: number;
    SOURCE_FROM_DATE?: string;
    SOURCE_TO_DATE?: string;
    TARGET_FROM_DATE?: string;
    VALUE_TO_ADD?: number;
    PERCENTAGE_TO_ADD?: number;
    SELECTED_ROOM_TYPE_IDS?: number[];
    DAYS_OF_WEEK?: number[];
    IS_COPY_MLS?: boolean;
}>;
export type CloneRatesParams = z.infer<typeof CloneRatesParamsSchema>;
export declare const GetDeletedBookingsParamsSchema: z.ZodObject<{
    property_id: z.ZodNumber;
    date: z.ZodEffects<z.ZodString, string, string>;
}, "strip", z.ZodTypeAny, {
    date?: string;
    property_id?: number;
}, {
    date?: string;
    property_id?: number;
}>;
export type GetDeletedBookingsParams = z.infer<typeof GetDeletedBookingsParamsSchema>;
export type GetDeletedBookings = Booking[];
