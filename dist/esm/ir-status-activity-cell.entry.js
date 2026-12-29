import { r as registerInstance, h, F as Fragment, H as Host } from './index-Bo8aZu4-.js';
import { t } from './t-Dmc_XSjd.js';
import { f as formatDate } from './ir-date-_fYzvoYk.js';
import './moment-Mki5YqAR.js';
import { c as formatNumber } from './number-Do2XE51w.js';
import './locales.store-dGO-4cZS.js';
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
        return (h(Host, { key: 'a4b2614d0ae39f5c575c8593a812ad5f05f1cbd8' }, h("ir-booking-status-tag", { key: '256fea209aa799e640f2776461581dca375744c2', status: this.status, isRequestToCancel: this.isRequestToCancel }), this.showModifiedBadge && (h(Fragment, { key: 'c9309217e0f27b3d1881d05304caec868671a910' }, hasManipulation && (h("wa-tooltip", { key: '3d0d49bf3353ae9641eadb26a073ab6392420cb7', for: badgeId }, t('Lcz_ModifiedByTooltip', {
            fallback: 'Modified by %1 at %2 %3:%4',
            params: [
                this.lastManipulation.user,
                formatDate(this.lastManipulation.date, 'MMM DD, YYYY'),
                formatNumber(Number(this.lastManipulation.hour), { minimumIntegerDigits: 2, useGrouping: false }),
                formatNumber(Number(this.lastManipulation.minute), { minimumIntegerDigits: 2, useGrouping: false }),
            ],
        }))), h("p", { key: '801566a9c6f021bca8930c7f9ed1b12ec34b6e35', class: "status-activity__modified", id: hasManipulation ? badgeId : undefined }, t('Lcz_Modified', { fallback: 'Modified' }))))));
    }
};
IrStatusActivityCell.style = irStatusActivityCellCss();

export { IrStatusActivityCell as ir_status_activity_cell };
