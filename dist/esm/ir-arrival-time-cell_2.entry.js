import { r as registerInstance, h, H as Host } from './index-CvsvRSZX.js';
import { _ as _formatTime } from './functions-vGg5dVUW.js';
import { f as formatDate } from './ir-date-BOThxy6T.js';
import './moment-Mki5YqAR.js';
import './utils-BiLUlVzO.js';
import './index-DeW5X45W.js';
import './calendar-data-C3JhmtqZ.js';
import './locales.store-DmT3qA3j.js';
import './booking.dto-Ck0tMxK6.js';
import './type-B558UoTO.js';
import './calendar-dates-D3hVfsrC.js';
import './t-ubyOkpZ0.js';
import './language-observer-CHgzsZkY.js';
import './_commonjsHelpers-BFTU3MAI.js';

const irArrivalTimeCellCss = () => `:host{box-sizing:border-box !important}:host *,:host *::before,:host *::after{box-sizing:inherit !important;padding:0;margin:0}[hidden]{display:none !important}:host{display:block;font-size:0.93rem}:host[display='inline']{display:inline-flex;align-items:center;justify-content:space-between;gap:1rem}.arrival-time-cell__container{display:flex;align-items:center;gap:0.25rem}.arrival-time-cell__label{font-weight:700}`;

const IrArrivalTimeCell = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    display = 'block';
    arrival;
    arrivalTimeLabel;
    render() {
        return (h(Host, { key: '600f72d5fa2eccfc5434bf1c69672de6f5e18160' }, h("div", { key: '6a950686fef37dbae8b58509bfcf2876e924a1b9', class: "arrival-time-cell__container" }, this.arrivalTimeLabel && h("span", { key: 'ac1916e547ae6b1b40684fc62881105c31635ce0', class: "arrival-time-cell__label" }, this.arrivalTimeLabel, ": "), h("p", { key: '32fc101013d763f3a34d18cbff96d66a99161732' }, this.arrival?.description))));
    }
};
IrArrivalTimeCell.style = irArrivalTimeCellCss();

const irBookedOnCellCss = () => `.sc-ir-booked-on-cell-h{box-sizing:border-box !important}.sc-ir-booked-on-cell-h *.sc-ir-booked-on-cell,.sc-ir-booked-on-cell-h *.sc-ir-booked-on-cell::before,.sc-ir-booked-on-cell-h *.sc-ir-booked-on-cell::after{box-sizing:inherit !important;padding:0;margin:0}[hidden].sc-ir-booked-on-cell{display:none !important}.sc-ir-booked-on-cell-h{display:flex;flex-direction:column;text-align:center;width:fit-content;font-size:0.93rem}[display='inline'].sc-ir-booked-on-cell-h{display:flex;gap:0.5rem;flex-direction:row;align-items:center;text-align:center}.cell-label.sc-ir-booked-on-cell{font-weight:700}@media (min-width: 1024px){.booked-on-cell__time.sc-ir-booked-on-cell{font-size:0.875rem}}`;

const IrBookedOnCell = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    display = 'block';
    bookedOn;
    label;
    showTime = true;
    render() {
        const { date, hour, minute } = this.bookedOn;
        return (h(Host, { key: '65c9bfa62f6c8d4fd1a1424a82f093a08ff741ef' }, this.label && h("p", { key: 'adfc29760c561ae7445b3582d6d94122e3c7cb5a', class: "cell-label" }, this.label, ":"), h("p", { key: '4968f13f0d6cb9a8824007ff838914ef77f6ec11', class: "booked-on-cell__date" }, formatDate(date, 'DD MMM YYYY')), this.showTime && h("p", { key: '1b9f21980dce172000d1539ea6c8695e87bbb6a1', class: "booked-on-cell__time" }, _formatTime(hour.toString(), minute.toString()))));
    }
};
IrBookedOnCell.style = irBookedOnCellCss();

export { IrArrivalTimeCell as ir_arrival_time_cell, IrBookedOnCell as ir_booked_on_cell };
