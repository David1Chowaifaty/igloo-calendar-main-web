import { r as registerInstance, h, H as Host } from './index-Bo8aZu4-.js';
import { _ as _formatTime } from './functions-By3UD3e_.js';
import { f as formatDate } from './ir-date-_fYzvoYk.js';
import './moment-Mki5YqAR.js';
import './utils-Bn4T9CUN.js';
import './index-DeW5X45W.js';
import './calendar-data-Dj5rodIb.js';
import './locales.store-dGO-4cZS.js';
import './booking.dto-Ck0tMxK6.js';
import './type-B558UoTO.js';
import './calendar-dates-D3hVfsrC.js';
import './t-Dmc_XSjd.js';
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
        return (h(Host, { key: '0906033de82d0d0cf2ee6d397dade8a7d243d265' }, h("div", { key: '1ed9fddc398346a961829a66777a75e316513e06', class: "arrival-time-cell__container" }, this.arrivalTimeLabel && h("span", { key: 'b89d4901d6113516eb82bfeee4aa41ac9fa8ff07', class: "arrival-time-cell__label" }, this.arrivalTimeLabel, ": "), h("p", { key: 'eecd5176871cdbac04f5da856cca90a7c284212f' }, this.arrival?.description))));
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
        return (h(Host, { key: 'f324a1b969672364f5ce7184de3ac7df3f63447e' }, this.label && h("p", { key: '4d1c51039791a2124ba696c42f3566168d4a8ace', class: "cell-label" }, this.label, ":"), h("p", { key: '0f0837799fdbd93a2b5828e204ee74b0876ed26d', class: "booked-on-cell__date" }, formatDate(date, 'DD MMM YYYY')), this.showTime && h("p", { key: 'e1b91370eb420c0d547aa794439ad18e7eec8c0d', class: "booked-on-cell__time" }, _formatTime(hour.toString(), minute.toString()))));
    }
};
IrBookedOnCell.style = irBookedOnCellCss();

export { IrArrivalTimeCell as ir_arrival_time_cell, IrBookedOnCell as ir_booked_on_cell };
