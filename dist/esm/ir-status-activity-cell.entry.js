import { r as registerInstance, h, F as Fragment, H as Host } from './index-DKZeCK8T.js';
import { t } from './t-kZ3CEDjP.js';
import { f as formatDate } from './ir-date-XXNYhmSL.js';
import './moment-Mki5YqAR.js';
import { c as formatNumber } from './number-B8waOzTO.js';
import './locale-scope-Jre4lb6k.js';
import './language-observer-CHgzsZkY.js';
import './_commonjsHelpers-BFTU3MAI.js';

const irStatusActivityCellCss = () => `.sc-ir-status-activity-cell-h{box-sizing:border-box !important}.sc-ir-status-activity-cell-h *.sc-ir-status-activity-cell,.sc-ir-status-activity-cell-h *.sc-ir-status-activity-cell::before,.sc-ir-status-activity-cell-h *.sc-ir-status-activity-cell::after{box-sizing:inherit !important;padding:0;margin:0}[hidden].sc-ir-status-activity-cell{display:none !important}.sc-ir-status-activity-cell-h{display:block;font-size:0.93rem}.status-activity__modified.sc-ir-status-activity-cell{color:var(--wa-color-danger-fill-loud) !important;font-size:0.875rem}`;

const IrStatusActivityCell = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    isRequestToCancel;
    status;
    /** Pass `modified` from `isBookingModified()` — the single source of truth for this badge. */
    showModifiedBadge;
    /** Pass `lastManipulation` from `isBookingModified()`; only used for the badge's tooltip. */
    lastManipulation;
    bookingNumber;
    render() {
        const hasManipulation = !!this.lastManipulation;
        const badgeId = `manipulation_badge_${this.bookingNumber}`;
        return (h(Host, { key: 'd97580d0bd5a84413cd09eae5feb217a6ecb6f2f' }, h("ir-booking-status-tag", { key: '6071735cba53f7a61a3c6c45ef26bf3bacdb81a3', status: this.status, isRequestToCancel: this.isRequestToCancel }), this.showModifiedBadge && (h(Fragment, { key: '9b97991e633a7a4c2bfa0f7efa7697de4e2926f9' }, hasManipulation && (h("wa-tooltip", { key: 'c4dcb93b9772f9832b2165c5b6399b7268ba308d', for: badgeId }, t('Lcz_ModifiedByTooltip', {
            fallback: 'Modified by %1 at %2 %3:%4',
            params: [
                this.lastManipulation.user,
                formatDate(this.lastManipulation.date, 'MMM DD, YYYY'),
                formatNumber(Number(this.lastManipulation.hour), { minimumIntegerDigits: 2, useGrouping: false }),
                formatNumber(Number(this.lastManipulation.minute), { minimumIntegerDigits: 2, useGrouping: false }),
            ],
        }))), h("p", { key: '3392c0ee381b8fa3d1fbef96be1d13764627cb32', class: "status-activity__modified", id: hasManipulation ? badgeId : undefined }, t('Lcz_Modified', { fallback: 'Modified' }))))));
    }
};
IrStatusActivityCell.style = irStatusActivityCellCss();

export { IrStatusActivityCell as ir_status_activity_cell };
