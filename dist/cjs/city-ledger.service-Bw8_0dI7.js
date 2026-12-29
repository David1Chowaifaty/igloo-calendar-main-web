'use strict';

var enums = require('./enums-DY210yp9.js');
var t = require('./t-BjwWTtFs.js');
require('./index-BUWi96CX.js');
require('./moment-CdViwxPQ.js');
require('./calendar-data-Dp6t9VwM.js');
require('./booking.dto-CoE7ybFw.js');
require('./ir-date-C4wcNX1u.js');
require('./locales.store-B2fFyTsA.js');
require('./index-CHsnZg7P.js');

const lockedStatus = new Set([enums.ClTxTypeCode.Payment, enums.ClTxTypeCode.CreditNote, enums.ClTxTypeCode.DebitNote]);
function mapClTxToFolioRow(tx) {
    const status = tx.IS_LOCKED
        ? {
            id: 'billed',
            label: lockedStatus.has(tx.CL_TX_TYPE_CODE) ? t.t('Lcz_Locked', { fallback: 'Locked' }) : t.t('Lcz_Billed', { fallback: 'Billed' }),
            variant: 'success',
            description: '',
        }
        : tx.IS_HOLD
            ? { id: 'held', label: t.t('Lcz_Held', { fallback: 'Held' }), variant: 'warning', description: '' }
            : { id: 'unbilled', label: t.t('Lcz_Unbilled', { fallback: 'Unbilled' }), variant: 'neutral', description: '' };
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

const actionableClTypes = new Set([enums.ClTxTypeCode.Adjustment, enums.ClTxTypeCode.CancellationPenalty, enums.ClTxTypeCode.Discount, enums.ClTxTypeCode.StandardChargeDebit]);
const debitFdTypeCode = new Set([enums.FdTypes.Invoice, enums.FdTypes.DebitNote, enums.FdTypes.Draft, enums.FdTypes.CreditReceipt]);

exports.actionableClTypes = actionableClTypes;
exports.debitFdTypeCode = debitFdTypeCode;
exports.mapClTxToFolioRow = mapClTxToFolioRow;
