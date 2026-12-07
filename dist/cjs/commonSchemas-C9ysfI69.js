'use strict';

var index = require('./index-CLqkDPTC.js');
var locale_controller = require('./locale.controller-B7kOTUre.js');

const DateSchema = index.libExports.z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be in YYYY-MM-DD format')
    .refine(value => {
    const [year, month, day] = value.split('-').map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));
    return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}, 'Invalid date');
const PropertyIdSchema = index.libExports.z.number().int();
const BookingNumberSchema = index.libExports.z.string();
const LanguageSchema = index.libExports.z.object({
    language: index.libExports.z
        .string()
        .optional()
        .default(() => locale_controller.LocaleController.language),
});
const TaxTypesSchema = index.libExports.z.array(index.libExports.z.enum(['VAT', 'CITY_TAX', 'SERVICE_CHARGE'])).optional();

exports.BookingNumberSchema = BookingNumberSchema;
exports.DateSchema = DateSchema;
exports.LanguageSchema = LanguageSchema;
exports.PropertyIdSchema = PropertyIdSchema;
exports.TaxTypesSchema = TaxTypesSchema;
