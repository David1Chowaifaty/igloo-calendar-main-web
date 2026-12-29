import { C as ClTxTypeCode, F as FdTypes } from './enums-BPejnXUt.js';
import { t } from './t-Dmc_XSjd.js';
import './index--sUwtTdX.js';
import './moment-Mki5YqAR.js';
import './calendar-data-Dj5rodIb.js';
import './booking.dto-Ck0tMxK6.js';
import './ir-date-_fYzvoYk.js';
import './locales.store-dGO-4cZS.js';
import './index-Bo8aZu4-.js';

const lockedStatus = new Set([ClTxTypeCode.Payment, ClTxTypeCode.CreditNote, ClTxTypeCode.DebitNote]);
function mapClTxToFolioRow(tx) {
    const status = tx.IS_LOCKED
        ? {
            id: 'billed',
            label: lockedStatus.has(tx.CL_TX_TYPE_CODE) ? t('Lcz_Locked', { fallback: 'Locked' }) : t('Lcz_Billed', { fallback: 'Billed' }),
            variant: 'success',
            description: '',
        }
        : tx.IS_HOLD
            ? { id: 'held', label: t('Lcz_Held', { fallback: 'Held' }), variant: 'warning', description: '' }
            : { id: 'unbilled', label: t('Lcz_Unbilled', { fallback: 'Unbilled' }), variant: 'neutral', description: '' };
    return {
        _raw: tx,
        status,
        type: tx.CATEGORY,
        serviceDate: tx.SERVICE_DATE,
        bookingNumber: tx.BOOK_NBR ? tx.BOOK_NBR : null,
        docNumber: tx.DOC_NUMBER ?? tx.EXTERNAL_REF,
        description: tx.DESCRIPTION,
        debit: tx.DEBIT,
        credit: tx.CREDIT,
        balance: tx.RUNNING_BALANCE,
    };
}

const actionableClTypes = new Set([ClTxTypeCode.Adjustment, ClTxTypeCode.CancellationPenalty, ClTxTypeCode.Discount, ClTxTypeCode.StandardChargeDebit]);
const debitFdTypeCode = new Set([FdTypes.Invoice, FdTypes.DebitNote, FdTypes.Draft, FdTypes.CreditReceipt]);

export { actionableClTypes as a, debitFdTypeCode as d, mapClTxToFolioRow as m };
