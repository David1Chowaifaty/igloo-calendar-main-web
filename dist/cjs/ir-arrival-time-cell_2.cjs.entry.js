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
        return (index.h(index.Host, { key: '600f72d5fa2eccfc5434bf1c69672de6f5e18160' }, index.h("div", { key: '6a950686fef37dbae8b58509bfcf2876e924a1b9', class: "arrival-time-cell__container" }, this.arrivalTimeLabel && index.h("span", { key: 'ac1916e547ae6b1b40684fc62881105c31635ce0', class: "arrival-time-cell__label" }, this.arrivalTimeLabel, ": "), index.h("p", { key: '32fc101013d763f3a34d18cbff96d66a99161732' }, this.arrival?.description))));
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
        return (index.h(index.Host, { key: '65c9bfa62f6c8d4fd1a1424a82f093a08ff741ef' }, this.label && index.h("p", { key: 'adfc29760c561ae7445b3582d6d94122e3c7cb5a', class: "cell-label" }, this.label, ":"), index.h("p", { key: '4968f13f0d6cb9a8824007ff838914ef77f6ec11', class: "booked-on-cell__date" }, irDate.formatDate(date, 'DD MMM YYYY')), this.showTime && index.h("p", { key: '1b9f21980dce172000d1539ea6c8695e87bbb6a1', class: "booked-on-cell__time" }, functions._formatTime(hour.toString(), minute.toString()))));
    }
};
IrBookedOnCell.style = irBookedOnCellCss();

exports.ir_arrival_time_cell = IrArrivalTimeCell;
exports.ir_booked_on_cell = IrBookedOnCell;
