import { z } from 'zod';
/** Predefined label for a country's second administrative level, e.g. "Governorate" or "State". */
export declare const LevelTwoNamingSchema: z.ZodObject<{
    code: z.ZodString;
    description: z.ZodString;
}, "strip", z.ZodTypeAny, {
    code?: string;
    description?: string;
}, {
    code?: string;
    description?: string;
}>;
export type LevelTwoNaming = z.infer<typeof LevelTwoNamingSchema>;
export declare const CountryCurrencySchema: z.ZodObject<{
    id: z.ZodNumber;
    code: z.ZodString;
}, "strip", z.ZodTypeAny, {
    code?: string;
    id?: number;
}, {
    code?: string;
    id?: number;
}>;
export type CountryCurrency = z.infer<typeof CountryCurrencySchema>;
/** Point of interest fields, before the "at least one type" rule. Use it for per-field validation. */
export declare const PoiBaseSchema: z.ZodObject<{
    /** Negative until the country has been saved. */
    id: z.ZodDefault<z.ZodNumber>;
    name: z.ZodString;
    latitude: z.ZodNumber;
    longitude: z.ZodNumber;
    is_pickup_location: z.ZodBoolean;
    /** Marks an area that includes hotels. */
    is_area: z.ZodBoolean;
}, "strip", z.ZodTypeAny, {
    name?: string;
    id?: number;
    latitude?: number;
    longitude?: number;
    is_pickup_location?: boolean;
    is_area?: boolean;
}, {
    name?: string;
    id?: number;
    latitude?: number;
    longitude?: number;
    is_pickup_location?: boolean;
    is_area?: boolean;
}>;
export type Poi = z.infer<typeof PoiBaseSchema>;
export declare const hasPoiType: (poi: Partial<Poi>) => boolean;
export declare const PoiSchema: z.ZodEffects<z.ZodObject<{
    /** Negative until the country has been saved. */
    id: z.ZodDefault<z.ZodNumber>;
    name: z.ZodString;
    latitude: z.ZodNumber;
    longitude: z.ZodNumber;
    is_pickup_location: z.ZodBoolean;
    /** Marks an area that includes hotels. */
    is_area: z.ZodBoolean;
}, "strip", z.ZodTypeAny, {
    name?: string;
    id?: number;
    latitude?: number;
    longitude?: number;
    is_pickup_location?: boolean;
    is_area?: boolean;
}, {
    name?: string;
    id?: number;
    latitude?: number;
    longitude?: number;
    is_pickup_location?: boolean;
    is_area?: boolean;
}>, {
    name?: string;
    id?: number;
    latitude?: number;
    longitude?: number;
    is_pickup_location?: boolean;
    is_area?: boolean;
}, {
    name?: string;
    id?: number;
    latitude?: number;
    longitude?: number;
    is_pickup_location?: boolean;
    is_area?: boolean;
}>;
export declare const CitySchema: z.ZodObject<{
    /** Negative until the country has been saved. */
    id: z.ZodDefault<z.ZodNumber>;
    name: z.ZodString;
    /** Hours from GMT, or null to follow the country's offset. */
    gmt_offset: z.ZodNullable<z.ZodNumber>;
    latitude: z.ZodNumber;
    longitude: z.ZodNumber;
    permalink: z.ZodString;
    pois: z.ZodArray<z.ZodEffects<z.ZodObject<{
        /** Negative until the country has been saved. */
        id: z.ZodDefault<z.ZodNumber>;
        name: z.ZodString;
        latitude: z.ZodNumber;
        longitude: z.ZodNumber;
        is_pickup_location: z.ZodBoolean;
        /** Marks an area that includes hotels. */
        is_area: z.ZodBoolean;
    }, "strip", z.ZodTypeAny, {
        name?: string;
        id?: number;
        latitude?: number;
        longitude?: number;
        is_pickup_location?: boolean;
        is_area?: boolean;
    }, {
        name?: string;
        id?: number;
        latitude?: number;
        longitude?: number;
        is_pickup_location?: boolean;
        is_area?: boolean;
    }>, {
        name?: string;
        id?: number;
        latitude?: number;
        longitude?: number;
        is_pickup_location?: boolean;
        is_area?: boolean;
    }, {
        name?: string;
        id?: number;
        latitude?: number;
        longitude?: number;
        is_pickup_location?: boolean;
        is_area?: boolean;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    name?: string;
    id?: number;
    permalink?: string;
    latitude?: number;
    longitude?: number;
    gmt_offset?: number;
    pois?: {
        name?: string;
        id?: number;
        latitude?: number;
        longitude?: number;
        is_pickup_location?: boolean;
        is_area?: boolean;
    }[];
}, {
    name?: string;
    id?: number;
    permalink?: string;
    latitude?: number;
    longitude?: number;
    gmt_offset?: number;
    pois?: {
        name?: string;
        id?: number;
        latitude?: number;
        longitude?: number;
        is_pickup_location?: boolean;
        is_area?: boolean;
    }[];
}>;
export type City = z.infer<typeof CitySchema>;
/** A named group of countries. One marketplace can be linked to any number of countries. */
export declare const MarketplaceSchema: z.ZodObject<{
    /** Negative until a country linked to it has been saved. */
    id: z.ZodDefault<z.ZodNumber>;
    name: z.ZodString;
}, "strip", z.ZodTypeAny, {
    name?: string;
    id?: number;
}, {
    name?: string;
    id?: number;
}>;
export type Marketplace = z.infer<typeof MarketplaceSchema>;
export declare const CountrySchema: z.ZodObject<{
    /** `-1` until the country has been saved. */
    id: z.ZodDefault<z.ZodNumber>;
    /** Reference name of the country. */
    ref: z.ZodString;
    english_name: z.ZodString;
    abbreviation: z.ZodString;
    /** Hours from GMT. Fractions are valid, e.g. `5.5` for India. */
    gmt_offset: z.ZodNumber;
    currency: z.ZodObject<{
        id: z.ZodNumber;
        code: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        code?: string;
        id?: number;
    }, {
        code?: string;
        id?: number;
    }>;
    phone_prefix: z.ZodString;
    level_two_naming: z.ZodNullable<z.ZodObject<{
        code: z.ZodString;
        description: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        code?: string;
        description?: string;
    }, {
        code?: string;
        description?: string;
    }>>;
    cities: z.ZodArray<z.ZodObject<{
        /** Negative until the country has been saved. */
        id: z.ZodDefault<z.ZodNumber>;
        name: z.ZodString;
        /** Hours from GMT, or null to follow the country's offset. */
        gmt_offset: z.ZodNullable<z.ZodNumber>;
        latitude: z.ZodNumber;
        longitude: z.ZodNumber;
        permalink: z.ZodString;
        pois: z.ZodArray<z.ZodEffects<z.ZodObject<{
            /** Negative until the country has been saved. */
            id: z.ZodDefault<z.ZodNumber>;
            name: z.ZodString;
            latitude: z.ZodNumber;
            longitude: z.ZodNumber;
            is_pickup_location: z.ZodBoolean;
            /** Marks an area that includes hotels. */
            is_area: z.ZodBoolean;
        }, "strip", z.ZodTypeAny, {
            name?: string;
            id?: number;
            latitude?: number;
            longitude?: number;
            is_pickup_location?: boolean;
            is_area?: boolean;
        }, {
            name?: string;
            id?: number;
            latitude?: number;
            longitude?: number;
            is_pickup_location?: boolean;
            is_area?: boolean;
        }>, {
            name?: string;
            id?: number;
            latitude?: number;
            longitude?: number;
            is_pickup_location?: boolean;
            is_area?: boolean;
        }, {
            name?: string;
            id?: number;
            latitude?: number;
            longitude?: number;
            is_pickup_location?: boolean;
            is_area?: boolean;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        name?: string;
        id?: number;
        permalink?: string;
        latitude?: number;
        longitude?: number;
        gmt_offset?: number;
        pois?: {
            name?: string;
            id?: number;
            latitude?: number;
            longitude?: number;
            is_pickup_location?: boolean;
            is_area?: boolean;
        }[];
    }, {
        name?: string;
        id?: number;
        permalink?: string;
        latitude?: number;
        longitude?: number;
        gmt_offset?: number;
        pois?: {
            name?: string;
            id?: number;
            latitude?: number;
            longitude?: number;
            is_pickup_location?: boolean;
            is_area?: boolean;
        }[];
    }>, "many">;
    marketplaces: z.ZodArray<z.ZodObject<{
        /** Negative until a country linked to it has been saved. */
        id: z.ZodDefault<z.ZodNumber>;
        name: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        name?: string;
        id?: number;
    }, {
        name?: string;
        id?: number;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    id?: number;
    currency?: {
        code?: string;
        id?: number;
    };
    phone_prefix?: string;
    ref?: string;
    gmt_offset?: number;
    english_name?: string;
    abbreviation?: string;
    level_two_naming?: {
        code?: string;
        description?: string;
    };
    cities?: {
        name?: string;
        id?: number;
        permalink?: string;
        latitude?: number;
        longitude?: number;
        gmt_offset?: number;
        pois?: {
            name?: string;
            id?: number;
            latitude?: number;
            longitude?: number;
            is_pickup_location?: boolean;
            is_area?: boolean;
        }[];
    }[];
    marketplaces?: {
        name?: string;
        id?: number;
    }[];
}, {
    id?: number;
    currency?: {
        code?: string;
        id?: number;
    };
    phone_prefix?: string;
    ref?: string;
    gmt_offset?: number;
    english_name?: string;
    abbreviation?: string;
    level_two_naming?: {
        code?: string;
        description?: string;
    };
    cities?: {
        name?: string;
        id?: number;
        permalink?: string;
        latitude?: number;
        longitude?: number;
        gmt_offset?: number;
        pois?: {
            name?: string;
            id?: number;
            latitude?: number;
            longitude?: number;
            is_pickup_location?: boolean;
            is_area?: boolean;
        }[];
    }[];
    marketplaces?: {
        name?: string;
        id?: number;
    }[];
}>;
export type Country = z.infer<typeof CountrySchema>;
