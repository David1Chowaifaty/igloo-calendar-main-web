'use strict';

var index = require('./index-DHtMR1k2.js');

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
        return (index.h(index.Host, { key: '6206413b086a94a5a70858fd4f5ba58487fc4e14', class: "progress-main" }, index.h("span", { key: '9d0e874010cf2d1f6fca8d8dbed115ab23adf90b', class: "progress-totle" }, this.percentage), index.h("div", { key: '18ed3b3b86433c27ae44d014c0c1ff49dacd6700', class: "progress-line" }, index.h("div", { key: '05fa12dd5c22916b0d1f1f860a478b8d55f89907', class: `progress ${this.color === 'primary' ? 'bg-primary' : 'secondary-progress'} mb-0`, style: { width: this.percentage } }))));
    }
};
IrProgressIndicator.style = irProgressIndicatorCss();

exports.ir_progress_indicator = IrProgressIndicator;
