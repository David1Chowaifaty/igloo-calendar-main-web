import { a as axios } from './axios-B50ozOIF.js';
import { C as ClTxTypeCode, a as FdStatus } from './enums-BPejnXUt.js';
import { h as hooks } from './moment-Mki5YqAR.js';
import { l as libExports } from './index-DeW5X45W.js';
import { L as LocaleController } from './locale.controller-CsZuZJ31.js';
import { h as downloadFile } from './utils-BiLUlVzO.js';

// ---------------------------------------------------------------------------
// Shared / Base types
// ---------------------------------------------------------------------------
const CategorySchema = libExports.z.string().nullable();
const RelEntitySchema = libExports.z.enum(['TBL_BSAD', 'TBL_BSP', 'TBL_BSE']);
const CLAgencyContextSchema = libExports.z.object({
    AGENCY_ID: libExports.z.number(),
    CURRENCY_ID: libExports.z.number(),
});
const FiscalDocumentSchema = libExports.z.object({
    AGENCY_ID: libExports.z.number().nullable().optional(),
    AGENCY_NAME: libExports.z.string().nullable().optional(),
    CREDIT: libExports.z.number().nullable().optional(),
    CREDIT_DISPLAY: libExports.z.string().nullable().optional(),
    CURRENCY_CODE: libExports.z.string().nullable().optional(),
    CURRENCY_ID: libExports.z.number().nullable().optional(),
    DEBIT: libExports.z.number().nullable().optional(),
    DEBIT_DISPLAY: libExports.z.string().nullable().optional(),
    DOC_NUMBER: libExports.z.string().nullable().optional(),
    EXTERNAL_REF: libExports.z.string().nullable().optional(),
    FD_ID: libExports.z.number().nullable().optional(),
    FD_STATUS_CODE: libExports.z.string().nullable().optional(),
    FD_STATUS_NAME: libExports.z.string().nullable().optional(),
    FD_TYPE_CODE: libExports.z.string().nullable().optional(),
    FD_TYPE_NAME: libExports.z.string().nullable().optional(),
    ISSUE_DATE: libExports.z.string().nullable().optional(),
    ISSUE_DATE_DISPLAY: libExports.z.string().nullable().optional(),
    ISSUE_HOUR: libExports.z.number().nullable().optional(),
    ISSUE_MINUTE: libExports.z.number().nullable().optional(),
    IS_PRINTED: libExports.z.boolean().nullable().optional(),
    NET_AMOUNT: libExports.z.number().nullable().optional(),
    NET_AMOUNT_DISPLAY: libExports.z.string().nullable().optional(),
    TAX_AMOUNT: libExports.z.number().nullable().optional(),
    TAX_AMOUNT_DISPLAY: libExports.z.string().nullable().optional(),
    TOTAL_AMOUNT: libExports.z.number().nullable().optional(),
    BALANCE_BEFORE_TX: libExports.z.number().nullable(),
    BALANCE_AFTER_TX: libExports.z.number().nullable(),
    FROM_DATE: libExports.z.string().nullable().optional(),
    TO_DATE: libExports.z.string().nullable().optional(),
    BOOK_NBR: libExports.z.string().nullable().optional(),
});
// ---------------------------------------------------------------------------
// Transaction record & fetch
// ---------------------------------------------------------------------------
const ClTxSchema = libExports.z.object({
    BH_ID: libExports.z.number(),
    BSA_REF: libExports.z.union([libExports.z.null(), libExports.z.string()]),
    CATEGORY: CategorySchema,
    // booking info
    BOOK_NBR: libExports.z.string(),
    AGENT_BOOKING_NBR: libExports.z.union([libExports.z.string(), libExports.z.null()]),
    // guest counts
    ADULTS_NBR: libExports.z.number(),
    CHILD_NBR: libExports.z.number(),
    INFANT_NBR: libExports.z.number(),
    // guest info
    GUEST_FIRST_NAME: libExports.z.string(),
    GUEST_LAST_NAME: libExports.z.string(),
    // room info
    ROOM_CATEGORY_ID: libExports.z.number(),
    ROOM_TYPE_ID: libExports.z.number(),
    RATE_PLAN_ID: libExports.z.union([libExports.z.number(), libExports.z.null()]),
    PR_ID: libExports.z.number(),
    // dates
    FROM_DATE: libExports.z.string(),
    TO_DATE: libExports.z.string(),
    SERVICE_DATE: libExports.z.string(),
    ENTRY_DATE: libExports.z.string(),
    CITY_TAX_AMOUNT: libExports.z.number(),
    CITY_TAX_PERCENT: libExports.z.number(),
    CL_TX_ID: libExports.z.number(),
    CL_TX_TYPE_CODE: libExports.z.union([libExports.z.string(), libExports.z.null()]),
    CREDIT: libExports.z.number(),
    DEBIT: libExports.z.number(),
    CURRENCY_ID: libExports.z.number(),
    DESCRIPTION: libExports.z.string(),
    ENTRY_USER_ID: libExports.z.number(),
    EXTERNAL_REF: libExports.z.union([libExports.z.string(), libExports.z.null()]),
    FD_ID: libExports.z.union([libExports.z.number(), libExports.z.null()]),
    IS_HOLD: libExports.z.boolean(),
    IS_LOCKED: libExports.z.boolean(),
    My_Bh: libExports.z.any().nullable(),
    My_Currency: libExports.z.any().nullable(),
    My_Fd: FiscalDocumentSchema.nullable(),
    My_Pr: libExports.z.any().nullable(),
    My_Room_category: libExports.z.any().nullable(),
    RUNNING_BALANCE: libExports.z.number().nullable(),
    My_Room_type: libExports.z.any().nullable(),
    My_Travel_agency: libExports.z.null(),
    DOC_NUMBER: libExports.z.string().nullable().optional().default(null),
    NET_AMOUNT: libExports.z.number(),
    OWNER_ID: libExports.z.number(),
    PAY_METHOD_CODE: libExports.z.union([libExports.z.string(), libExports.z.null()]),
    REL_ENTITY: RelEntitySchema,
    REL_ENTITY_KEY: libExports.z.number(),
    TAX_AMOUNT: libExports.z.number(),
    TOTAL_AMOUNT: libExports.z.number(),
    TRAVEL_AGENCY_ID: libExports.z.number(),
    VAT_AMOUNT: libExports.z.number(),
    VAT_PERCENT: libExports.z.number(),
});
const FetchCLParamsSchema = libExports.z.object({
    AGENCY_ID: libExports.z.number(),
    START_DATE: libExports.z.string().optional().nullable().default(null),
    END_DATE: libExports.z.string().optional().nullable().default(null),
    START_ROW: libExports.z.number().default(0),
    END_ROW: libExports.z.number().default(20),
    SEARCH_QUERY: libExports.z.string().nullable().optional().default(null),
    IS_LOCKED: libExports.z.boolean().optional().nullable().default(null),
    IS_HOLD: libExports.z.boolean().optional().nullable().default(null),
    IS_CHECKED_OUT_ONLY: libExports.z.boolean().optional().nullable().default(null),
    is_export_to_excel: libExports.z.boolean().optional().nullable().default(false),
});
libExports.z.object({
    My_Cl_tx: libExports.z.array(ClTxSchema),
    TOTAL_COUNT: libExports.z.number(),
});
// ---------------------------------------------------------------------------
// Transaction mutations
// ---------------------------------------------------------------------------
const ToggleCLTxHoldParamsSchema = libExports.z.object({
    CL_TX_ID: libExports.z.number(),
    IS_HOLD: libExports.z.boolean(),
});
const IssueManualCLTxParamsSchema = libExports.z
    .object({
    CL_TX_ID: libExports.z.number().optional().default(-1),
    AGENCY_ID: libExports.z.number(),
    SERVICE_DATE: libExports.z.string(),
    // CATEGORY: z.string(),
    CL_TX_TYPE_CODE: libExports.z.string(),
    DESCRIPTION: libExports.z.string(),
    DEBIT: libExports.z.number(),
    CREDIT: libExports.z.number(),
    CURRENCY_ID: libExports.z.number(),
    PAY_METHOD_CODE: libExports.z.string().optional().default(''),
    EXTERNAL_REF: libExports.z.string(),
    // VAT handling for the transaction
    // 001 = VAT included in amount
    // 002 = VAT not applicable
    VAT_INCLUDED_CODE: libExports.z.enum(['001', '002', '']).default(''),
    // VAT percentage (used only when VAT is included)
    VAT_PCT: libExports.z.number().optional().nullable().default(null),
    //Booking number system id.
    BH_ID: libExports.z.number().optional().nullable().default(null),
    IS_DELETE: libExports.z.boolean().optional().default(false),
})
    .superRefine((data, ctx) => {
    if (data.CL_TX_TYPE_CODE === ClTxTypeCode.Payment && !data.PAY_METHOD_CODE) {
        ctx.addIssue({
            code: libExports.z.ZodIssueCode.custom,
            path: ['PAY_METHOD_CODE'],
            message: 'PAY_METHOD_CODE is required for payment transactions',
        });
    }
});
const AllocateCLCreditParamsSchema = libExports.z.object({
    CL_TX_ID: libExports.z.number(),
    List_Cl_tx_allocation: libExports.z.array(libExports.z.object({
        FD_ID: libExports.z.number(),
        AMOUNT: libExports.z.number(),
        DESCRIPTION: libExports.z.string(),
    })),
});
const SyncBookingToCityLedgerParamsSchema = libExports.z.object({
    booking_nbr: libExports.z.number(),
    is_force_post: libExports.z.boolean(),
});
const TransferCLTransactionsParamsSchema = libExports.z.object({
    AGENCY_ID: libExports.z.number(),
    List_CL_TX_ID: libExports.z.array(libExports.z.number()),
});
const GetCLAgingReportParamsSchema = CLAgencyContextSchema.extend({
    AS_OF_DATE: libExports.z.string(),
});
const GetCLStatementParamsSchema = CLAgencyContextSchema.extend({
    START_DATE: libExports.z.string(),
    END_DATE: libExports.z.string(),
});
// ---------------------------------------------------------------------------
// Fiscal documents
// ---------------------------------------------------------------------------
const IssueFiscalDocumentParamsSchema = CLAgencyContextSchema.extend({
    START_DATE: libExports.z.string(),
    END_DATE: libExports.z.string(),
    LIST_CL_TX_ID: libExports.z.array(libExports.z.number()).optional().default([]),
    BOOKING_NBR: libExports.z.string().optional().nullable().default(null),
    FD_TYPE_CODE: libExports.z.string(),
    FD_STATUS_CODE: libExports.z.string().optional().default(FdStatus.Issued),
    IS_COMPACT: libExports.z.boolean().optional().default(false),
});
const GetFiscalDocumentsParamsSchema = libExports.z.object({
    DOC_NUMBER: libExports.z.string().optional().default(''),
    START_DATE: libExports.z.string().optional().nullable(),
    END_DATE: libExports.z.string().optional().nullable(),
    BOOK_NBR: libExports.z.string().optional().nullable(),
    LIST_FD_TYPE_CODE: libExports.z.array(libExports.z.string()).optional().nullable().default(null),
    LIST_FD_STATUS_CODE: libExports.z.array(libExports.z.string()).optional().nullable().default(null),
    AGENCY_ID: libExports.z.number(),
});
const IssueInvoiceFromDraftParamsSchema = libExports.z.object({
    FD_ID: libExports.z.number(),
});
const VoidInvoiceByCreditNoteParamsSchema = libExports.z.object({
    FD_ID: libExports.z.number(),
    VOID_DATE: libExports.z.string().optional().default(hooks().format('YYYY-MM-DD')),
    REASON: libExports.z.string().optional(),
});
const DeleteDraftFiscalDocumentParamsSchema = libExports.z.object({
    FD_ID: libExports.z.number(),
});
const PrintClFiscalDocumentParamsSchema = libExports.z.object({
    doc_number: libExports.z.string(),
    lang: libExports.z
        .string()
        .optional()
        .default(() => LocaleController.language),
});
const PrintClStatementParamsSchema = libExports.z.object({
    agency_id: libExports.z.string(),
    from_date: libExports.z.string(),
    to_date: libExports.z.string(),
    lang: libExports.z
        .string()
        .optional()
        .default(() => LocaleController.language),
});
const PrintClProformaParamsSchema = libExports.z.object({
    agency_id: libExports.z.string(),
    from_date: libExports.z.string(),
    to_date: libExports.z.string(),
    lang: libExports.z
        .string()
        .optional()
        .default(() => LocaleController.language),
    booking_nbr: libExports.z.string().optional().nullable().default(null),
    is_compact: libExports.z.boolean().optional().default(false),
});
const GetClProformaLinkParamsSchema = libExports.z.object({
    FD_ID: libExports.z.number(),
});
const VoidReceiptByCreditReceiptParamsSchema = libExports.z.object({
    FD_ID: libExports.z.number(),
    VOID_DATE: libExports.z.string().optional().default(hooks().format('YYYY-MM-DD')),
    REASON: libExports.z.string().optional().default(''),
});

