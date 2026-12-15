import type { RateParityAlertItem } from "../../../services/system/types";
/** Ranks the given properties by how far their direct rate is above the lowest OTA. */
export declare class IrRateParityAlertChart {
    el: HTMLElement;
    /** Properties to rank. */
    items: RateParityAlertItem[];
    private canvas?;
    private chart?;
    componentDidRender(): void;
    disconnectedCallback(): void;
    private getCssVar;
    private get eligibleItems();
    private get ranking();
    private formatDifference;
    /** Keeps long names from squeezing the bars, more so on phones. The invisible marks keep "35 Rooms" in order under RTL. */
    private shortenName;
    /** Writes each difference at the end of its bar, so the chart needs no value axis. */
    private buildValueLabelsPlugin;
    /** Redrawn from scratch on every render, so it also follows a language or direction change. */
    private drawChart;
    render(): any;
}
