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
        return (index.h(index.Host, { key: 'dc37f7108ae0cff5affcce2e1cc0950a8e5a2e81', class: "progress-main" }, index.h("span", { key: 'b23dad73281bd480913a12154cf38f4e0c0d6665', class: "progress-totle" }, this.percentage), index.h("div", { key: '77b49e6797f1c16116ea2582493920a45e4a372c', class: "progress-line" }, index.h("div", { key: 'e803f5f30579e12d539f7c401147546d8e18e9b7', class: `progress ${this.color === 'primary' ? 'bg-primary' : 'secondary-progress'} mb-0`, style: { width: this.percentage } }))));
    }
};
IrProgressIndicator.style = irProgressIndicatorCss();

exports.ir_progress_indicator = IrProgressIndicator;
