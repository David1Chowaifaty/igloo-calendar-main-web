import * as z from 'zod';
import { Booking, IBookingPickupInfo, RoomInOut } from "../../models/booking.dto";
export declare const CurrencySchema: z.ZodObject<{
    id: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    id?: number;
}, {
    id?: number;
}>;
export type Currency = z.infer<typeof CurrencySchema>;
export declare const CurrencyWithCodeSchema: z.ZodObject<z.objectUtil.extendShape<{
    id: z.ZodNumber;
}, {
    code: z.ZodOptional<z.ZodString>;
}>, "strip", z.ZodTypeAny, {
    code?: string;
    id?: number;
}, {
    code?: string;
    id?: number;
}>;
export type CurrencyWithCode = z.infer<typeof CurrencyWithCodeSchema>;
export declare const ItemSchema: z.ZodObject<{
    amount: z.ZodNumber;
    type: z.ZodOptional<z.ZodString>;
    key: z.ZodUnion<[z.ZodNumber, z.ZodOptional<z.ZodString>]>;
    description: z.ZodDefault<z.ZodOptional<z.ZodOptional<z.ZodString>>>;
}, "strip", z.ZodTypeAny, {
    description?: string;
    type?: string;
    key?: string | number;
    amount?: number;
}, {
    description?: string;
    type?: string;
    key?: string | number;
    amount?: number;
}>;
export type Item = z.infer<typeof ItemSchema>;
export declare const TargetSchema: z.ZodObject<{
    code: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    code?: string;
    description?: string;
}, {
    code?: string;
    description?: string;
}>;
export type Target = z.infer<typeof TargetSchema>;
export declare const UnblockUnitByPeriodPropsSchema: z.ZodObject<{
    unit_id: z.ZodNumber;
    from_date: z.ZodOptional<z.ZodString>;
    to_date: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    unit_id?: number;
    from_date?: string;
    to_date?: string;
}, {
    unit_id?: number;
    from_date?: string;
    to_date?: string;
}>;
export type UnblockUnitByPeriodProps = z.infer<typeof UnblockUnitByPeriodPropsSchema>;
export declare const GetNextValuePropsSchema: z.ZodObject<{
    starter: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    starter?: string;
}, {
    starter?: string;
}>;
export type GetNextValueProps = z.infer<typeof GetNextValuePropsSchema>;
export declare const GetExposedApplicablePoliciesPropsSchema: z.ZodObject<z.objectUtil.extendShape<{
    language: z.ZodDefault<z.ZodOptional<z.ZodString>>;
}, {
    booking_nbr: z.ZodOptional<z.ZodString>;
    currency_id: z.ZodNumber;
    rate_plan_id: z.ZodNumber;
    room_type_id: z.ZodNumber;
    property_id: z.ZodNumber;
    is_preserve_history: z.ZodOptional<z.ZodBoolean>;
    room_identifier: z.ZodOptional<z.ZodOptional<z.ZodString>>;
}>, "strip", z.ZodTypeAny, {
    language?: string;
    property_id?: number;
    room_type_id?: number;
    currency_id?: number;
    booking_nbr?: string;
    room_identifier?: string;
    rate_plan_id?: number;
    is_preserve_history?: boolean;
}, {
    language?: string;
    property_id?: number;
    room_type_id?: number;
    currency_id?: number;
    booking_nbr?: string;
    room_identifier?: string;
    rate_plan_id?: number;
    is_preserve_history?: boolean;
}>;
export type GetExposedApplicablePoliciesProps = z.infer<typeof GetExposedApplicablePoliciesPropsSchema>;
export declare const HandleExposedRoomInOutPropsSchema: z.ZodObject<{
    booking_nbr: z.ZodOptional<z.ZodString>;
    room_identifier: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    status?: string;
    booking_nbr?: string;
    room_identifier?: string;
}, {
    status?: string;
    booking_nbr?: string;
    room_identifier?: string;
}>;
export type HandleExposedRoomInOutProps = z.infer<typeof HandleExposedRoomInOutPropsSchema> & {
    status: RoomInOut['code'];
};
export declare const GetPenaltyStatementPropsSchema: z.ZodObject<z.objectUtil.extendShape<{
    language: z.ZodDefault<z.ZodOptional<z.ZodString>>;
}, {
    booking_nbr: z.ZodOptional<z.ZodString>;
    currency_id: z.ZodNumber;
}>, "strip", z.ZodTypeAny, {
    language?: string;
    currency_id?: number;
    booking_nbr?: string;
}, {
    language?: string;
    currency_id?: number;
    booking_nbr?: string;
}>;
export type GetPenaltyStatementProps = z.infer<typeof GetPenaltyStatementPropsSchema>;
export declare const SetExposedRestrictionPerRoomTypePropsSchema: z.ZodObject<{
    is_closed: z.ZodBoolean;
    restrictions: z.ZodArray<z.ZodObject<{
        room_type_id: z.ZodUnion<[z.ZodNumber, z.ZodOptional<z.ZodString>]>;
        night: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        room_type_id?: string | number;
        night?: string;
    }, {
        room_type_id?: string | number;
        night?: string;
    }>, "many">;
    operation_type: z.ZodOptional<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    is_closed?: boolean;
    restrictions?: {
        room_type_id?: string | number;
        night?: string;
    }[];
    operation_type?: string;
}, {
    is_closed?: boolean;
    restrictions?: {
        room_type_id?: string | number;
        night?: string;
    }[];
    operation_type?: string;
}>;
export type SetExposedRestrictionPerRoomTypeProps = z.infer<typeof SetExposedRestrictionPerRoomTypePropsSchema>;
export declare const ChangeExposedBookingStatusPropsSchema: z.ZodObject<{
    book_nbr: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    status?: string;
    book_nbr?: string;
}, {
    status?: string;
    book_nbr?: string;
}>;
export type ChangeExposedBookingStatusProps = z.infer<typeof ChangeExposedBookingStatusPropsSchema>;
export declare const GetBookingAvailabilityPropsSchema: z.ZodObject<z.objectUtil.extendShape<{
    language: z.ZodDefault<z.ZodOptional<z.ZodString>>;
}, {
    from_date: z.ZodOptional<z.ZodString>;
    to_date: z.ZodOptional<z.ZodString>;
    propertyid: z.ZodNumber;
    adultChildCount: z.ZodObject<{
        adult: z.ZodNumber;
        child: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        adult?: number;
        child?: number;
    }, {
        adult?: number;
        child?: number;
    }>;
    room_type_ids: z.ZodArray<z.ZodNumber, "many">;
    room_type_ids_to_update: z.ZodOptional<z.ZodArray<z.ZodNumber, "many">>;
    rate_plan_ids: z.ZodOptional<z.ZodArray<z.ZodNumber, "many">>;
    currency: z.ZodObject<z.objectUtil.extendShape<{
        id: z.ZodNumber;
    }, {
        code: z.ZodOptional<z.ZodString>;
    }>, "strip", z.ZodTypeAny, {
        code?: string;
        id?: number;
    }, {
        code?: string;
        id?: number;
    }>;
    is_in_agent_mode: z.ZodOptional<z.ZodBoolean>;
    agent_id: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodOptional<z.ZodString>]>>;
}>, "strip", z.ZodTypeAny, {
    language?: string;
    currency?: {
        code?: string;
        id?: number;
    };
    from_date?: string;
    to_date?: string;
    room_type_ids?: number[];
    agent_id?: string | number;
    propertyid?: number;
    adultChildCount?: {
        adult?: number;
        child?: number;
    };
    room_type_ids_to_update?: number[];
    rate_plan_ids?: number[];
    is_in_agent_mode?: boolean;
}, {
    language?: string;
    currency?: {
        code?: string;
        id?: number;
    };
    from_date?: string;
    to_date?: string;
    room_type_ids?: number[];
    agent_id?: string | number;
    propertyid?: number;
    adultChildCount?: {
        adult?: number;
        child?: number;
    };
    room_type_ids_to_update?: number[];
    rate_plan_ids?: number[];
    is_in_agent_mode?: boolean;
}>;
export type GetBookingAvailabilityProps = z.infer<typeof GetBookingAvailabilityPropsSchema>;
export declare const BlockAvailabilityForBracketsPropsSchema: z.ZodObject<{
    unit_id: z.ZodNumber;
    block_status_code: z.ZodOptional<z.ZodEnum<["003", "004", "002"]>>;
    description: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    property_id: z.ZodNumber;
    brackets: z.ZodArray<z.ZodObject<{
        from_date: z.ZodOptional<z.ZodString>;
        to_date: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        from_date?: string;
        to_date?: string;
    }, {
        from_date?: string;
        to_date?: string;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    description?: string;
    property_id?: number;
    unit_id?: number;
    block_status_code?: "002" | "003" | "004";
    brackets?: {
        from_date?: string;
        to_date?: string;
    }[];
}, {
    description?: string;
    property_id?: number;
    unit_id?: number;
    block_status_code?: "002" | "003" | "004";
    brackets?: {
        from_date?: string;
        to_date?: string;
    }[];
}>;
export type BlockAvailabilityForBracketsProps = z.infer<typeof BlockAvailabilityForBracketsPropsSchema>;
export declare const SetDepartureTimePropsSchema: z.ZodObject<{
    property_id: z.ZodNumber;
    room_identifier: z.ZodOptional<z.ZodString>;
    code: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    code?: string;
    property_id?: number;
    room_identifier?: string;
}, {
    code?: string;
    property_id?: number;
    room_identifier?: string;
}>;
export type SetDepartureTimeProps = z.infer<typeof SetDepartureTimePropsSchema>;
export declare const DoBookingExtraServicePropsSchema: z.ZodObject<{
    service: z.ZodType<{
        description?: string;
        currency_id?: number;
        agent?: {
            code?: string;
            name?: string;
            id?: number;
            email?: string;
            property_id?: any;
            address?: string;
            agent_rate_type_code?: {
                code?: string;
                description?: string;
            };
            agent_type_code?: {
                code?: string;
                description?: string;
            };
            city?: string;
            contact_name?: string;
            contract_nbr?: any;
            country_id?: number;
            currency_id?: any;
            due_balance?: any;
            email_copied_upon_booking?: string;
            is_active?: boolean;
            is_send_guest_confirmation_email?: boolean;
            notes?: string;
            payment_mode?: {
                code?: string;
                description?: string;
            };
            phone?: string;
            provided_discount?: any;
            question?: string;
            sort_order?: any;
            tax_nbr?: string;
            reference?: string;
            verification_mode?: string;
            has_opening_balance?: boolean;
            cl_post_timing?: {
                code?: string;
                description?: string;
            };
            rt_namings?: {
                name?: string;
                id?: number;
                room_type_id?: number;
            }[];
            pr_id?: number;
        };
        system_id?: number;
        charges?: {
            total_amount?: number;
            city_tax_amount?: number;
            city_tax_percent?: number;
            net_amount?: number;
            service_charge_amount?: number;
            service_charge_percent?: number;
            tax_amount?: number;
            vat_amount?: number;
            vat_percent?: number;
        };
        cost?: number;
        room_identifier?: string;
        category?: {
            code?: string;
        };
        booking_system_id?: number;
        end_date?: string;
        start_date?: string;
        price?: number;
        pr_id?: number;
        from_time?: string;
        to_time?: string;
    }, z.ZodTypeDef, {
        description?: string;
        currency_id?: number;
        agent?: {
            code?: string;
            name?: string;
            id?: number;
            email?: string;
            property_id?: any;
            address?: string;
            agent_rate_type_code?: {
                code?: string;
                description?: string;
            };
            agent_type_code?: {
                code?: string;
                description?: string;
            };
            city?: string;
            contact_name?: string;
            contract_nbr?: any;
            country_id?: number;
            currency_id?: any;
            due_balance?: any;
            email_copied_upon_booking?: string;
            is_active?: boolean;
            is_send_guest_confirmation_email?: boolean;
            notes?: string;
            payment_mode?: {
                code?: string;
                description?: string;
            };
            phone?: string;
            provided_discount?: any;
            question?: string;
            sort_order?: any;
            tax_nbr?: string;
            reference?: string;
            verification_mode?: string;
            has_opening_balance?: boolean;
            cl_post_timing?: {
                code?: string;
                description?: string;
            };
            rt_namings?: {
                name?: string;
                id?: number;
                room_type_id?: number;
            }[];
            pr_id?: number;
        };
        system_id?: number;
        charges?: {
            total_amount?: number;
            city_tax_amount?: number;
            city_tax_percent?: number;
            net_amount?: number;
            service_charge_amount?: number;
            service_charge_percent?: number;
            tax_amount?: number;
            vat_amount?: number;
            vat_percent?: number;
        };
        cost?: number;
        room_identifier?: string;
        category?: {
            code?: string;
        };
        booking_system_id?: number;
        end_date?: string;
        start_date?: string;
        price?: number;
        pr_id?: number;
        from_time?: string;
        to_time?: string;
    }>;
    booking_nbr: z.ZodUnion<[z.ZodNumber, z.ZodOptional<z.ZodString>]>;
    is_remove: z.ZodBoolean;
}, "strip", z.ZodTypeAny, {
    booking_nbr?: string | number;
    service?: {
        description?: string;
        currency_id?: number;
        agent?: {
            code?: string;
            name?: string;
            id?: number;
            email?: string;
            property_id?: any;
            address?: string;
            agent_rate_type_code?: {
                code?: string;
                description?: string;
            };
            agent_type_code?: {
                code?: string;
                description?: string;
            };
            city?: string;
            contact_name?: string;
            contract_nbr?: any;
            country_id?: number;
            currency_id?: any;
            due_balance?: any;
            email_copied_upon_booking?: string;
            is_active?: boolean;
            is_send_guest_confirmation_email?: boolean;
            notes?: string;
            payment_mode?: {
                code?: string;
                description?: string;
            };
            phone?: string;
            provided_discount?: any;
            question?: string;
            sort_order?: any;
            tax_nbr?: string;
            reference?: string;
            verification_mode?: string;
            has_opening_balance?: boolean;
            cl_post_timing?: {
                code?: string;
                description?: string;
            };
            rt_namings?: {
                name?: string;
                id?: number;
                room_type_id?: number;
            }[];
            pr_id?: number;
        };
        system_id?: number;
        charges?: {
            total_amount?: number;
            city_tax_amount?: number;
            city_tax_percent?: number;
            net_amount?: number;
            service_charge_amount?: number;
            service_charge_percent?: number;
            tax_amount?: number;
            vat_amount?: number;
            vat_percent?: number;
        };
        cost?: number;
        room_identifier?: string;
        category?: {
            code?: string;
        };
        booking_system_id?: number;
        end_date?: string;
        start_date?: string;
        price?: number;
        pr_id?: number;
        from_time?: string;
        to_time?: string;
    };
    is_remove?: boolean;
}, {
    booking_nbr?: string | number;
    service?: {
        description?: string;
        currency_id?: number;
        agent?: {
            code?: string;
            name?: string;
            id?: number;
            email?: string;
            property_id?: any;
            address?: string;
            agent_rate_type_code?: {
                code?: string;
                description?: string;
            };
            agent_type_code?: {
                code?: string;
                description?: string;
            };
            city?: string;
            contact_name?: string;
            contract_nbr?: any;
            country_id?: number;
            currency_id?: any;
            due_balance?: any;
            email_copied_upon_booking?: string;
            is_active?: boolean;
            is_send_guest_confirmation_email?: boolean;
            notes?: string;
            payment_mode?: {
                code?: string;
                description?: string;
            };
            phone?: string;
            provided_discount?: any;
            question?: string;
            sort_order?: any;
            tax_nbr?: string;
            reference?: string;
            verification_mode?: string;
            has_opening_balance?: boolean;
            cl_post_timing?: {
                code?: string;
                description?: string;
            };
            rt_namings?: {
                name?: string;
                id?: number;
                room_type_id?: number;
            }[];
            pr_id?: number;
        };
        system_id?: number;
        charges?: {
            total_amount?: number;
            city_tax_amount?: number;
            city_tax_percent?: number;
            net_amount?: number;
            service_charge_amount?: number;
            service_charge_percent?: number;
            tax_amount?: number;
            vat_amount?: number;
            vat_percent?: number;
        };
        cost?: number;
        room_identifier?: string;
        category?: {
            code?: string;
        };
        booking_system_id?: number;
        end_date?: string;
        start_date?: string;
        price?: number;
        pr_id?: number;
        from_time?: string;
        to_time?: string;
    };
    is_remove?: boolean;
}>;
export type DoBookingExtraServiceProps = z.infer<typeof DoBookingExtraServicePropsSchema>;
export interface IBookingProps {
    bookedByInfoData: any;
    check_in: boolean;
    fromDate: Date;
    toDate: Date;
    guestData: any;
    totalNights: number;
    source: {
        code: string;
        description: string;
    };
    propertyid: number;
    rooms: any[];
    currency: {
        id: number;
        code: string;
    };
    pickup_info: IBookingPickupInfo | null;
    bookingNumber?: string;
    defaultGuest?: any;
    arrivalTime?: any;
    pr_id?: number;
    identifier?: string;
    extras: {
        key: string;
        value: string;
    }[] | null;
}
export declare const GetRoomsToCheckInPropsSchema: z.ZodObject<z.objectUtil.extendShape<{
    language: z.ZodDefault<z.ZodOptional<z.ZodString>>;
}, {
    property_id: z.ZodString;
    check_in_date: z.ZodString;
    page_index: z.ZodDefault<z.ZodNumber>;
    page_size: z.ZodDefault<z.ZodNumber>;
}>, "strip", z.ZodTypeAny, {
    language?: string;
    property_id?: string;
    page_index?: number;
    page_size?: number;
    check_in_date?: string;
}, {
    language?: string;
    property_id?: string;
    page_index?: number;
    page_size?: number;
    check_in_date?: string;
}>;
export type GetRoomsToCheckInProps = z.infer<typeof GetRoomsToCheckInPropsSchema>;
export declare const GetRoomsToCheckOutPropsSchema: z.ZodObject<z.objectUtil.extendShape<{
    language: z.ZodDefault<z.ZodOptional<z.ZodString>>;
}, {
    property_id: z.ZodString;
    check_out_date: z.ZodString;
    page_index: z.ZodDefault<z.ZodNumber>;
    page_size: z.ZodDefault<z.ZodNumber>;
}>, "strip", z.ZodTypeAny, {
    language?: string;
    property_id?: string;
    page_index?: number;
    page_size?: number;
    check_out_date?: string;
}, {
    language?: string;
    property_id?: string;
    page_index?: number;
    page_size?: number;
    check_out_date?: string;
}>;
export type GetRoomsToCheckOutProps = z.infer<typeof GetRoomsToCheckOutPropsSchema>;
export interface RoomsToProcessResult {
    bookings: Booking[];
    total_count: number;
}
export declare const GetBookingInvoiceInfoPropsSchema: z.ZodObject<z.objectUtil.extendShape<{
    language: z.ZodDefault<z.ZodOptional<z.ZodString>>;
}, {
    booking_nbr: z.ZodOptional<z.ZodString>;
}>, "strip", z.ZodTypeAny, {
    language?: string;
    booking_nbr?: string;
}, {
    language?: string;
    booking_nbr?: string;
}>;
export type GetBookingInvoiceInfoProps = z.infer<typeof GetBookingInvoiceInfoPropsSchema>;
export declare const VoidInvoicePropsSchema: z.ZodObject<{
    invoice_nbr: z.ZodOptional<z.ZodString>;
    reason: z.ZodOptional<z.ZodString>;
    property_id: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    property_id?: number;
    invoice_nbr?: string;
    reason?: string;
}, {
    property_id?: number;
    invoice_nbr?: string;
    reason?: string;
}>;
export declare const InvoiceSchema: z.ZodObject<{
    booking_nbr: z.ZodOptional<z.ZodString>;
    currency: z.ZodObject<{
        id: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        id?: number;
    }, {
        id?: number;
    }>;
    target: z.ZodObject<{
        code: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        code?: string;
        description?: string;
    }, {
        code?: string;
        description?: string;
    }>;
    Date: z.ZodOptional<z.ZodString>;
    nbr: z.ZodOptional<z.ZodString>;
    remark: z.ZodOptional<z.ZodString>;
    billed_to_name: z.ZodOptional<z.ZodString>;
    billed_to_tax: z.ZodOptional<z.ZodString>;
    items: z.ZodArray<z.ZodObject<{
        amount: z.ZodNumber;
        type: z.ZodOptional<z.ZodString>;
        key: z.ZodUnion<[z.ZodNumber, z.ZodOptional<z.ZodString>]>;
        description: z.ZodDefault<z.ZodOptional<z.ZodOptional<z.ZodString>>>;
    }, "strip", z.ZodTypeAny, {
        description?: string;
        type?: string;
        key?: string | number;
        amount?: number;
    }, {
        description?: string;
        type?: string;
        key?: string | number;
        amount?: number;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    currency?: {
        id?: number;
    };
    booking_nbr?: string;
    nbr?: string;
    billed_to_name?: string;
    billed_to_tax?: string;
    items?: {
        description?: string;
        type?: string;
        key?: string | number;
        amount?: number;
    }[];
    remark?: string;
    target?: {
        code?: string;
        description?: string;
    };
    Date?: string;
}, {
    currency?: {
        id?: number;
    };
    booking_nbr?: string;
    nbr?: string;
    billed_to_name?: string;
    billed_to_tax?: string;
    items?: {
        description?: string;
        type?: string;
        key?: string | number;
        amount?: number;
    }[];
    remark?: string;
    target?: {
        code?: string;
        description?: string;
    };
    Date?: string;
}>;
export type Invoice = z.infer<typeof InvoiceSchema>;
export declare const IssueInvoicePropsSchema: z.ZodObject<{
    is_proforma: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    property_id: z.ZodNumber;
    invoice: z.ZodObject<{
        booking_nbr: z.ZodOptional<z.ZodString>;
        currency: z.ZodObject<{
            id: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            id?: number;
        }, {
            id?: number;
        }>;
        target: z.ZodObject<{
            code: z.ZodOptional<z.ZodString>;
            description: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            code?: string;
            description?: string;
        }, {
            code?: string;
            description?: string;
        }>;
        Date: z.ZodOptional<z.ZodString>;
        nbr: z.ZodOptional<z.ZodString>;
        remark: z.ZodOptional<z.ZodString>;
        billed_to_name: z.ZodOptional<z.ZodString>;
        billed_to_tax: z.ZodOptional<z.ZodString>;
        items: z.ZodArray<z.ZodObject<{
            amount: z.ZodNumber;
            type: z.ZodOptional<z.ZodString>;
            key: z.ZodUnion<[z.ZodNumber, z.ZodOptional<z.ZodString>]>;
            description: z.ZodDefault<z.ZodOptional<z.ZodOptional<z.ZodString>>>;
        }, "strip", z.ZodTypeAny, {
            description?: string;
            type?: string;
            key?: string | number;
            amount?: number;
        }, {
            description?: string;
            type?: string;
            key?: string | number;
            amount?: number;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        currency?: {
            id?: number;
        };
        booking_nbr?: string;
        nbr?: string;
        billed_to_name?: string;
        billed_to_tax?: string;
        items?: {
            description?: string;
            type?: string;
            key?: string | number;
            amount?: number;
        }[];
        remark?: string;
        target?: {
            code?: string;
            description?: string;
        };
        Date?: string;
    }, {
        currency?: {
            id?: number;
        };
        booking_nbr?: string;
        nbr?: string;
        billed_to_name?: string;
        billed_to_tax?: string;
        items?: {
            description?: string;
            type?: string;
            key?: string | number;
            amount?: number;
        }[];
        remark?: string;
        target?: {
            code?: string;
            description?: string;
        };
        Date?: string;
    }>;
}, "strip", z.ZodTypeAny, {
    invoice?: {
        currency?: {
            id?: number;
        };
        booking_nbr?: string;
        nbr?: string;
        billed_to_name?: string;
        billed_to_tax?: string;
        items?: {
            description?: string;
            type?: string;
            key?: string | number;
            amount?: number;
        }[];
        remark?: string;
        target?: {
            code?: string;
            description?: string;
        };
        Date?: string;
    };
    property_id?: number;
    is_proforma?: boolean;
}, {
    invoice?: {
        currency?: {
            id?: number;
        };
        booking_nbr?: string;
        nbr?: string;
        billed_to_name?: string;
        billed_to_tax?: string;
        items?: {
            description?: string;
            type?: string;
            key?: string | number;
            amount?: number;
        }[];
        remark?: string;
        target?: {
            code?: string;
            description?: string;
        };
        Date?: string;
    };
    property_id?: number;
    is_proforma?: boolean;
}>;
export type IssueInvoiceProps = z.infer<typeof IssueInvoicePropsSchema>;
export type VoidInvoiceProps = z.infer<typeof VoidInvoicePropsSchema>;
export declare const PrintInvoicePropsSchema: z.ZodObject<{
    invoice_nbr: z.ZodOptional<z.ZodString>;
    property_id: z.ZodNumber;
    mode: z.ZodEnum<["invoice", "creditnote", "proforma"]>;
    invoice: z.ZodOptional<z.ZodObject<{
        booking_nbr: z.ZodOptional<z.ZodString>;
        currency: z.ZodObject<{
            id: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            id?: number;
        }, {
            id?: number;
        }>;
        target: z.ZodObject<{
            code: z.ZodOptional<z.ZodString>;
            description: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            code?: string;
            description?: string;
        }, {
            code?: string;
            description?: string;
        }>;
        Date: z.ZodOptional<z.ZodString>;
        nbr: z.ZodOptional<z.ZodString>;
        remark: z.ZodOptional<z.ZodString>;
        billed_to_name: z.ZodOptional<z.ZodString>;
        billed_to_tax: z.ZodOptional<z.ZodString>;
        items: z.ZodArray<z.ZodObject<{
            amount: z.ZodNumber;
            type: z.ZodOptional<z.ZodString>;
            key: z.ZodUnion<[z.ZodNumber, z.ZodOptional<z.ZodString>]>;
            description: z.ZodDefault<z.ZodOptional<z.ZodOptional<z.ZodString>>>;
        }, "strip", z.ZodTypeAny, {
            description?: string;
            type?: string;
            key?: string | number;
            amount?: number;
        }, {
            description?: string;
            type?: string;
            key?: string | number;
            amount?: number;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        currency?: {
            id?: number;
        };
        booking_nbr?: string;
        nbr?: string;
        billed_to_name?: string;
        billed_to_tax?: string;
        items?: {
            description?: string;
            type?: string;
            key?: string | number;
            amount?: number;
        }[];
        remark?: string;
        target?: {
            code?: string;
            description?: string;
        };
        Date?: string;
    }, {
        currency?: {
            id?: number;
        };
        booking_nbr?: string;
        nbr?: string;
        billed_to_name?: string;
        billed_to_tax?: string;
        items?: {
            description?: string;
            type?: string;
            key?: string | number;
            amount?: number;
        }[];
        remark?: string;
        target?: {
            code?: string;
            description?: string;
        };
        Date?: string;
    }>>;
}, "strip", z.ZodTypeAny, {
    invoice?: {
        currency?: {
            id?: number;
        };
        booking_nbr?: string;
        nbr?: string;
        billed_to_name?: string;
        billed_to_tax?: string;
        items?: {
            description?: string;
            type?: string;
            key?: string | number;
            amount?: number;
        }[];
        remark?: string;
        target?: {
            code?: string;
            description?: string;
        };
        Date?: string;
    };
    property_id?: number;
    invoice_nbr?: string;
    mode?: "invoice" | "proforma" | "creditnote";
}, {
    invoice?: {
        currency?: {
            id?: number;
        };
        booking_nbr?: string;
        nbr?: string;
        billed_to_name?: string;
        billed_to_tax?: string;
        items?: {
            description?: string;
            type?: string;
            key?: string | number;
            amount?: number;
        }[];
        remark?: string;
        target?: {
            code?: string;
            description?: string;
        };
        Date?: string;
    };
    property_id?: number;
    invoice_nbr?: string;
    mode?: "invoice" | "proforma" | "creditnote";
}>;
export type PrintInvoiceProps = z.infer<typeof PrintInvoicePropsSchema>;
export declare const ExposedGuestSchema: z.ZodObject<{
    address: z.ZodNull;
    alternative_email: z.ZodNull;
    cci: z.ZodNull;
    city: z.ZodNull;
    country: z.ZodNull;
    country_id: z.ZodNumber;
    country_phone_prefix: z.ZodString;
    dob: z.ZodNull;
    email: z.ZodString;
    first_name: z.ZodString;
    id: z.ZodNumber;
    id_info: z.ZodNull;
    is_main: z.ZodBoolean;
    last_name: z.ZodString;
    mobile: z.ZodString;
    mobile_without_prefix: z.ZodString;
    nbr_confirmed_bookings: z.ZodNumber;
    notes: z.ZodNull;
    password: z.ZodNull;
    subscribe_to_news_letter: z.ZodNull;
}, "strip", z.ZodTypeAny, {
    id?: number;
    email?: string;
    address?: null;
    city?: null;
    country_id?: number;
    notes?: null;
    mobile?: string;
    password?: null;
    country?: null;
    first_name?: string;
    last_name?: string;
    dob?: null;
    id_info?: null;
    is_main?: boolean;
    alternative_email?: null;
    cci?: null;
    country_phone_prefix?: string;
    mobile_without_prefix?: string;
    nbr_confirmed_bookings?: number;
    subscribe_to_news_letter?: null;
}, {
    id?: number;
    email?: string;
    address?: null;
    city?: null;
    country_id?: number;
    notes?: null;
    mobile?: string;
    password?: null;
    country?: null;
    first_name?: string;
    last_name?: string;
    dob?: null;
    id_info?: null;
    is_main?: boolean;
    alternative_email?: null;
    cci?: null;
    country_phone_prefix?: string;
    mobile_without_prefix?: string;
    nbr_confirmed_bookings?: number;
    subscribe_to_news_letter?: null;
}>;
export type ExposedGuest = z.infer<typeof ExposedGuestSchema>;
export declare const ExposedGuestsSchema: z.ZodArray<z.ZodObject<{
    address: z.ZodNull;
    alternative_email: z.ZodNull;
    cci: z.ZodNull;
    city: z.ZodNull;
    country: z.ZodNull;
    country_id: z.ZodNumber;
    country_phone_prefix: z.ZodString;
    dob: z.ZodNull;
    email: z.ZodString;
    first_name: z.ZodString;
    id: z.ZodNumber;
    id_info: z.ZodNull;
    is_main: z.ZodBoolean;
    last_name: z.ZodString;
    mobile: z.ZodString;
    mobile_without_prefix: z.ZodString;
    nbr_confirmed_bookings: z.ZodNumber;
    notes: z.ZodNull;
    password: z.ZodNull;
    subscribe_to_news_letter: z.ZodNull;
}, "strip", z.ZodTypeAny, {
    id?: number;
    email?: string;
    address?: null;
    city?: null;
    country_id?: number;
    notes?: null;
    mobile?: string;
    password?: null;
    country?: null;
    first_name?: string;
    last_name?: string;
    dob?: null;
    id_info?: null;
    is_main?: boolean;
    alternative_email?: null;
    cci?: null;
    country_phone_prefix?: string;
    mobile_without_prefix?: string;
    nbr_confirmed_bookings?: number;
    subscribe_to_news_letter?: null;
}, {
    id?: number;
    email?: string;
    address?: null;
    city?: null;
    country_id?: number;
    notes?: null;
    mobile?: string;
    password?: null;
    country?: null;
    first_name?: string;
    last_name?: string;
    dob?: null;
    id_info?: null;
    is_main?: boolean;
    alternative_email?: null;
    cci?: null;
    country_phone_prefix?: string;
    mobile_without_prefix?: string;
    nbr_confirmed_bookings?: number;
    subscribe_to_news_letter?: null;
}>, "many">;
export type ExposedGuests = z.infer<typeof ExposedGuestsSchema>;
export declare const SetHbPreferencePropsSchema: z.ZodObject<{
    property_id: z.ZodNumber;
    room_identifier: z.ZodString;
    code: z.ZodUnion<[z.ZodLiteral<"001">, z.ZodLiteral<"002">]>;
}, "strip", z.ZodTypeAny, {
    code?: "001" | "002";
    property_id?: number;
    room_identifier?: string;
}, {
    code?: "001" | "002";
    property_id?: number;
    room_identifier?: string;
}>;
export type SetHbPreferenceProps = z.infer<typeof SetHbPreferencePropsSchema>;
export declare const CalculateExclusiveTaxPropsSchema: z.ZodObject<{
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
export type CalculateExclusiveTaxProps = z.infer<typeof CalculateExclusiveTaxPropsSchema>;
export declare const AckExposedRevisionPropsSchema: z.ZodObject<{
    revision_id: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    revision_id?: number;
}, {
    revision_id?: number;
}>;
export type AckExposedRevisionProps = z.infer<typeof AckExposedRevisionPropsSchema>;
export declare const VoidPaymentPropsSchema: z.ZodObject<{
    receipt_nbr: z.ZodString;
    booking_nbr: z.ZodString;
}, "strip", z.ZodTypeAny, {
    receipt_nbr?: string;
    booking_nbr?: string;
}, {
    receipt_nbr?: string;
    booking_nbr?: string;
}>;
export type VoidPaymentProps = z.infer<typeof VoidPaymentPropsSchema>;
export declare const CalculateOptimBaseGrossAmountParamsSchema: z.ZodObject<{
    booking_nbr: z.ZodString;
}, "strip", z.ZodTypeAny, {
    booking_nbr?: string;
}, {
    booking_nbr?: string;
}>;
export type CalculateOptimBaseGrossAmountParams = z.infer<typeof CalculateOptimBaseGrossAmountParamsSchema>;
export declare const SimulateDirectBookingParamsSchema: z.ZodObject<{
    booking_nbr: z.ZodString;
}, "strip", z.ZodTypeAny, {
    booking_nbr?: string;
}, {
    booking_nbr?: string;
}>;
export type SimulateDirectBookingParams = z.infer<typeof SimulateDirectBookingParamsSchema>;
export declare const DoDayUseParamsSchema: z.ZodObject<z.objectUtil.extendShape<{
    language: z.ZodDefault<z.ZodOptional<z.ZodString>>;
}, {
    is_to_block: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    booking: z.ZodObject<{
        property: z.ZodObject<{
            id: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            id?: number;
        }, {
            id?: number;
        }>;
        occupancy: z.ZodNullable<z.ZodOptional<z.ZodObject<{
            adult_nbr: z.ZodNullable<z.ZodNumber>;
            children_nbr: z.ZodNullable<z.ZodNumber>;
            infant_nbr: z.ZodNullable<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            adult_nbr?: number;
            children_nbr?: number;
            infant_nbr?: number;
        }, {
            adult_nbr?: number;
            children_nbr?: number;
            infant_nbr?: number;
        }>>>;
        currency: z.ZodObject<{
            id: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            id?: number;
        }, {
            id?: number;
        }>;
        source: z.ZodObject<{
            code: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            code?: string;
        }, {
            code?: string;
        }>;
        guest: z.ZodObject<{
            first_name: z.ZodString;
            last_name: z.ZodString;
            email: z.ZodUnion<[z.ZodString, z.ZodLiteral<"">]>;
            mobile: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            email?: string;
            mobile?: string;
            first_name?: string;
            last_name?: string;
        }, {
            email?: string;
            mobile?: string;
            first_name?: string;
            last_name?: string;
        }>;
        from_date: z.ZodString;
        to_date: z.ZodString;
        status: z.ZodObject<{
            code: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            code?: string;
        }, {
            code?: string;
        }>;
        remark: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        status?: {
            code?: string;
        };
        guest?: {
            email?: string;
            mobile?: string;
            first_name?: string;
            last_name?: string;
        };
        currency?: {
            id?: number;
        };
        property?: {
            id?: number;
        };
        source?: {
            code?: string;
        };
        from_date?: string;
        to_date?: string;
        occupancy?: {
            adult_nbr?: number;
            children_nbr?: number;
            infant_nbr?: number;
        };
        remark?: string;
    }, {
        status?: {
            code?: string;
        };
        guest?: {
            email?: string;
            mobile?: string;
            first_name?: string;
            last_name?: string;
        };
        currency?: {
            id?: number;
        };
        property?: {
            id?: number;
        };
        source?: {
            code?: string;
        };
        from_date?: string;
        to_date?: string;
        occupancy?: {
            adult_nbr?: number;
            children_nbr?: number;
            infant_nbr?: number;
        };
        remark?: string;
    }>;
    extra_service: z.ZodObject<{
        pr_id: z.ZodNumber;
        category: z.ZodObject<{
            code: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            code?: string;
        }, {
            code?: string;
        }>;
        description: z.ZodDefault<z.ZodOptional<z.ZodString>>;
        start_date: z.ZodString;
        end_date: z.ZodString;
        from_time: z.ZodString;
        to_time: z.ZodString;
        net_amount: z.ZodNumber;
        tax_amount: z.ZodNumber;
        gross_amount: z.ZodNumber;
        currency_id: z.ZodNumber;
        price: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        description?: string;
        currency_id?: number;
        category?: {
            code?: string;
        };
        net_amount?: number;
        tax_amount?: number;
        end_date?: string;
        start_date?: string;
        price?: number;
        pr_id?: number;
        from_time?: string;
        to_time?: string;
        gross_amount?: number;
    }, {
        description?: string;
        currency_id?: number;
        category?: {
            code?: string;
        };
        net_amount?: number;
        tax_amount?: number;
        end_date?: string;
        start_date?: string;
        price?: number;
        pr_id?: number;
        from_time?: string;
        to_time?: string;
        gross_amount?: number;
    }>;
}>, "strip", z.ZodTypeAny, {
    language?: string;
    extra_service?: {
        description?: string;
        currency_id?: number;
        category?: {
            code?: string;
        };
        net_amount?: number;
        tax_amount?: number;
        end_date?: string;
        start_date?: string;
        price?: number;
        pr_id?: number;
        from_time?: string;
        to_time?: string;
        gross_amount?: number;
    };
    is_to_block?: boolean;
    booking?: {
        status?: {
            code?: string;
        };
        guest?: {
            email?: string;
            mobile?: string;
            first_name?: string;
            last_name?: string;
        };
        currency?: {
            id?: number;
        };
        property?: {
            id?: number;
        };
        source?: {
            code?: string;
        };
        from_date?: string;
        to_date?: string;
        occupancy?: {
            adult_nbr?: number;
            children_nbr?: number;
            infant_nbr?: number;
        };
        remark?: string;
    };
}, {
    language?: string;
    extra_service?: {
        description?: string;
        currency_id?: number;
        category?: {
            code?: string;
        };
        net_amount?: number;
        tax_amount?: number;
        end_date?: string;
        start_date?: string;
        price?: number;
        pr_id?: number;
        from_time?: string;
        to_time?: string;
        gross_amount?: number;
    };
    is_to_block?: boolean;
    booking?: {
        status?: {
            code?: string;
        };
        guest?: {
            email?: string;
            mobile?: string;
            first_name?: string;
            last_name?: string;
        };
        currency?: {
            id?: number;
        };
        property?: {
            id?: number;
        };
        source?: {
            code?: string;
        };
        from_date?: string;
        to_date?: string;
        occupancy?: {
            adult_nbr?: number;
            children_nbr?: number;
            infant_nbr?: number;
        };
        remark?: string;
    };
}>;
export type DoDayUseParams = z.infer<typeof DoDayUseParamsSchema>;
export declare const SetArrivalTimePropsSchema: z.ZodObject<{
    property_id: z.ZodNumber;
    room_identifier: z.ZodString;
    code: z.ZodString;
}, "strip", z.ZodTypeAny, {
    code?: string;
    property_id?: number;
    room_identifier?: string;
}, {
    code?: string;
    property_id?: number;
    room_identifier?: string;
}>;
export type SetArrivalTimeProps = z.infer<typeof SetArrivalTimePropsSchema>;
export declare const GetCalendarDataParamsSchema: z.ZodObject<z.objectUtil.extendShape<{
    language: z.ZodDefault<z.ZodOptional<z.ZodString>>;
}, {
    propertyid: z.ZodNumber;
    from_date: z.ZodEffects<z.ZodString, string, string>;
    to_date: z.ZodEffects<z.ZodString, string, string>;
}>, "strip", z.ZodTypeAny, {
    language?: string;
    from_date?: string;
    to_date?: string;
    propertyid?: number;
}, {
    language?: string;
    from_date?: string;
    to_date?: string;
    propertyid?: number;
}>;
export type GetCalendarDataParams = z.infer<typeof GetCalendarDataParamsSchema>;
