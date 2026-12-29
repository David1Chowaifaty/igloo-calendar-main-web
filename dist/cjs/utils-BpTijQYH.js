'use strict';

require('./IBooking-BT0vyd3Z.js');
var index = require('./index-CLqkDPTC.js');
var commonSchemas = require('./commonSchemas-DZjzbV_j.js');
var locales_store = require('./locales.store-CDGGdQYn.js');

// ---------------------------------------------------------------------------
// Get_Distinct_Setup_Tables
// ---------------------------------------------------------------------------
// The API has been observed to return either plain table-name strings or row
// objects carrying a TBL_NAME field — normalized to string[] in the service.
const DistinctSetupTableSchema = index.libExports.z.union([index.libExports.z.string(), index.libExports.z.object({ TBL_NAME: index.libExports.z.string() }).passthrough()]);
const DistinctSetupTablesResponseSchema = index.libExports.z.array(DistinctSetupTableSchema);
// ---------------------------------------------------------------------------
// Get_SetupEntry_By_Code
// ---------------------------------------------------------------------------
const GetSetupEntryByCodeParamsSchema = index.libExports.z.object({
    TBL_NAME: index.libExports.z.string().min(1),
    CODE_NAME: index.libExports.z.string().min(1),
});
// ---------------------------------------------------------------------------
// Edit_Setup
// ---------------------------------------------------------------------------
const EditSetupParamsSchema = index.libExports.z.object({
    // OWNER_ID: z.number(),
    TBL_NAME: index.libExports.z.string().min(1),
    CODE_NAME: index.libExports.z.string().min(1),
    // Administrative flags — default to a normal, fully-editable custom entry so
    // callers only need to override them when round-tripping an existing row's flags.
    ISSYSTEM: index.libExports.z.boolean().default(false),
    ISDELETEABLE: index.libExports.z.boolean().default(true),
    ISUPDATEABLE: index.libExports.z.boolean().default(true),
    ISVISIBLE: index.libExports.z.boolean().default(true),
    ISDELETED: index.libExports.z.boolean().default(false),
    DISPLAY_ORDER: index.libExports.z.number().optional().default(0),
    CODE_VALUE_EN: index.libExports.z.string().default(''),
    CODE_VALUE_FR: index.libExports.z.string().default(''),
    CODE_VALUE_AR: index.libExports.z.string().default(''),
    CODE_VALUE_RU: index.libExports.z.string().default(''),
    CODE_VALUE_EL: index.libExports.z.string().default(''),
    CODE_VALUE_HE: index.libExports.z.string().default(''),
    CODE_VALUE_PL: index.libExports.z.string().default(''),
    CODE_VALUE_DE: index.libExports.z.string().default(''),
    CODE_VALUE_UA: index.libExports.z.string().default(''),
    ENTRY_DATE: index.libExports.z.string(),
    // ENTRY_USER_ID: z.number().optional(),
    NOTES: index.libExports.z.string().default(''),
    INVARIANT_VALUE: index.libExports.z.string().nullable().default(null),
});
const EditSetupManyParamsSchema = index.libExports.z.array(EditSetupParamsSchema);
const ZExposedLanguageSchema = index.libExports.z.object({
    code: index.libExports.z.string(),
    culture: index.libExports.z.string(),
    description: index.libExports.z.string(),
    direction: index.libExports.z.string(),
    entries: index.libExports.z.null(),
    flag: index.libExports.z.string(),
    id: index.libExports.z.number(),
});
const ZExposedLanguagesSchema = index.libExports.z.array(ZExposedLanguageSchema);
/* -------------------------------------------------------------------------- */
/*                              Move Setup Entry                              */
/* -------------------------------------------------------------------------- */
const MoveSetupEntryParamsSchema = index.libExports.z.object({
    old_tbl_name: index.libExports.z.string(),
    code_name: index.libExports.z.string(),
    new_tbl_name: index.libExports.z.string(),
});
/* -------------------------------------------------------------------------- */
/*                              Move Setup Entry                              */
/* -------------------------------------------------------------------------- */
const MissingSetupEntriesParamsSchema = commonSchemas.LanguageSchema;
/* -------------------------------------------------------------------------- */
/*                       Search Setup By Description                          */
/* -------------------------------------------------------------------------- */
const ZSearchSetupByDescriptionParamsSchema = index.libExports.z.object({
    query: index.libExports.z.string(),
});
const ZEntrySchema = index.libExports.z.object({
    CODE_NAME: index.libExports.z.string(),
    TBL_NAME: index.libExports.z.string(),
});
index.libExports.z.object({
    DESCRIPTION: index.libExports.z.string(),
    ENTRIES: index.libExports.z.array(ZEntrySchema),
    OCCURRENCES: index.libExports.z.number(),
});
const ExportSetupEntriesToCSVParamsSchema = index.libExports.z.object({
    language: index.libExports.z.string(),
});
const ImportSetupEntriesFromCSVParamsSchema = index.libExports.z.object({
    language: index.libExports.z.string(),
    csv_base64: index.libExports.z.string(),
});

