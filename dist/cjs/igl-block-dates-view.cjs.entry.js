'use strict';

var index = require('./index-DHtMR1k2.js');
var index$1 = require('./index-EICL8z2Q.js');
var t = require('./t-DoQbzPaU.js');
var irDate = require('./ir-date-DcgU6GRB.js');
require('./moment-CdViwxPQ.js');
var utils = require('./utils-BpTijQYH.js');
require('./axios-EresIryl.js');
require('./_commonjsHelpers-BJu3ubxk.js');
require('./index-CLqkDPTC.js');
require('./IBooking-BT0vyd3Z.js');
require('./locales.store-CDGGdQYn.js');
require('./language-observer-DKp37LIu.js');
require('./commonSchemas-DZjzbV_j.js');
require('./locale.controller-B7WCt55F.js');
require('./language-injector-BAyhgjk2.js');

const iglBlockDatesViewCss = () => `.sc-igl-block-dates-view-h{display:block}.block-dates.sc-igl-block-dates-view{display:flex;flex-direction:column;gap:var(--wa-space-s, 0.5rem);text-align:start;font-size:var(--wa-font-size-s, 0.8125rem);color:var(--wa-color-text-normal, #1e293b)}.block-dates__dates.sc-igl-block-dates-view{--ir-date-view-font-size:var(--wa-font-size-m, 0.8125rem)}.block-dates__mode.sc-igl-block-dates-view::part(radios),.block-dates__mode.sc-igl-block-dates-view [part~="radios"]{gap:var(--wa-space-xs, 0.375rem)}.block-dates__fields.sc-igl-block-dates-view{display:flex;flex-direction:column;gap:var(--wa-space-xs, 0.375rem);margin-block:var(--wa-space-3xs, 0.125rem) var(--wa-space-2xs, 0.25rem);margin-inline-start:1.6rem;padding-inline-start:var(--wa-space-s, 0.5rem);border-inline-start:2px solid var(--wa-color-neutral-border-quiet, #e2e8f0)}.block-dates__select.sc-igl-block-dates-view,.block-dates__reason.sc-igl-block-dates-view{width:100%}.block-dates__release-on.sc-igl-block-dates-view{font-size:var(--wa-font-size-xs, 0.75rem);color:var(--wa-color-text-quiet, #64748b);white-space:nowrap}`;

