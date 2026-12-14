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
        return (index.h(index.Host, { key: '56f2dc6f6fab5331b03e5073b5db381e710e7958', class: "progress-main" }, index.h("span", { key: 'cd01286f0d32b666704dce9339f80076f8f923ca', class: "progress-totle" }, this.percentage), index.h("div", { key: 'ef449c3e066a2ef2da9f4fa20444c38751a68596', class: "progress-line" }, index.h("div", { key: 'a932eae27c62eb19e7e013987d66fd8a7ba4c09c', class: `progress ${this.color === 'primary' ? 'bg-primary' : 'secondary-progress'} mb-0`, style: { width: this.percentage } }))));
    }
};
IrProgressIndicator.style = irProgressIndicatorCss();

exports.ir_progress_indicator = IrProgressIndicator;
