'use strict';

var axios = require('./axios-EresIryl.js');
var enums = require('./enums-DY210yp9.js');
var moment = require('./moment-CdViwxPQ.js');
var index = require('./index-CLqkDPTC.js');
var locale_controller = require('./locale.controller-B7WCt55F.js');
var utils = require('./utils-3PF0V9Qb.js');

// ---------------------------------------------------------------------------
// Shared / Base types
// ---------------------------------------------------------------------------
const CategorySchema = index.libExports.z.string().nullable();
const RelEntitySchema = index.libExports.z.enum(['TBL_BSAD', 'TBL_BSP', 'TBL_BSE']);
const CLAgencyContextSchema = index.libExports.z.object({
    AGENCY_ID: index.libExports.z.number(),
    CURRENCY_ID: index.libExports.z.number(),
});
const FiscalDocumentSchema = index.libExports.z.object({
    AGENCY_ID: index.libExports.z.number().nullable().optional(),
    AGENCY_NAME: index.libExports.z.string().nullable().optional(),
    CREDIT: index.libExports.z.number().nullable().optional(),
    CREDIT_DISPLAY: index.libExports.z.string().nullable().optional(),
    CURRENCY_CODE: index.libExports.z.string().nullable().optional(),
    CURRENCY_ID: index.libExports.z.number().nullable().optional(),
    DEBIT: index.libExports.z.number().nullable().optional(),
    DEBIT_DISPLAY: index.libExports.z.string().nullable().optional(),
    DOC_NUMBER: index.libExports.z.string().nullable().optional(),
    EXTERNAL_REF: index.libExports.z.string().nullable().optional(),
    FD_ID: index.libExports.z.number().nullable().optional(),
    FD_STATUS_CODE: index.libExports.z.string().nullable().optional(),
    FD_STATUS_NAME: index.libExports.z.string().nullable().optional(),
    FD_TYPE_CODE: index.libExports.z.string().nullable().optional(),
    FD_TYPE_NAME: index.libExports.z.string().nullable().optional(),
    ISSUE_DATE: index.libExports.z.string().nullable().optional(),
    ISSUE_DATE_DISPLAY: index.libExports.z.string().nullable().optional(),
    ISSUE_HOUR: index.libExports.z.number().nullable().optional(),
    ISSUE_MINUTE: index.libExports.z.number().nullable().optional(),
    IS_PRINTED: index.libExports.z.boolean().nullable().optional(),
    NET_AMOUNT: index.libExports.z.number().nullable().optional(),
    NET_AMOUNT_DISPLAY: index.libExports.z.string().nullable().optional(),
    TAX_AMOUNT: index.libExports.z.number().nullable().optional(),
    TAX_AMOUNT_DISPLAY: index.libExports.z.string().nullable().optional(),
    TOTAL_AMOUNT: index.libExports.z.number().nullable().optional(),
    BALANCE_BEFORE_TX: index.libExports.z.number().nullable(),
    BALANCE_AFTER_TX: index.libExports.z.number().nullable(),
    FROM_DATE: index.libExports.z.string().nullable().optional(),
    TO_DATE: index.libExports.z.string().nullable().optional(),
    BOOK_NBR: index.libExports.z.string().nullable().optional(),
});
// ---------------------------------------------------------------------------
// Transaction record & fetch
// ---------------------------------------------------------------------------
const ClTxSchema = index.libExports.z.object({
    BH_ID: index.libExports.z.number(),
    BSA_REF: index.libExports.z.union([index.libExports.z.null(), index.libExports.z.string()]),
    CATEGORY: CategorySchema,
    // booking info
    BOOK_NBR: index.libExports.z.string(),
    AGENT_BOOKING_NBR: index.libExports.z.union([index.libExports.z.string(), index.libExports.z.null()]),
    // guest counts
    ADULTS_NBR: index.libExports.z.number(),
    CHILD_NBR: index.libExports.z.number(),
    INFANT_NBR: index.libExports.z.number(),
    // guest info
    GUEST_FIRST_NAME: index.libExports.z.string(),
    GUEST_LAST_NAME: index.libExports.z.string(),
    // room info
    ROOM_CATEGORY_ID: index.libExports.z.number(),
    ROOM_TYPE_ID: index.libExports.z.number(),
    RATE_PLAN_ID: index.libExports.z.union([index.libExports.z.number(), index.libExports.z.null()]),
    PR_ID: index.libExports.z.number(),
    // dates
    FROM_DATE: index.libExports.z.string(),
    TO_DATE: index.libExports.z.string(),
    SERVICE_DATE: index.libExports.z.string(),
    ENTRY_DATE: index.libExports.z.string(),
    CITY_TAX_AMOUNT: index.libExports.z.number(),
    CITY_TAX_PERCENT: index.libExports.z.number(),
    CL_TX_ID: index.libExports.z.number(),
    CL_TX_TYPE_CODE: index.libExports.z.union([index.libExports.z.string(), index.libExports.z.null()]),
    CREDIT: index.libExports.z.number(),
    DEBIT: index.libExports.z.number(),
    CURRENCY_ID: index.libExports.z.number(),
    DESCRIPTION: index.libExports.z.string(),
    ENTRY_USER_ID: index.libExports.z.number(),
    EXTERNAL_REF: index.libExports.z.union([index.libExports.z.string(), index.libExports.z.null()]),
    FD_ID: index.libExports.z.union([index.libExports.z.number(), index.libExports.z.null()]),
    IS_HOLD: index.libExports.z.boolean(),
    IS_LOCKED: index.libExports.z.boolean(),
    My_Bh: index.libExports.z.any().nullable(),
    My_Currency: index.libExports.z.any().nullable(),
    My_Fd: FiscalDocumentSchema.nullable(),
    My_Pr: index.libExports.z.any().nullable(),
    My_Room_category: index.libExports.z.any().nullable(),
    RUNNING_BALANCE: index.libExports.z.number().nullable(),
    My_Room_type: index.libExports.z.any().nullable(),
    My_Travel_agency: index.libExports.z.null(),
    DOC_NUMBER: index.libExports.z.string().nullable().optional().default(null),
    NET_AMOUNT: index.libExports.z.number(),
    OWNER_ID: index.libExports.z.number(),
    PAY_METHOD_CODE: index.libExports.z.union([index.libExports.z.string(), index.libExports.z.null()]),
    REL_ENTITY: RelEntitySchema,
    REL_ENTITY_KEY: index.libExports.z.number(),
    TAX_AMOUNT: index.libExports.z.number(),
    TOTAL_AMOUNT: index.libExports.z.number(),
    TRAVEL_AGENCY_ID: index.libExports.z.number(),
    VAT_AMOUNT: index.libExports.z.number(),
    VAT_PERCENT: index.libExports.z.number(),
});
const FetchCLParamsSchema = index.libExports.z.object({
    AGENCY_ID: index.libExports.z.number(),
    START_DATE: index.libExports.z.string().optional().nullable().default(null),
    END_DATE: index.libExports.z.string().optional().nullable().default(null),
    START_ROW: index.libExports.z.number().default(0),
    END_ROW: index.libExports.z.number().default(20),
    SEARCH_QUERY: index.libExports.z.string().nullable().optional().default(null),
    IS_LOCKED: index.libExports.z.boolean().optional().nullable().default(null),
    IS_HOLD: index.libExports.z.boolean().optional().nullable().default(null),
    IS_CHECKED_OUT_ONLY: index.libExports.z.boolean().optional().nullable().default(null),
    is_export_to_excel: index.libExports.z.boolean().optional().nullable().default(false),
});
index.libExports.z.object({
    My_Cl_tx: index.libExports.z.array(ClTxSchema),
    TOTAL_COUNT: index.libExports.z.number(),
});
// ---------------------------------------------------------------------------
// Transaction mutations
// ---------------------------------------------------------------------------
const ToggleCLTxHoldParamsSchema = index.libExports.z.object({
    CL_TX_ID: index.libExports.z.number(),
    IS_HOLD: index.libExports.z.boolean(),
});
const IssueManualCLTxParamsSchema = index.libExports.z
    .object({
    CL_TX_ID: index.libExports.z.number().optional().default(-1),
    AGENCY_ID: index.libExports.z.number(),
    SERVICE_DATE: index.libExports.z.string(),
    // CATEGORY: z.string(),
    CL_TX_TYPE_CODE: index.libExports.z.string(),
    DESCRIPTION: index.libExports.z.string(),
    DEBIT: index.libExports.z.number(),
    CREDIT: index.libExports.z.number(),
    CURRENCY_ID: index.libExports.z.number(),
    PAY_METHOD_CODE: index.libExports.z.string().optional().default(''),
    EXTERNAL_REF: index.libExports.z.string(),
    // VAT handling for the transaction
    // 001 = VAT included in amount
    // 002 = VAT not applicable
    VAT_INCLUDED_CODE: index.libExports.z.enum(['001', '002', '']).default(''),
    // VAT percentage (used only when VAT is included)
    VAT_PCT: index.libExports.z.number().optional().nullable().default(null),
    //Booking number system id.
    BH_ID: index.libExports.z.number().optional().nullable().default(null),
    IS_DELETE: index.libExports.z.boolean().optional().default(false),
})
    .superRefine((data, ctx) => {
    if (data.CL_TX_TYPE_CODE === enums.ClTxTypeCode.Payment && !data.PAY_METHOD_CODE) {
        ctx.addIssue({
            code: index.libExports.z.ZodIssueCode.custom,
            path: ['PAY_METHOD_CODE'],
            message: 'PAY_METHOD_CODE is required for payment transactions',
        });
    }
});
const AllocateCLCreditParamsSchema = index.libExports.z.object({
    CL_TX_ID: index.libExports.z.number(),
    List_Cl_tx_allocation: index.libExports.z.array(index.libExports.z.object({
        FD_ID: index.libExports.z.number(),
        AMOUNT: index.libExports.z.number(),
        DESCRIPTION: index.libExports.z.string(),
    })),
});
const SyncBookingToCityLedgerParamsSchema = index.libExports.z.object({
    booking_nbr: index.libExports.z.number(),
    is_force_post: index.libExports.z.boolean(),
});
const TransferCLTransactionsParamsSchema = index.libExports.z.object({
    AGENCY_ID: index.libExports.z.number(),
    List_CL_TX_ID: index.libExports.z.array(index.libExports.z.number()),
});
const GetCLAgingReportParamsSchema = CLAgencyContextSchema.extend({
    AS_OF_DATE: index.libExports.z.string(),
});
const GetCLStatementParamsSchema = CLAgencyContextSchema.extend({
    START_DATE: index.libExports.z.string(),
    END_DATE: index.libExports.z.string(),
});
// ---------------------------------------------------------------------------
// Fiscal documents
// ---------------------------------------------------------------------------
const IssueFiscalDocumentParamsSchema = CLAgencyContextSchema.extend({
    START_DATE: index.libExports.z.string(),
    END_DATE: index.libExports.z.string(),
    LIST_CL_TX_ID: index.libExports.z.array(index.libExports.z.number()).optional().default([]),
    BOOKING_NBR: index.libExports.z.string().optional().nullable().default(null),
    FD_TYPE_CODE: index.libExports.z.string(),
    FD_STATUS_CODE: index.libExports.z.string().optional().default(enums.FdStatus.Issued),
    IS_COMPACT: index.libExports.z.boolean().optional().default(false),
});
const GetFiscalDocumentsParamsSchema = index.libExports.z.object({
    DOC_NUMBER: index.libExports.z.string().optional().default(''),
    START_DATE: index.libExports.z.string().optional().nullable(),
    END_DATE: index.libExports.z.string().optional().nullable(),
    BOOK_NBR: index.libExports.z.string().optional().nullable(),
    LIST_FD_TYPE_CODE: index.libExports.z.array(index.libExports.z.string()).optional().nullable().default(null),
    LIST_FD_STATUS_CODE: index.libExports.z.array(index.libExports.z.string()).optional().nullable().default(null),
    AGENCY_ID: index.libExports.z.number(),
});
const IssueInvoiceFromDraftParamsSchema = index.libExports.z.object({
    FD_ID: index.libExports.z.number(),
});
const VoidInvoiceByCreditNoteParamsSchema = index.libExports.z.object({
    FD_ID: index.libExports.z.number(),
    VOID_DATE: index.libExports.z.string().optional().default(moment.hooks().format('YYYY-MM-DD')),
    REASON: index.libExports.z.string().optional(),
});
const DeleteDraftFiscalDocumentParamsSchema = index.libExports.z.object({
    FD_ID: index.libExports.z.number(),
});
const PrintClFiscalDocumentParamsSchema = index.libExports.z.object({
    doc_number: index.libExports.z.string(),
    lang: index.libExports.z
        .string()
        .optional()
        .default(() => locale_controller.LocaleController.language),
});
const PrintClStatementParamsSchema = index.libExports.z.object({
    agency_id: index.libExports.z.string(),
    from_date: index.libExports.z.string(),
    to_date: index.libExports.z.string(),
    lang: index.libExports.z
        .string()
        .optional()
        .default(() => locale_controller.LocaleController.language),
});
const PrintClProformaParamsSchema = index.libExports.z.object({
    agency_id: index.libExports.z.string(),
    from_date: index.libExports.z.string(),
    to_date: index.libExports.z.string(),
    lang: index.libExports.z
        .string()
        .optional()
        .default(() => locale_controller.LocaleController.language),
    booking_nbr: index.libExports.z.string().optional().nullable().default(null),
    is_compact: index.libExports.z.boolean().optional().default(false),
});
const GetClProformaLinkParamsSchema = index.libExports.z.object({
    FD_ID: index.libExports.z.number(),
});
const VoidReceiptByCreditReceiptParamsSchema = index.libExports.z.object({
    FD_ID: index.libExports.z.number(),
    VOID_DATE: index.libExports.z.string().optional().default(moment.hooks().format('YYYY-MM-DD')),
    REASON: index.libExports.z.string().optional().default(''),
});

