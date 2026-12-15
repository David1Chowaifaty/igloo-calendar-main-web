import { r as registerInstance, h, F as Fragment, H as Host } from './index-DKZeCK8T.js';
import { t } from './t-kZ3CEDjP.js';
import { f as formatDate } from './ir-date-BqdFh9QL.js';
import './moment-Mki5YqAR.js';
import { c as formatNumber } from './number-CexvpHUP.js';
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
        return (h(Host, { key: '83d1e9ca813fc8338fdf43a212ffd814c5fb2026' }, h("ir-booking-status-tag", { key: 'a7880d52e8e45b5e38165cf80559cbdf218df8ed', status: this.status, isRequestToCancel: this.isRequestToCancel }), this.showModifiedBadge && (h(Fragment, { key: 'a3eede9dc117bbec07d8e8ab068b74cda1cdf434' }, hasManipulation && (h("wa-tooltip", { key: '311829877a199c2fb967c1fcf6a6b80857d72daf', for: badgeId }, t('Lcz_ModifiedByTooltip', {
            fallback: 'Modified by %1 at %2 %3:%4',
            params: [
                this.lastManipulation.user,
                formatDate(this.lastManipulation.date, 'MMM DD, YYYY'),
                formatNumber(Number(this.lastManipulation.hour), { minimumIntegerDigits: 2, useGrouping: false }),
                formatNumber(Number(this.lastManipulation.minute), { minimumIntegerDigits: 2, useGrouping: false }),
            ],
        }))), h("p", { key: 'd589b7745cf1dbbfaaee019628c6d2ca6418d9d6', class: "status-activity__modified", id: hasManipulation ? badgeId : undefined }, t('Lcz_Modified', { fallback: 'Modified' }))))));
    }
};
IrStatusActivityCell.style = irStatusActivityCellCss();

export { IrStatusActivityCell as ir_status_activity_cell };
