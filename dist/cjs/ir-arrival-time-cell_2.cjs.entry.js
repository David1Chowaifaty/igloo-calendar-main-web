'use strict';

var index = require('./index-IDeZZwEK.js');
var functions = require('./functions-CszxqBYn.js');
var irDate = require('./ir-date-XPmSP1S5.js');
require('./moment-CdViwxPQ.js');
require('./utils-Dizt-AFr.js');
require('./index-CLqkDPTC.js');
require('./calendar-data-ShS6b-Ns.js');
require('./locale-scope-Cch-vf1R.js');
require('./booking.dto-CoE7ybFw.js');
require('./type-CGs9vIqN.js');
require('./calendar-dates-BxDGM1ix.js');
require('./t-Bzpk4HGQ.js');
require('./language-observer-DKp37LIu.js');
require('./_commonjsHelpers-BJu3ubxk.js');

const irArrivalTimeCellCss = () => `:host{box-sizing:border-box !important}:host *,:host *::before,:host *::after{box-sizing:inherit !important;padding:0;margin:0}[hidden]{display:none !important}:host{display:block;font-size:0.93rem}:host[display='inline']{display:inline-flex;align-items:center;justify-content:space-between;gap:1rem}.arrival-time-cell__container{display:flex;align-items:center;gap:0.25rem}.arrival-time-cell__label{font-weight:700}`;

const IrArrivalTimeCell = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    display = 'block';
    arrival;
    arrivalTimeLabel;
    render() {
        return (index.h(index.Host, { key: '795a0f4febb791de73ddf8ed6d6142ec2a4fb390' }, index.h("div", { key: '67d9fe59ce4c2ec6661e0557643a268d234137ea', class: "arrival-time-cell__container" }, this.arrivalTimeLabel && index.h("span", { key: '22f39c230b436c21cc71941c880d9ae841c1b88c', class: "arrival-time-cell__label" }, this.arrivalTimeLabel, ": "), index.h("p", { key: '45866ca5c06ad7bb5cc9ed9ef25855eb28f72556' }, this.arrival?.description))));
    }
};
IrArrivalTimeCell.style = irArrivalTimeCellCss();

const irBookedOnCellCss = () => `.sc-ir-booked-on-cell-h{box-sizing:border-box !important}.sc-ir-booked-on-cell-h *.sc-ir-booked-on-cell,.sc-ir-booked-on-cell-h *.sc-ir-booked-on-cell::before,.sc-ir-booked-on-cell-h *.sc-ir-booked-on-cell::after{box-sizing:inherit !important;padding:0;margin:0}[hidden].sc-ir-booked-on-cell{display:none !important}.sc-ir-booked-on-cell-h{display:flex;flex-direction:column;text-align:center;width:fit-content;font-size:0.93rem}[display='inline'].sc-ir-booked-on-cell-h{display:flex;gap:0.5rem;flex-direction:row;align-items:center;text-align:center}.cell-label.sc-ir-booked-on-cell{font-weight:700}@media (min-width: 1024px){.booked-on-cell__time.sc-ir-booked-on-cell{font-size:0.875rem}}`;

const IrBookedOnCell = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    display = 'block';
    bookedOn;
    label;
    showTime = true;
    render() {
        const { date, hour, minute } = this.bookedOn;
        return (index.h(index.Host, { key: '4fcc02160144e7d93bd4dc9805ab1170776a4aee' }, this.label && index.h("p", { key: 'bbbfc17246be069824dd367adb60093c193f83f1', class: "cell-label" }, this.label, ":"), index.h("p", { key: '1bff828548b4312ec16142d8028596bae3dcf7bb', class: "booked-on-cell__date" }, irDate.formatDate(date, 'DD MMM YYYY')), this.showTime && index.h("p", { key: '3dbe6b87470dcece69dca52c004af8897932091c', class: "booked-on-cell__time" }, functions._formatTime(hour.toString(), minute.toString()))));
    }
};
IrBookedOnCell.style = irBookedOnCellCss();

exports.ir_arrival_time_cell = IrArrivalTimeCell;
exports.ir_booked_on_cell = IrBookedOnCell;
