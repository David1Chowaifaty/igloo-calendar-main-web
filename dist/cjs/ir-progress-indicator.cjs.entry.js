'use strict';

var index = require('./index-CHsnZg7P.js');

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
        return (index.h(index.Host, { key: '3590d3ff5c799e92608f430764ed4b75aee82c53', class: "progress-main" }, index.h("span", { key: 'aa180c75e5787082735582f4fce15d2fdcb8dcb6', class: "progress-totle" }, this.percentage), index.h("div", { key: 'f686d0064880edf2739f976c3daebce9957b038b', class: "progress-line" }, index.h("div", { key: 'b6d8ea640100705df412cb0010d001d9298ba1da', class: `progress ${this.color === 'primary' ? 'bg-primary' : 'secondary-progress'} mb-0`, style: { width: this.percentage } }))));
    }
};
IrProgressIndicator.style = irProgressIndicatorCss();

exports.ir_progress_indicator = IrProgressIndicator;
