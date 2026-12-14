import { h as hooks } from './moment-Mki5YqAR.js';
import { l as libExports } from './index-DeW5X45W.js';
import { C as ClTxTypeCode } from './enums-BPejnXUt.js';
import { t } from './t-kZ3CEDjP.js';

/**
 * Every schema here is built once at module load, before any locale is fetched, so
 * messages must be resolved when the issue is raised, not when the schema is built.
 * zod v3 only takes a fixed string on `.min()` / `.gt()`; an `errorMap` on the base
 * type is the lazy equivalent (it then covers every issue on that field).
 */
const lazyMessage = (key, fallback) => ({ errorMap: () => ({ message: t(key, { fallback }) }) });
const TRANSACTION_TYPE_RATES = {
    [ClTxTypeCode.OpeningBalance]: 'CR|DB',
    [ClTxTypeCode.Payment]: 'CR',
    [ClTxTypeCode.StandardChargeDebit]: 'DB',
    [ClTxTypeCode.Adjustment]: 'CR|DB',
    [ClTxTypeCode.CreditNote]: 'CR',
    [ClTxTypeCode.DebitNote]: 'DB',
    [ClTxTypeCode.AdjustmentCredit]: 'CR',
    [ClTxTypeCode.Discount]: 'CR',
    [ClTxTypeCode.CancellationPenalty]: 'DB',
};
const ENTRY_TYPES = ['CR', 'DB'];
const LINK_TYPES = ['INVOICE', 'BOOKING', 'NONE'];
const ADJUSTMENT_REASONS = ['ROUNDING_DIFFERENCE', 'GOODWILL_CREDIT', 'PRICE_MATCH', 'COMMISSION_CORRECTION', 'DISCOUNT_CORRECTION'];
const CREDIT_NOTE_MODES = ['cancel-invoice', 'goodwill'];
const DATE_FORMAT = 'YYYY-MM-DD';
const dateSchema = libExports.z
    .string()
    .refine(value => hooks(value, DATE_FORMAT, true).isValid(), () => ({ message: t('Lcz_DateMustBeYmdFormat', { fallback: 'Date must be in YYYY-MM-DD format.' }) }))
    .refine(value => {
    const valueDate = hooks(value, DATE_FORMAT, true).startOf('day');
    const minimumAllowedDate = hooks().startOf('day').subtract(12, 'months');
    return !valueDate.isBefore(minimumAllowedDate);
}, () => ({ message: t('Lcz_DateNotOlderThan12Months', { fallback: 'Date cannot be older than 12 months from today.' }) }));
const commonFieldsSchema = libExports.z.object({
    date: dateSchema,
    amount: libExports.z.coerce.number(lazyMessage('Lcz_AmountMustBeGreaterThanZero', 'Amount must be greater than 0.')).gt(0),
    taxId: libExports.z.string(lazyMessage('Lcz_TaxSelectionRequired', 'Tax selection is required.')).min(1),
    reference: libExports.z.string().optional(),
    notes: libExports.z.string().max(500).optional(),
});
const openingBalanceSchema = commonFieldsSchema.extend({
    transactionType: libExports.z.literal(ClTxTypeCode.OpeningBalance),
    entryType: libExports.z.enum(ENTRY_TYPES),
    isCutover: libExports.z.boolean(),
});
const paymentTypeSchema = libExports.z.object({
    code: libExports.z.string().min(3).max(4),
    description: libExports.z.string(),
    operation: libExports.z.enum(ENTRY_TYPES),
});
const paymentMethodSchema = libExports.z.object({
    code: libExports.z.string().min(3).max(4),
    description: libExports.z.string(),
    operation: libExports.z.string().optional().nullable(),
});
const paymentSchema = commonFieldsSchema.extend({
    transactionType: libExports.z.literal(ClTxTypeCode.Payment),
    payment_type: paymentTypeSchema.nullable().optional(),
    payment_method: paymentMethodSchema.nullable().optional(),
    designation: libExports.z.string().optional(),
    invoiceId: libExports.z.string().optional(),
    onAccount: libExports.z.boolean(),
});
const manualChargeSchema = commonFieldsSchema.extend({
    transactionType: libExports.z.literal(ClTxTypeCode.StandardChargeDebit),
    serviceCategoryId: libExports.z.string().optional(),
});
const adjustmentSchema = commonFieldsSchema.extend({
    transactionType: libExports.z.literal(ClTxTypeCode.Adjustment),
    entryType: libExports.z.enum(ENTRY_TYPES),
    linkType: libExports.z.enum(LINK_TYPES),
    linkedId: libExports.z.string().optional(),
    reason: libExports.z.enum(ADJUSTMENT_REASONS).optional(),
});
const creditNoteSchema = commonFieldsSchema.extend({
    transactionType: libExports.z.literal(ClTxTypeCode.CreditNote),
    creditNoteMode: libExports.z.enum(CREDIT_NOTE_MODES),
    invoiceId: libExports.z.string().optional(),
    generatesFiscalDocument: libExports.z.literal(true),
    amount: libExports.z.coerce.number().optional(),
    taxId: libExports.z.string().optional(),
});
const debitNoteSchema = commonFieldsSchema.extend({
    transactionType: libExports.z.literal(ClTxTypeCode.DebitNote),
    invoiceId: libExports.z.string(lazyMessage('Lcz_InvoiceRequiredForDebitNote', 'Invoice is required for debit note.')).min(1),
    generatesFiscalDocument: libExports.z.literal(true),
});
const discountSchema = commonFieldsSchema.extend({
    transactionType: libExports.z.literal(ClTxTypeCode.Discount),
});
const cancellationPenaltySchema = commonFieldsSchema.extend({
    transactionType: libExports.z.literal(ClTxTypeCode.CancellationPenalty),
});
const cityLedgerTransactionSchema = libExports.z
    .discriminatedUnion('transactionType', [
    openingBalanceSchema,
    paymentSchema,
    manualChargeSchema,
    adjustmentSchema,
    creditNoteSchema,
    debitNoteSchema,
    discountSchema,
    cancellationPenaltySchema,
])
    .superRefine((data, ctx) => {
    if (data.transactionType === ClTxTypeCode.Payment && data.onAccount && data.invoiceId) {
        ctx.addIssue({
            code: libExports.z.ZodIssueCode.custom,
            path: ['invoiceId'],
            message: t('Lcz_InvoiceMustBeEmptyForOnAccountPayment', { fallback: 'Invoice must be empty when payment is marked as on account.' }),
        });
    }
    if (data.transactionType === ClTxTypeCode.Adjustment && data.linkType === 'NONE' && data.linkedId) {
        ctx.addIssue({
            code: libExports.z.ZodIssueCode.custom,
            path: ['linkedId'],
            message: t('Lcz_LinkedRecordMustBeEmptyForNoneLinkType', { fallback: 'linkedId must be empty when link type is NONE.' }),
        });
    }
    if (data.transactionType === ClTxTypeCode.CreditNote && data.creditNoteMode === 'cancel-invoice' && !data.invoiceId) {
        ctx.addIssue({
            code: libExports.z.ZodIssueCode.custom,
            path: ['invoiceId'],
            message: t('Lcz_InvoiceRequiredWhenCancellingInvoice', { fallback: 'Invoice is required when cancelling an invoice.' }),
        });
    }
});
const DATE_INPUT_FORMAT = DATE_FORMAT;
const todayDate = () => hooks().format(DATE_FORMAT);
const conditionalDefaultsByType = (transactionType) => {
    switch (transactionType) {
        case ClTxTypeCode.OpeningBalance:
            return {
                entryType: '',
                isCutover: false,
            };
        case ClTxTypeCode.Payment:
            return {
                payment_method: null,
                designation: undefined,
                invoiceId: undefined,
                onAccount: true,
            };
        case ClTxTypeCode.StandardChargeDebit:
            return {
                serviceCategoryId: undefined,
            };
        case ClTxTypeCode.Adjustment:
            return {
                entryType: '',
                linkType: 'NONE',
                linkedId: undefined,
            };
        case ClTxTypeCode.CreditNote:
            return {
                invoiceId: undefined,
                generatesFiscalDocument: true,
                creditNoteMode: 'cancel-invoice',
            };
        case ClTxTypeCode.DebitNote:
            return {
                invoiceId: undefined,
                generatesFiscalDocument: true,
            };
        default:
            return {};
    }
};
const createInitialTransactionFormDraft = (transactionType = ClTxTypeCode.Payment) => ({
    transactionType,
    date: hooks().format(DATE_FORMAT),
    amount: '',
    taxId: 'N/A',
    reference: '',
    notes: '',
    entryType: '',
    isCutover: false,
    payment_type: null,
    payment_method: null,
    designation: undefined,
    invoiceId: undefined,
    onAccount: false,
    serviceCategoryId: undefined,
    linkType: 'NONE',
    linkedId: undefined,
    reason: '',
    generatesFiscalDocument: transactionType === ClTxTypeCode.CreditNote || transactionType === ClTxTypeCode.DebitNote,
    ...conditionalDefaultsByType(transactionType),
});
const resetDraftForTransactionType = (nextType, current) => ({
    ...createInitialTransactionFormDraft(nextType),
    transactionType: nextType,
    date: current.date || todayDate(),
    amount: current.amount,
    taxId: current.taxId || 'N/A',
    reference: current.reference || '',
});
const buildTransactionPayloadInput = (draft) => {
    const basePayload = {
        transactionType: draft.transactionType,
        date: draft.date,
        amount: draft.amount,
        taxId: draft.taxId,
        reference: draft.reference || undefined,
    };
    switch (draft.transactionType) {
        case ClTxTypeCode.OpeningBalance:
            return {
                ...basePayload,
                entryType: draft.entryType,
                isCutover: draft.isCutover,
            };
        case ClTxTypeCode.Payment:
            return {
                ...basePayload,
                payment_method: draft.payment_method,
                designation: draft.designation,
                invoiceId: draft.onAccount ? undefined : draft.invoiceId,
                onAccount: draft.onAccount,
            };
        case ClTxTypeCode.StandardChargeDebit:
            return {
                ...basePayload,
                serviceCategoryId: draft.serviceCategoryId,
            };
        case ClTxTypeCode.Adjustment:
            return {
                ...basePayload,
                entryType: draft.entryType,
                linkType: draft.linkType,
                linkedId: draft.linkType === 'NONE' ? undefined : draft.linkedId,
                reason: draft.reason || undefined,
            };
        case ClTxTypeCode.CreditNote:
            return {
                ...basePayload,
                creditNoteMode: draft.creditNoteMode ?? 'cancel-invoice',
                invoiceId: draft.creditNoteMode === 'goodwill' ? undefined : draft.invoiceId,
                generatesFiscalDocument: true,
            };
        case ClTxTypeCode.DebitNote:
            return {
                ...basePayload,
                invoiceId: draft.invoiceId,
                generatesFiscalDocument: true,
            };
        default:
            return basePayload;
    }
};
const validateCityLedgerTransaction = (draft) => cityLedgerTransactionSchema.safeParse(buildTransactionPayloadInput(draft));
// ── Individual field schemas for ir-validator ────────────────────────────────
const transactionTypeFieldSchema = libExports.z.enum(Object.values(ClTxTypeCode));
const dateFieldSchema = dateSchema;
const amountFieldSchema = libExports.z.coerce.number(lazyMessage('Lcz_AmountMustBeGreaterThanZero', 'Amount must be greater than 0.')).gt(0);
const taxIdFieldSchema = libExports.z.string(lazyMessage('Lcz_TaxSelectionRequired', 'Tax selection is required.')).min(1);
const entryTypeFieldSchema = libExports.z.enum(ENTRY_TYPES);
libExports.z.string(lazyMessage('Lcz_PaymentTypeRequired', 'Payment type is required.')).min(1);
const paymentMethodCodeFieldSchema = libExports.z.string(lazyMessage('Lcz_PaymentMethodIsRequired', 'Payment method is required.')).min(1);
const invoiceIdRequiredFieldSchema = libExports.z.string(lazyMessage('Lcz_InvoiceRequired', 'Invoice is required.')).min(1);
libExports.z.string(lazyMessage('Lcz_ServiceCategoryRequired', 'Service category is required.')).min(1);
libExports.z.enum(LINK_TYPES);
libExports.z.enum(ADJUSTMENT_REASONS);
// ── Hydrate form draft from an existing ClTx row (edit mode) ─────────────────
function hydrateFormDraftFromTx(tx) {
    const transactionType = (tx.CL_TX_TYPE_CODE ?? ClTxTypeCode.StandardChargeDebit);
    const amount = tx.DEBIT > 0 ? tx.DEBIT : tx.CREDIT;
    const entryType = tx.CREDIT > 0 && tx.DEBIT === 0 ? 'CR' : tx.DEBIT > 0 && tx.CREDIT === 0 ? 'DB' : '';
    const taxId = tx.VAT_PERCENT > 0 ? String(tx.VAT_PERCENT) : 'N/A';
    const base = {
        ...createInitialTransactionFormDraft(transactionType),
        transactionType,
        date: tx.SERVICE_DATE ?? '',
        amount: amount > 0 ? String(amount) : '',
        taxId,
        reference: tx.EXTERNAL_REF ?? '',
        notes: '',
        entryType,
    };
    switch (transactionType) {
        case ClTxTypeCode.Payment:
            return {
                ...base,
                payment_method: tx.PAY_METHOD_CODE ? { code: tx.PAY_METHOD_CODE, description: tx.PAY_METHOD_CODE } : null,
                invoiceId: tx.FD_ID ? String(tx.FD_ID) : undefined,
                onAccount: !tx.FD_ID,
            };
        case ClTxTypeCode.StandardChargeDebit:
            return {
                ...base,
                serviceCategoryId: tx.CATEGORY ?? undefined,
            };
        case ClTxTypeCode.Adjustment:
            return {
                ...base,
                entryType,
                linkType: tx.FD_ID ? 'INVOICE' : tx.BH_ID ? 'BOOKING' : 'NONE',
                linkedId: tx.FD_ID ? String(tx.FD_ID) : tx.BH_ID ? String(tx.BH_ID) : undefined,
            };
        case ClTxTypeCode.CreditNote:
            return {
                ...base,
                invoiceId: tx.FD_ID ? String(tx.FD_ID) : undefined,
                creditNoteMode: tx.FD_ID ? 'cancel-invoice' : 'goodwill',
                generatesFiscalDocument: true,
            };
        case ClTxTypeCode.DebitNote:
            return {
                ...base,
                invoiceId: tx.FD_ID ? String(tx.FD_ID) : undefined,
                generatesFiscalDocument: true,
            };
        default:
            return base;
    }
}

export { DATE_INPUT_FORMAT as D, TRANSACTION_TYPE_RATES as T, amountFieldSchema as a, taxIdFieldSchema as b, createInitialTransactionFormDraft as c, dateFieldSchema as d, entryTypeFieldSchema as e, hydrateFormDraftFromTx as h, invoiceIdRequiredFieldSchema as i, paymentMethodCodeFieldSchema as p, resetDraftForTransactionType as r, transactionTypeFieldSchema as t, validateCityLedgerTransaction as v };
