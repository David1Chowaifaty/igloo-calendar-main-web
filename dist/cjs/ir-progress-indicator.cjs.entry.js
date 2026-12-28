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
        return (index.h(index.Host, { key: 'd5d678ad2aea6dba7374c4b775796f5c920d206e', class: "progress-main" }, index.h("span", { key: '1de394d1f739bc2772aa61e6cb649c6b5dcece25', class: "progress-totle" }, this.percentage), index.h("div", { key: 'd5e54065d8d9db324e6fa6239c8de34a933b861b', class: "progress-line" }, index.h("div", { key: '6740b28a7735af0b4df19eb284e6811176b95e3b', class: `progress ${this.color === 'primary' ? 'bg-primary' : 'secondary-progress'} mb-0`, style: { width: this.percentage } }))));
    }
};
IrProgressIndicator.style = irProgressIndicatorCss();

exports.ir_progress_indicator = IrProgressIndicator;
