'use strict';

var index = require('./index-DHtMR1k2.js');
var t = require('./t-DoQbzPaU.js');
var irDate = require('./ir-date-DcgU6GRB.js');
require('./moment-CdViwxPQ.js');
var number = require('./number-CWfTdHj1.js');
require('./locales.store-CDGGdQYn.js');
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
        return (index.h(index.Host, { key: '21752358489dd549eef4bbe80e2fbaffd6a428bb' }, index.h("ir-booking-status-tag", { key: '57b03041956b342d742736390475b84a06c9d5ad', status: this.status, isRequestToCancel: this.isRequestToCancel }), this.showModifiedBadge && (index.h(index.Fragment, { key: '2c4fc534dabba430a11d0873965f2536aa37bad4' }, hasManipulation && (index.h("wa-tooltip", { key: '3e8f5de9c17150b8711cf98f873cac52be133d9a', for: badgeId }, t.t('Lcz_ModifiedByTooltip', {
            fallback: 'Modified by %1 at %2 %3:%4',
            params: [
                this.lastManipulation.user,
                irDate.formatDate(this.lastManipulation.date, 'MMM DD, YYYY'),
                number.formatNumber(Number(this.lastManipulation.hour), { minimumIntegerDigits: 2, useGrouping: false }),
                number.formatNumber(Number(this.lastManipulation.minute), { minimumIntegerDigits: 2, useGrouping: false }),
            ],
        }))), index.h("p", { key: 'c277ab4369ed0c5c8e0d6bde2620dc640b397262', class: "status-activity__modified", id: hasManipulation ? badgeId : undefined }, t.t('Lcz_Modified', { fallback: 'Modified' }))))));
    }
};
IrStatusActivityCell.style = irStatusActivityCellCss();

exports.ir_status_activity_cell = IrStatusActivityCell;