const IglBlockDatesView = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.dataUpdateEvent = index.createEvent(this, "dataUpdateEvent", 7);
    }
    defaultData;
    fromDate;
    toDate;
    entryDate;
    entryHour;
    isEventHover = false;
    entryMinute;
    renderAgain = false;
    dataUpdateEvent;
    blockDatesData = {
        RELEASE_AFTER_HOURS: 0,
        OPTIONAL_REASON: '',
        OUT_OF_SERVICE: false,
    }; // Change of property name might require updates in booking-event-hover
    releaseList = [];
    setupService = new index$1.SetupService();
    async componentWillLoad() {
        try {
            this.releaseList = await this.setupService.getBlockedInfo();
            if (this.defaultData) {
                this.blockDatesData = { ...this.defaultData };
            }
            else {
                this.blockDatesData.RELEASE_AFTER_HOURS = parseInt(this.releaseList[0].CODE_NAME);
                this.emitData();
            }
        }
        catch (error) {
            // toastr.error(error);
        }
    }
    handleOptionalReason(event) {
        this.blockDatesData.OPTIONAL_REASON = event.target.value;
        this.emitData();
    }
    handleReleaseAfterChange(evt) {
        if (this.entryDate)
            this.entryDate = undefined;
        this.blockDatesData.RELEASE_AFTER_HOURS = parseInt(evt.target.value);
        this.renderPage();
        this.emitData();
    }
    /**
     * Switches between the two ways a block resolves: auto-release after a period, or out-of-service (manual release).
     * The `wa-select` / `wa-input` for the auto-release branch live inside the radio group, so their bubbled `change`
     * events reach this handler too — ignore anything that isn't the radio group or a radio.
     */
    handleModeChange(evt) {
        const target = evt.target;
        if (!target || (target.tagName !== 'WA-RADIO-GROUP' && target.tagName !== 'WA-RADIO')) {
            return;
        }
        const outOfService = target.value === 'oos';
        this.blockDatesData.OUT_OF_SERVICE = outOfService;
        if (outOfService) {
            this.blockDatesData.OPTIONAL_REASON = '';
            this.blockDatesData.RELEASE_AFTER_HOURS = 0;
        }
        this.renderPage();
        this.emitData();
    }
    emitData() {
        this.dataUpdateEvent.emit({
            key: 'blockDatesData',
            data: { ...this.blockDatesData },
        });
    }
    getReleaseHoursString() {
        let dt = this.entryDate ? new Date(this.entryDate) : new Date();
        if (this.entryDate && this.entryHour && this.entryMinute) {
            dt.setHours(this.entryHour, this.entryMinute, 0, 0);
        }
        else {
            dt.setHours(dt.getHours() + this.blockDatesData.RELEASE_AFTER_HOURS, dt.getMinutes(), 0, 0);
        }
        return irDate.formatDate(dt, 'MMM D, HH:mm');
    }
    renderPage() {
        this.renderAgain = !this.renderAgain;
    }
    render() {
        const { OUT_OF_SERVICE, OPTIONAL_REASON, RELEASE_AFTER_HOURS } = this.blockDatesData;
        const releaseValue = String(Number(RELEASE_AFTER_HOURS) || 0);
        const releaseHours = Number(RELEASE_AFTER_HOURS) || 0;
        return (index.h(index.Host, { key: '0c2b5a424d949d16a2943ca056e6f6242d0a829d' }, index.h("div", { key: 'c88db622f7ab0238371fa4de5c522885612c67f7', class: "block-dates" }, index.h("ir-date-view", { key: 'e139aabe64d862d254e91af8bcc84a8df725b6e6', format: 'weekday-medium', from_date: this.fromDate, to_date: this.toDate, showDateDifference: false }), index.h("wa-radio-group", { key: 'e642e704346e4dcea78bfb4c9e6f678c18d5836c', class: "block-dates__mode", size: "m", orientation: "vertical", value: OUT_OF_SERVICE ? 'oos' : 'auto', onchange: evt => this.handleModeChange(evt) }, index.h("wa-radio", { key: 'b47f3b5b6297f3ac44a379c2539e21b08e36e1e1', value: "auto" }, t.t('Lcz_Reason', { fallback: 'Reason' })), !OUT_OF_SERVICE && (index.h("div", { key: 'b4b729aeaff14404792950ac075efd90ad02cebd', class: "block-dates__fields" }, index.h("wa-input", { key: 'e0dec132717281c5afaccc4bb15cba206ef2f4f2', class: "block-dates__reason", size: "s", placeholder: t.t('Lcz_OptionalReason', { fallback: 'Optional reason' }), value: OPTIONAL_REASON, oninput: event => this.handleOptionalReason(event) }, index.h("wa-icon", { key: 'c56c8f04c3968ac02dcb21d47ba721943967ea0c', slot: "start", name: "comment", label: t.t('Lcz_OptionalReason', { fallback: 'Optional reason' }) })), index.h("wa-select", { key: '8c58c411c00689b9bc7aca7ee6a1fc0099965ec4', class: "block-dates__select", size: "s", value: releaseValue, defaultValue: releaseValue, onchange: evt => this.handleReleaseAfterChange(evt) }, index.h("wa-icon", { key: '19724078f8fee288f3ba0d9b53fada4d499704d9', slot: "start", name: "clock" }), releaseHours > 0 && (index.h("span", { key: '1253665c42b993ebddcbb53261a2ba797096a6d3', slot: "end", class: "block-dates__release-on" }, t.t('Lcz_On', { fallback: 'On' }), " ", this.getReleaseHoursString())), this.releaseList.map(releaseItem => {
            const value = Number(releaseItem.CODE_NAME) || 0;
            return (index.h("wa-option", { value: String(value) }, value === 0
                ? t.t('Lcz_NotAutomaticRelease', { fallback: 'Not automatic release' })
                : t.t('Lcz_AutomaticReleaseIn', { fallback: 'Automatic release in %1', params: [utils.getSetupEntryLabel(releaseItem)] })));
        })))), index.h("wa-radio", { key: 'eb49726a8f734c12b2d29f777033acc75b1593ef', value: "oos" }, t.t('Lcz_OutOfservice', { fallback: 'Out of service' }))))));
    }
};
IglBlockDatesView.style = iglBlockDatesViewCss();

exports.igl_block_dates_view = IglBlockDatesView;
