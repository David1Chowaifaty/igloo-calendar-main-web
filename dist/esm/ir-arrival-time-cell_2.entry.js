import { r as registerInstance, h, H as Host } from './index-DKZeCK8T.js';
import { _ as _formatTime } from './functions-wIYeaGIq.js';
import { f as formatDate } from './ir-date-BqdFh9QL.js';
import './moment-Mki5YqAR.js';
import './utils-DcaWk9Kx.js';
import './index-DeW5X45W.js';
import './calendar-data-D4DbXAhg.js';
import './locale-scope-Jre4lb6k.js';
import './booking.dto-Ck0tMxK6.js';
import './type-B558UoTO.js';
import './calendar-dates-D3hVfsrC.js';
import './t-kZ3CEDjP.js';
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
        return (h(Host, { key: '795a0f4febb791de73ddf8ed6d6142ec2a4fb390' }, h("div", { key: '67d9fe59ce4c2ec6661e0557643a268d234137ea', class: "arrival-time-cell__container" }, this.arrivalTimeLabel && h("span", { key: '22f39c230b436c21cc71941c880d9ae841c1b88c', class: "arrival-time-cell__label" }, this.arrivalTimeLabel, ": "), h("p", { key: '45866ca5c06ad7bb5cc9ed9ef25855eb28f72556' }, this.arrival?.description))));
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
        return (h(Host, { key: '4fcc02160144e7d93bd4dc9805ab1170776a4aee' }, this.label && h("p", { key: 'bbbfc17246be069824dd367adb60093c193f83f1', class: "cell-label" }, this.label, ":"), h("p", { key: '1bff828548b4312ec16142d8028596bae3dcf7bb', class: "booked-on-cell__date" }, formatDate(date, 'DD MMM YYYY')), this.showTime && h("p", { key: '3dbe6b87470dcece69dca52c004af8897932091c', class: "booked-on-cell__time" }, _formatTime(hour.toString(), minute.toString()))));
    }
};
IrBookedOnCell.style = irBookedOnCellCss();

export { IrArrivalTimeCell as ir_arrival_time_cell, IrBookedOnCell as ir_booked_on_cell };
