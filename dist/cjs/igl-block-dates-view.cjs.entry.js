'use strict';

var index = require('./index-CHsnZg7P.js');
var index$1 = require('./index-CmrQX7Ui.js');
var t = require('./t-BjwWTtFs.js');
var irDate = require('./ir-date-C4wcNX1u.js');
require('./moment-CdViwxPQ.js');
var utils = require('./utils-A1zGkNz4.js');
require('./axios-EresIryl.js');
require('./_commonjsHelpers-BJu3ubxk.js');
require('./index-CLqkDPTC.js');
require('./IBooking-BT0vyd3Z.js');
require('./locales.store-B2fFyTsA.js');
require('./language-observer-DKp37LIu.js');
require('./commonSchemas-BgpGBqQN.js');
require('./locale.controller-Cohk9iE0.js');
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
        return (index.h(index.Host, { key: '568243de459f22b2cebb4317880b7c9509c64f44' }, index.h("div", { key: 'a6ada4ca6584ad05378044b16716440334a954c5', class: "block-dates" }, index.h("ir-date-view", { key: '7d3cc3dc4f291c4efd732fcd3cf4e5f7b4effffa', format: 'weekday-medium', from_date: this.fromDate, to_date: this.toDate, showDateDifference: false }), index.h("wa-radio-group", { key: '8183ec0d8511949e7a39f4518987c083f5354ea9', class: "block-dates__mode", size: "m", orientation: "vertical", value: OUT_OF_SERVICE ? 'oos' : 'auto', onchange: evt => this.handleModeChange(evt) }, index.h("wa-radio", { key: 'efa9bc9cd8bd2b73335e2a7d36582b1e1bc60754', value: "auto" }, t.t('Lcz_Reason', { fallback: 'Reason' })), !OUT_OF_SERVICE && (index.h("div", { key: 'd38351d0b8a7e003b2a4fb2ae84cf443d764fd2e', class: "block-dates__fields" }, index.h("wa-input", { key: '800c2fc937d55b459b760c7e7f44a75d753298ae', class: "block-dates__reason", size: "s", placeholder: t.t('Lcz_OptionalReason', { fallback: 'Optional reason' }), value: OPTIONAL_REASON, oninput: event => this.handleOptionalReason(event) }, index.h("wa-icon", { key: '8ced756671481b4cd98b7872dc8c992d8886e547', slot: "start", name: "comment", label: t.t('Lcz_OptionalReason', { fallback: 'Optional reason' }) })), index.h("wa-select", { key: '6a5762b3b1cc8c9eb3c474778c0607bebe3464ed', class: "block-dates__select", size: "s", value: releaseValue, defaultValue: releaseValue, onchange: evt => this.handleReleaseAfterChange(evt) }, index.h("wa-icon", { key: '3e267fdd0794b3a21c3339273d1b4598eea0a25a', slot: "start", name: "clock" }), releaseHours > 0 && (index.h("span", { key: '707d2f561f284bd2778ee2e94c107c5b02ae6a37', slot: "end", class: "block-dates__release-on" }, t.t('Lcz_On', { fallback: 'On' }), " ", this.getReleaseHoursString())), this.releaseList.map(releaseItem => {
            const value = Number(releaseItem.CODE_NAME) || 0;
            return (index.h("wa-option", { value: String(value) }, value === 0
                ? t.t('Lcz_NotAutomaticRelease', { fallback: 'Not automatic release' })
                : t.t('Lcz_AutomaticReleaseIn', { fallback: 'Automatic release in %1', params: [utils.getSetupEntryLabel(releaseItem)] })));
        })))), index.h("wa-radio", { key: '6a72605ef33d5afb583bcdad216bdc92e6e59ccd', value: "oos" }, t.t('Lcz_OutOfservice', { fallback: 'Out of service' }))))));
    }
};
IglBlockDatesView.style = iglBlockDatesViewCss();

exports.igl_block_dates_view = IglBlockDatesView;