class CityLedgerService {
    async fetchCL(params) {
        const payload = FetchCLParamsSchema.parse(params);
        const { data } = await axios.post('/Fetch_CL', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        if (payload.is_export_to_excel && data.My_Params_Fetch_CL.Link_excel) {
            downloadFile(data.My_Params_Fetch_CL.Link_excel);
        }
        return data.My_Result;
    }
    async printClFiscalDocument(params) {
        const payload = PrintClFiscalDocumentParamsSchema.parse(params);
        const { data } = await axios.post('/Print_CL_Fiscal_Document', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async getClProformaLink(params) {
        const payload = GetClProformaLinkParamsSchema.parse(params);
        const { data } = await axios.post('/Get_CL_Proforma_Link', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async printClProforma(params) {
        const payload = PrintClProformaParamsSchema.parse(params);
        const { data } = await axios.post('/Print_CL_Proforma', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async printClStatement(params) {
        const payload = PrintClStatementParamsSchema.parse(params);
        const { data } = await axios.post('/Print_CL_Statement', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async toggleCLTxHold(params) {
        const payload = ToggleCLTxHoldParamsSchema.parse(params);
        const { data } = await axios.post('/Toggle_CL_Tx_Hold', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async handleCityLedgerTransaction(params) {
        const { data } = await axios.post('/Handle_City_Ledger_Transaction', params);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async syncBookingToCityLedger(params) {
        const payload = SyncBookingToCityLedgerParamsSchema.parse(params);
        const { data } = await axios.post('/Sync_Booking_To_City_Ledger', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async issueManualCLTx(params) {
        const payload = IssueManualCLTxParamsSchema.parse(params);
        const { data } = await axios.post('/Issue_Manual_CL_Tx', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async allocateCLCredit(params) {
        const payload = AllocateCLCreditParamsSchema.parse(params);
        const { data } = await axios.post('/Allocate_CL_Credit', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async getCLAccountBalance(params) {
        const payload = CLAgencyContextSchema.parse(params);
        const { data } = await axios.post('/Get_CL_Account_Balance', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async getCLUnallocatedTransactions(params) {
        const payload = CLAgencyContextSchema.parse(params);
        const { data } = await axios.post('/Get_CL_Unallocated_Transactions', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async getCLAccountOverview(params) {
        const payload = CLAgencyContextSchema.parse(params);
        const { data } = await axios.post('/Get_CL_Account_Overview', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async getCLAgingReport(params) {
        const payload = GetCLAgingReportParamsSchema.parse(params);
        const { data } = await axios.post('/Get_CL_Aging_Report', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async getCLStatement(params) {
        const payload = GetCLStatementParamsSchema.parse(params);
        const { data } = await axios.post('/Get_CL_Statement', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async transferCLTransactions(params) {
        const payload = TransferCLTransactionsParamsSchema.parse(params);
        const { data } = await axios.post('/Transfer_CL_Transactions', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async issueFiscalDocument(params) {
        const payload = IssueFiscalDocumentParamsSchema.parse(params);
        const { data } = await axios.post('/Issue_Fiscal_Document', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async voidInvoiceByCreditNote(params) {
        const payload = VoidInvoiceByCreditNoteParamsSchema.parse(params);
        const { data } = await axios.post('/Void_Invoice_By_Credit_Note', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async voidReceiptByCreditReceipt(params) {
        const payload = VoidReceiptByCreditReceiptParamsSchema.parse(params);
        const { data } = await axios.post('/Void_Receipt_By_Credit_Receipt', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async getFiscalDocuments(params) {
        const payload = GetFiscalDocumentsParamsSchema.parse(params);
        const { data } = await axios.post('/Get_Fiscal_Documents', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result?.My_Rows;
    }
    async issueInvoiceFromDraft(params) {
        const payload = IssueInvoiceFromDraftParamsSchema.parse(params);
        const { data } = await axios.post('/Issue_Invoice_From_Draft', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
    async deleteDraftFiscalDocument(params) {
        const payload = DeleteDraftFiscalDocumentParamsSchema.parse(params);
        const { data } = await axios.post('/Delete_Draft_Fiscal_Document', payload);
        if (data.ExceptionMsg !== '')
            throw new Error(data.ExceptionMsg);
        return data.My_Result;
    }
}

export { CityLedgerService as C };