class CityLedgerService {
    async fetchCL(params) {
        const payload = FetchCLParamsSchema.parse(params);
        const { data } = await axios.axios.post('/Fetch_CL', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        if (payload.is_export_to_excel && data.My_Params_Fetch_CL.Link_excel) {
            utils.downloadFile(data.My_Params_Fetch_CL.Link_excel);
        }
        return data.My_Result;
    }
    async printClFiscalDocument(params) {
        const payload = PrintClFiscalDocumentParamsSchema.parse(params);
        const { data } = await axios.axios.post('/Print_CL_Fiscal_Document', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async getClProformaLink(params) {
        const payload = GetClProformaLinkParamsSchema.parse(params);
        const { data } = await axios.axios.post('/Get_CL_Proforma_Link', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async printClProforma(params) {
        const payload = PrintClProformaParamsSchema.parse(params);
        const { data } = await axios.axios.post('/Print_CL_Proforma', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async printClStatement(params) {
        const payload = PrintClStatementParamsSchema.parse(params);
        const { data } = await axios.axios.post('/Print_CL_Statement', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async toggleCLTxHold(params) {
        const payload = ToggleCLTxHoldParamsSchema.parse(params);
        const { data } = await axios.axios.post('/Toggle_CL_Tx_Hold', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async handleCityLedgerTransaction(params) {
        const { data } = await axios.axios.post('/Handle_City_Ledger_Transaction', params);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async syncBookingToCityLedger(params) {
        const payload = SyncBookingToCityLedgerParamsSchema.parse(params);
        const { data } = await axios.axios.post('/Sync_Booking_To_City_Ledger', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async issueManualCLTx(params) {
        const payload = IssueManualCLTxParamsSchema.parse(params);
        const { data } = await axios.axios.post('/Issue_Manual_CL_Tx', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async allocateCLCredit(params) {
        const payload = AllocateCLCreditParamsSchema.parse(params);
        const { data } = await axios.axios.post('/Allocate_CL_Credit', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async getCLAccountBalance(params) {
        const payload = CLAgencyContextSchema.parse(params);
        const { data } = await axios.axios.post('/Get_CL_Account_Balance', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async getCLUnallocatedTransactions(params) {
        const payload = CLAgencyContextSchema.parse(params);
        const { data } = await axios.axios.post('/Get_CL_Unallocated_Transactions', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async getCLAccountOverview(params) {
        const payload = CLAgencyContextSchema.parse(params);
        const { data } = await axios.axios.post('/Get_CL_Account_Overview', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async getCLAgingReport(params) {
        const payload = GetCLAgingReportParamsSchema.parse(params);
        const { data } = await axios.axios.post('/Get_CL_Aging_Report', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async getCLStatement(params) {
        const payload = GetCLStatementParamsSchema.parse(params);
        const { data } = await axios.axios.post('/Get_CL_Statement', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async transferCLTransactions(params) {
        const payload = TransferCLTransactionsParamsSchema.parse(params);
        const { data } = await axios.axios.post('/Transfer_CL_Transactions', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async issueFiscalDocument(params) {
        const payload = IssueFiscalDocumentParamsSchema.parse(params);
        const { data } = await axios.axios.post('/Issue_Fiscal_Document', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async voidInvoiceByCreditNote(params) {
        const payload = VoidInvoiceByCreditNoteParamsSchema.parse(params);
        const { data } = await axios.axios.post('/Void_Invoice_By_Credit_Note', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async voidReceiptByCreditReceipt(params) {
        const payload = VoidReceiptByCreditReceiptParamsSchema.parse(params);
        const { data } = await axios.axios.post('/Void_Receipt_By_Credit_Receipt', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async getFiscalDocuments(params) {
        const payload = GetFiscalDocumentsParamsSchema.parse(params);
        const { data } = await axios.axios.post('/Get_Fiscal_Documents', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result?.My_Rows;
    }
    async issueInvoiceFromDraft(params) {
        const payload = IssueInvoiceFromDraftParamsSchema.parse(params);
        const { data } = await axios.axios.post('/Issue_Invoice_From_Draft', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async deleteDraftFiscalDocument(params) {
        const payload = DeleteDraftFiscalDocumentParamsSchema.parse(params);
        const { data } = await axios.axios.post('/Delete_Draft_Fiscal_Document', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
}

exports.CityLedgerService = CityLedgerService;
