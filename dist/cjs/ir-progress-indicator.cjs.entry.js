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
        return (index.h(index.Host, { key: '21487e9b4a950adc1dd80015c88e939dff826f34', class: "progress-main" }, index.h("span", { key: '1b9cb6117075f66c4ae47a12001161bf5a445657', class: "progress-totle" }, this.percentage), index.h("div", { key: 'aaa1cb03ff52fd1a109cf0b51bfb2d6957c5cf1c', class: "progress-line" }, index.h("div", { key: 'cec8fda90165f88a5df1d4f44d0dbc5f49828887', class: `progress ${this.color === 'primary' ? 'bg-primary' : 'secondary-progress'} mb-0`, style: { width: this.percentage } }))));
    }
};
IrProgressIndicator.style = irProgressIndicatorCss();

exports.ir_progress_indicator = IrProgressIndicator;