/** Maps a supported language code to its `CODE_VALUE_*` column on {@link SetupEntries}. */
const LANGUAGE_KEY_MAP = {
    en: 'CODE_VALUE_EN',
    ar: 'CODE_VALUE_AR',
    de: 'CODE_VALUE_DE',
    el: 'CODE_VALUE_EL',
    fr: 'CODE_VALUE_FR',
    he: 'CODE_VALUE_HE',
    pl: 'CODE_VALUE_PL',
    ru: 'CODE_VALUE_RU',
    ua: 'CODE_VALUE_UA',
};
/**
 * Normalises any raw language string — a `@Prop() language`, `<html lang>`, the
 * `locales.language` store value — to a supported {@link EntryLanguage}. Case is
 * ignored; anything unrecognised falls back to `'en'`.
 */
function toEntryLanguage(language) {
    const normalized = (language ?? '').toLowerCase();
    return normalized in LANGUAGE_KEY_MAP ? normalized : 'en';
}
/**
 * Returns the localised display string for a setup entry.
 *
 * Resolution order:
 * 1. `CODE_VALUE_<language>` — if present and non-empty.
 * 2. `CODE_VALUE_EN` — English fallback.
 * 3. `CODE_NAME` — last-resort fallback when both are absent.
 *
 * @param entry - The `SetupEntries` object to translate.
 * @param language - Language code, any case (e.g. `"fr"`, `"AR"`). Defaults to `"en"`.
 *
 * @example
 * const label = getEntryValue({ entry: someEntry, language: 'fr' });
 * // → "Petit-déjeuner" (falls back to "Breakfast" if French is null)
 */
function getEntryValue({ entry, language = 'en' }) {
    const key = LANGUAGE_KEY_MAP[toEntryLanguage(language)];
    const localised = entry[key];
    if (localised)
        return localised;
    const english = entry['CODE_VALUE_EN'];
    if (english)
        return english;
    return entry.CODE_NAME;
}
/**
 * The localised label for a setup entry in the **currently selected UI language**.
 *
 * When `language` is omitted it reads `locales.language` (the `@stencil/store`
 * value kept in sync with `<html lang>` by `ir-locale-switcher`). Because it
 * reads a store-proxied value, calling this in a component `render()` makes the
 * component re-render automatically when the user switches language.
 */
function getSetupEntryLabel(entry, language) {
    return getEntryValue({ entry, language: language ?? locales_store.locales.language });
}
/**
 * Groups a flat setup-entry list by table. The key is the lower-cased `TBL_NAME`
 * with its leading underscore stripped (`_PAY_TYPE` -> `pay_type`). Null-safe:
 * entries without a `TBL_NAME` are skipped, and names without a leading `_` are
 * tolerated.
 */
function groupEntryTablesResult(entries) {
    const result = {};
    for (const entry of entries) {
        if (!entry.TBL_NAME) {
            continue;
        }
        const key = entry.TBL_NAME.startsWith('_') ? entry.TBL_NAME.substring(1).toLowerCase() : entry.TBL_NAME.toLowerCase();
        if (!result[key]) {
            result[key] = [];
        }
        result[key] = [...result[key], entry];
    }
    return result;
}
/**
 * Maps the arrival-time / rate-pricing-mode / bed-preference groups of a
 * {@link groupEntryTablesResult} output to the {@link ISetupEntries} shape the
 * booking editors consume.
 */
function toSetupEntries(grouped) {
    return {
        arrivalTime: grouped.arrival_time,
        ratePricingMode: grouped.rate_pricing_mode,
        bedPreferenceType: grouped.bed_preference_type,
    };
}

exports.DistinctSetupTablesResponseSchema = DistinctSetupTablesResponseSchema;
exports.EditSetupManyParamsSchema = EditSetupManyParamsSchema;
exports.EditSetupParamsSchema = EditSetupParamsSchema;
exports.ExportSetupEntriesToCSVParamsSchema = ExportSetupEntriesToCSVParamsSchema;
exports.GetSetupEntryByCodeParamsSchema = GetSetupEntryByCodeParamsSchema;
exports.ImportSetupEntriesFromCSVParamsSchema = ImportSetupEntriesFromCSVParamsSchema;
exports.MissingSetupEntriesParamsSchema = MissingSetupEntriesParamsSchema;
exports.MoveSetupEntryParamsSchema = MoveSetupEntryParamsSchema;
exports.ZExposedLanguagesSchema = ZExposedLanguagesSchema;
exports.ZSearchSetupByDescriptionParamsSchema = ZSearchSetupByDescriptionParamsSchema;
exports.getEntryValue = getEntryValue;
exports.getSetupEntryLabel = getSetupEntryLabel;
exports.groupEntryTablesResult = groupEntryTablesResult;
exports.toSetupEntries = toSetupEntries;
