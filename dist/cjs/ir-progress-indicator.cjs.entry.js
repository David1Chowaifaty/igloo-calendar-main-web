'use strict';

var index = require('./index-IDeZZwEK.js');

const irProgressIndicatorCss = () => `.sc-ir-progress-indicator-h{display:block}.secondary-progress.sc-ir-progress-indicator{background:#6692b3}`;

const IrProgressIndicator = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    /**
     * The percentage value to display and fill the progress bar.
     * Example: "75%"
     */
    percentage;
    /**
     * The color variant of the progress bar.
     * Options:
     * - 'primary' (default)
     * - 'secondary'
     */
    color = 'primary';
    render() {
        return (index.h(index.Host, { key: '483ddba8702610a6712f7d8767661b0daade46d0', class: "progress-main" }, index.h("span", { key: '578f128564bbef98a2db995c8357dbb7235b853a', class: "progress-totle" }, this.percentage), index.h("div", { key: 'f33ce17a078d86857dc8317463d5e0e2ee555690', class: "progress-line" }, index.h("div", { key: 'c86e8410be95cdc045674cba2a5434549f8efb64', class: `progress ${this.color === 'primary' ? 'bg-primary' : 'secondary-progress'} mb-0`, style: { width: this.percentage } }))));
    }
};
IrProgressIndicator.style = irProgressIndicatorCss();

exports.ir_progress_indicator = IrProgressIndicator;
