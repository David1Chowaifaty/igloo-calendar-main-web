'use strict';

var index = require('./index-IDeZZwEK.js');
var t = require('./t-Bzpk4HGQ.js');
var irDate = require('./ir-date-XPmSP1S5.js');
require('./moment-CdViwxPQ.js');
var number = require('./number-C9q3F6tl.js');
require('./locale-scope-Cch-vf1R.js');
require('./language-observer-DKp37LIu.js');
require('./_commonjsHelpers-BJu3ubxk.js');

const irStatusActivityCellCss = () => `.sc-ir-status-activity-cell-h{box-sizing:border-box !important}.sc-ir-status-activity-cell-h *.sc-ir-status-activity-cell,.sc-ir-status-activity-cell-h *.sc-ir-status-activity-cell::before,.sc-ir-status-activity-cell-h *.sc-ir-status-activity-cell::after{box-sizing:inherit !important;padding:0;margin:0}[hidden].sc-ir-status-activity-cell{display:none !important}.sc-ir-status-activity-cell-h{display:block;font-size:0.93rem}.status-activity__modified.sc-ir-status-activity-cell{color:var(--wa-color-danger-fill-loud) !important;font-size:0.875rem}`;

const IrStatusActivityCell = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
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
        return (index.h(index.Host, { key: 'ef28c87c1f930a95754f68be9fef00ecfc70560f' }, index.h("ir-booking-status-tag", { key: '12b6e70bcd6581fe47a3a67fe27f0c3bd76ae0c4', status: this.status, isRequestToCancel: this.isRequestToCancel }), this.showModifiedBadge && (index.h(index.Fragment, { key: '7622d9af84f3988a3b4b6677c1633e3143afe796' }, hasManipulation && (index.h("wa-tooltip", { key: '07c09614335d17f20683b79c7a0444b90c495e12', for: badgeId }, t.t('Lcz_ModifiedByTooltip', {
            fallback: 'Modified by %1 at %2 %3:%4',
            params: [
                this.lastManipulation.user,
                irDate.formatDate(this.lastManipulation.date, 'MMM DD, YYYY'),
                number.formatNumber(Number(this.lastManipulation.hour), { minimumIntegerDigits: 2, useGrouping: false }),
                number.formatNumber(Number(this.lastManipulation.minute), { minimumIntegerDigits: 2, useGrouping: false }),
            ],
        }))), index.h("p", { key: '339f8ccaa516bb427f43fad154bcbbc9e191278d', class: "status-activity__modified", id: hasManipulation ? badgeId : undefined }, t.t('Lcz_Modified', { fallback: 'Modified' }))))));
    }
};
IrStatusActivityCell.style = irStatusActivityCellCss();

exports.ir_status_activity_cell = IrStatusActivityCell;
