import { r as registerInstance, h, H as Host } from './index-Bo8aZu4-.js';

const irProgressIndicatorCss = () => `.sc-ir-progress-indicator-h{display:block}.secondary-progress.sc-ir-progress-indicator{background:#6692b3}`;

const IrProgressIndicator = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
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
        return (h(Host, { key: '3590d3ff5c799e92608f430764ed4b75aee82c53', class: "progress-main" }, h("span", { key: 'aa180c75e5787082735582f4fce15d2fdcb8dcb6', class: "progress-totle" }, this.percentage), h("div", { key: 'f686d0064880edf2739f976c3daebce9957b038b', class: "progress-line" }, h("div", { key: 'b6d8ea640100705df412cb0010d001d9298ba1da', class: `progress ${this.color === 'primary' ? 'bg-primary' : 'secondary-progress'} mb-0`, style: { width: this.percentage } }))));
    }
};
IrProgressIndicator.style = irProgressIndicatorCss();

export { IrProgressIndicator as ir_progress_indicator };
