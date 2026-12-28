'use strict';

var index = require('./index-DHtMR1k2.js');
var functions = require('./functions-Ee24GcSd.js');
var irDate = require('./ir-date-DcgU6GRB.js');
require('./moment-CdViwxPQ.js');
require('./utils-3PF0V9Qb.js');
require('./index-CLqkDPTC.js');
require('./calendar-data-CSznH-WR.js');
require('./locales.store-CDGGdQYn.js');
require('./booking.dto-CoE7ybFw.js');
require('./type-CGs9vIqN.js');
require('./calendar-dates-BxDGM1ix.js');
require('./t-DoQbzPaU.js');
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
        return (index.h(index.Host, { key: 'caf8471ee7b408fded1452ea296836c352ff8382' }, index.h("div", { key: 'a27973e5097653984294b43ccf4f65a9d3b70451', class: "arrival-time-cell__container" }, this.arrivalTimeLabel && index.h("span", { key: 'b5a5dcc2beebf5d4cd2ef013f71a1cb7f75f778d', class: "arrival-time-cell__label" }, this.arrivalTimeLabel, ": "), index.h("p", { key: '72dccc21433718019a2f870f3bdda6508ffac0d7' }, this.arrival?.description))));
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
        return (index.h(index.Host, { key: '656cef8ae96453a0bef83ee1e8d623d8b84e4963' }, this.label && index.h("p", { key: '34f0fd45b62c30d91ea005982d414a56ebc4fc2e', class: "cell-label" }, this.label, ":"), index.h("p", { key: 'ed3b69bef6ba5fcc3294fc524dac353053bdcfbd', class: "booked-on-cell__date" }, irDate.formatDate(date, 'DD MMM YYYY')), this.showTime && index.h("p", { key: '254c3e95a10a30e4d150dba7cfa419fb86d2ef26', class: "booked-on-cell__time" }, functions._formatTime(hour.toString(), minute.toString()))));
    }
};
IrBookedOnCell.style = irBookedOnCellCss();

exports.ir_arrival_time_cell = IrArrivalTimeCell;
exports.ir_booked_on_cell = IrBookedOnCell;
