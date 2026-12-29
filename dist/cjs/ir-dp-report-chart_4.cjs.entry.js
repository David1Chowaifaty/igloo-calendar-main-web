'use strict';

var index = require('./index-CHsnZg7P.js');
var chart = require('./chart-CMmD0hzI.js');
var moment = require('./moment-CdViwxPQ.js');
var dp_report_store = require('./dp_report.store-BxaX_S3-.js');
require('./calendar-data-Dp6t9VwM.js');
require('./booking.dto-CoE7ybFw.js');
var irDate = require('./ir-date-C4wcNX1u.js');
var t = require('./t-BjwWTtFs.js');
var number = require('./number-BMeGhS9u.js');
var useTable = require('./useTable-B72azeN2.js');
require('./locales.store-B2fFyTsA.js');
require('./index-CLqkDPTC.js');
require('./type-CGs9vIqN.js');
require('./language-observer-DKp37LIu.js');
require('./_commonjsHelpers-BJu3ubxk.js');

const irDpReportChartCss = () => `:host{display:block}.dp-chart-container{position:relative;height:22rem;width:100%;padding:1rem;box-sizing:border-box;border:1px solid var(--wa-color-neutral-border-quiet, #e5e7eb);border-radius:0.75rem;background-color:var(--wa-color-surface-default, #fff)}.dp-chart-container--empty{display:flex;align-items:center;justify-content:center}.dp-chart__loading{display:flex;align-items:center;justify-content:center;height:22rem;border:1px solid var(--wa-color-neutral-border-quiet, #e5e7eb);border-radius:0.75rem}.dp-chart-tooltip{position:absolute;top:0;left:0;transform:translateY(calc(-100% - 0.625rem));opacity:0;pointer-events:none;transition:opacity 0.1s ease;z-index:10;white-space:nowrap;background-color:var(--wa-color-surface-raised, #fff);border:1px solid var(--wa-color-surface-border, #e5e7eb);border-radius:0.5rem;box-shadow:var(--wa-shadow-m, 0 4px 12px rgba(0, 0, 0, 0.15));padding:0.5rem 0.75rem;font-size:0.75rem;color:var(--wa-color-text-normal, #1a1d2e)}.dp-chart-tooltip::after{content:'';position:absolute;left:var(--dp-tooltip-arrow-left, 50%);bottom:-0.375rem;width:0.75rem;height:0.75rem;background-color:inherit;border-right:1px solid var(--wa-color-surface-border, #e5e7eb);border-bottom:1px solid var(--wa-color-surface-border, #e5e7eb);transform:translateX(-50%) rotate(45deg)}.dp-chart-tooltip--below{transform:translateY(0.625rem)}.dp-chart-tooltip--below::after{top:-0.375rem;bottom:auto;border-right:none;border-bottom:none;border-left:1px solid var(--wa-color-surface-border, #e5e7eb);border-top:1px solid var(--wa-color-surface-border, #e5e7eb)}.dp-chart-tooltip__header{display:flex;align-items:center;gap:0.4rem;margin-bottom:0.375rem}.dp-chart-tooltip__logo{width:1.125rem;height:1.125rem;object-fit:contain;border-radius:0.25rem;flex-shrink:0}.dp-chart-tooltip__row{line-height:1.4;color:var(--wa-color-text-normal, #1a1d2e)}.dp-chart-tooltip__value--gain{color:var(--wa-color-success-fill-loud, #16a34a);font-weight:600}.dp-chart-tooltip__value--loss{color:var(--wa-color-danger-fill-loud, #dc2626);font-weight:600}`;

chart.Chart.register(...chart.registerables);
const IrDpReportChart = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    get el() { return index.getElement(this); }
    chart;
    canvas;
    tooltipEl;
    disposeRows;
    disposeLoading;
    rows = [];
    componentDidLoad() {
        this.disposeRows = dp_report_store.onDpReportChange('rows', () => this.refreshChart());
        this.disposeLoading = dp_report_store.onDpReportChange('isLoading', () => this.refreshChart());
    }
    disconnectedCallback() {
        this.chart?.destroy();
        this.tooltipEl?.remove();
        this.tooltipEl = undefined;
        this.disposeRows?.();
        this.disposeLoading?.();
    }
    handleCanvasRef = (el) => {
        if (!el) {
            this.chart?.destroy();
            this.chart = undefined;
            this.canvas = undefined;
            this.tooltipEl?.remove();
            this.tooltipEl = undefined;
            return;
        }
        this.canvas = el;
        if (!this.chart) {
            this.createChart();
        }
    };
    getCssVar(name) {
        return getComputedStyle(this.el).getPropertyValue(name).trim();
    }
    getSortedRows() {
        return [...dp_report_store.dp_report.rows].sort((a, b) => (a.date > b.date ? 1 : a.date < b.date ? -1 : 0));
    }
    formatDateLabel(date) {
        const m = moment.hooks(date, 'YYYY-MM-DD', true);
        return m.isValid() ? irDate.formatDate(m, 'MMM DD') : date;
    }
    /** Negative values (price reductions) are never plotted — the chart only shows gains. */
    clampProfit(value) {
        return value > 0 ? value : 0;
    }
    /**
     * Runs after the x-axis is laid out (so tick pixel positions are final). Shows a date
     * label only on the first bar of each date, and then only if it clears the previously
     * shown label by `MIN_LABEL_GAP_PX` — a pixel-based check that can't collide no matter
     * how the rows are distributed across the date range.
     */
    thinXAxisLabels = (scale) => {
        const MIN_LABEL_GAP_PX = 64;
        let lastShownPx = -Infinity;
        scale.ticks.forEach((tick, i) => {
            const rowIndex = tick.value;
            const row = this.rows[rowIndex];
            const isFirstOfDate = !!row && (rowIndex === 0 || this.rows[rowIndex - 1]?.date !== row.date);
            if (!isFirstOfDate) {
                tick.label = '';
                return;
            }
            const px = scale.getPixelForTick(i);
            if (px - lastShownPx < MIN_LABEL_GAP_PX) {
                tick.label = '';
                return;
            }
            lastShownPx = px;
            tick.label = this.formatDateLabel(row.date);
        });
    };
    buildDataset(rows) {
        const successColor = this.getCssVar('--wa-color-success-fill-loud');
        return {
            label: t.t('Lcz_GainReduction', { fallback: 'Gain / Reduction' }),
            data: rows.map(r => this.clampProfit(r.profit)),
            backgroundColor: successColor,
            hoverBackgroundColor: successColor,
            borderRadius: 3,
            barPercentage: 0.7,
        };
    }
    // chart.js's own `minBarLength` also inflates true-zero bars (it centers a minimum
    // sliver on the baseline whenever value === base), so it can't tell "negligible" apart
    // from "zero". This clamps rendered height per-frame, skipping rows whose value is 0.
    buildMinBarLengthPlugin(minPx = 10) {
        return {
            id: 'dpMinBarLength',
            beforeDatasetDraw: (_chart, args) => {
                for (let i = 0; i < args.meta.data.length; i++) {
                    const value = this.clampProfit(this.rows[i]?.profit ?? 0);
                    if (!value) {
                        continue;
                    }
                    const bar = args.meta.data[i];
                    const height = Math.abs(bar.base - bar.y);
                    if (height >= minPx) {
                        continue;
                    }
                    bar.y = bar.base - minPx;
                }
            },
        };
    }
    buildActiveBarHighlightPlugin() {
        return {
            id: 'dpActiveBarHighlight',
            beforeDatasetsDraw: chart => {
                const active = chart.getActiveElements();
                if (!active.length) {
                    return;
                }
                const { index } = active[0];
                const { ctx, chartArea, scales } = chart;
                const bandWidth = chartArea.width / this.rows.length;
                const centerX = scales.x.getPixelForValue(index);
                ctx.save();
                ctx.globalAlpha = 0.4;
                ctx.fillStyle = this.getCssVar('--wa-color-neutral-fill-quiet') || 'rgba(148, 163, 184, 0.15)';
                ctx.fillRect(centerX - bandWidth / 2, chartArea.top, bandWidth, chartArea.height);
                ctx.restore();
            },
        };
    }
    renderTooltipContent(container, row) {
        container.replaceChildren();
        const header = document.createElement('div');
        header.className = 'dp-chart-tooltip__header';
        if (row.raw.origin?.Icon) {
            const logo = document.createElement('img');
            logo.className = 'dp-chart-tooltip__logo';
            logo.src = row.raw.origin.Icon;
            logo.alt = row.raw.origin.Label ?? '';
            header.appendChild(logo);
        }
        const date = document.createElement('span');
        date.textContent = irDate.formatDate(row.date, 'MMM DD, YYYY');
        header.appendChild(date);
        const profit = this.clampProfit(row.profit);
        const effectRow = document.createElement('div');
        effectRow.className = 'dp-chart-tooltip__row';
        effectRow.append(`${t.t('Lcz_DynamicPricingEffect', { fallback: 'Dynamic Pricing Effect' })}: `);
        const effectValue = document.createElement('span');
        effectValue.className = 'dp-chart-tooltip__value dp-chart-tooltip__value--gain';
        effectValue.textContent = `+${number.formatAmount(row.currencySymbol, profit)}`;
        effectRow.appendChild(effectValue);
        const valueRow = document.createElement('div');
        valueRow.className = 'dp-chart-tooltip__row';
        valueRow.textContent = `${t.t('Lcz_TotalStayValue', { fallback: 'Total stay value:' })} ${number.formatAmount(row.currencySymbol, row.accommodationGross)}`;
        container.append(header, effectRow, valueRow);
    }
    handleTooltip = (context) => {
        const { chart, tooltip } = context;
        if (!this.tooltipEl) {
            this.tooltipEl = document.createElement('div');
            this.tooltipEl.className = 'dp-chart-tooltip';
            chart.canvas.parentNode?.appendChild(this.tooltipEl);
        }
        if (tooltip.opacity === 0) {
            this.tooltipEl.style.opacity = '0';
            return;
        }
        const dataIndex = tooltip.dataPoints?.[0]?.dataIndex;
        const row = dataIndex === undefined ? undefined : this.rows[dataIndex];
        if (!row) {
            this.tooltipEl.style.opacity = '0';
            return;
        }
        this.renderTooltipContent(this.tooltipEl, row);
        this.tooltipEl.style.opacity = '1';
        // The tooltip's anchor point (caretY) is the bar's tip: the top of a positive bar,
        // or the bottom of a negative one. Placing it "above" the anchor only clears the bar
        // when the tip is the bar's highest point, so flip below whenever the tip sits below
        // the zero baseline (i.e. the bar itself extends downward from it).
        const zeroY = chart.scales.y.getPixelForValue(0);
        this.tooltipEl.classList.toggle('dp-chart-tooltip--below', tooltip.caretY > zeroY);
        const idealCenterX = chart.canvas.offsetLeft + tooltip.caretX;
        const tooltipWidth = this.tooltipEl.offsetWidth;
        const minLeft = chart.canvas.offsetLeft;
        const maxLeft = chart.canvas.offsetLeft + chart.canvas.offsetWidth - tooltipWidth;
        const left = Math.min(Math.max(idealCenterX - tooltipWidth / 2, minLeft), maxLeft);
        const arrowLeft = Math.min(Math.max(idealCenterX - left, 12), tooltipWidth - 12);
        this.tooltipEl.style.left = `${left}px`;
        this.tooltipEl.style.top = `${chart.canvas.offsetTop + tooltip.caretY}px`;
        this.tooltipEl.style.setProperty('--dp-tooltip-arrow-left', `${arrowLeft}px`);
    };
    createChart() {
        if (!this.canvas) {
            return;
        }
        this.rows = this.getSortedRows();
        const borderColor = this.getCssVar('--wa-color-surface-border');
        const textColor = this.getCssVar('--wa-color-text-normal');
        this.chart = new chart.Chart(this.canvas, {
            type: 'bar',
            data: {
                labels: this.rows.map(r => this.formatDateLabel(r.date)),
                datasets: [this.buildDataset(this.rows)],
            },
            plugins: [this.buildActiveBarHighlightPlugin(), this.buildMinBarLengthPlugin()],
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: { mode: 'index', intersect: false },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        enabled: false,
                        external: this.handleTooltip,
                    },
                },
                scales: {
                    x: {
                        grid: { display: false },
                        afterFit: this.thinXAxisLabels,
                        ticks: {
                            color: textColor,
                            autoSkip: false,
                            maxRotation: 0,
                            minRotation: 0,
                        },
                    },
                    y: {
                        beginAtZero: true,
                        min: 0,
                        grid: { color: borderColor },
                        ticks: { color: textColor },
                    },
                },
            },
        });
    }
    refreshChart() {
        if (!this.chart) {
            return;
        }
        this.rows = this.getSortedRows();
        const dataset = this.buildDataset(this.rows);
        this.chart.data.labels = this.rows.map(r => this.formatDateLabel(r.date));
        this.chart.data.datasets[0].data = dataset.data;
        this.chart.data.datasets[0].backgroundColor = dataset.backgroundColor;
        this.chart.data.datasets[0].hoverBackgroundColor = dataset.hoverBackgroundColor;
        this.chart.update();
    }
    render() {
        if (dp_report_store.dp_report.isLoading) {
            return (index.h(index.Host, null, index.h("div", { class: "dp-chart__loading" }, index.h("ir-spinner", null))));
        }
        if (dp_report_store.dp_report.rows.length === 0) {
            return (index.h(index.Host, null, index.h("div", { class: "dp-chart-container dp-chart-container--empty" }, index.h("ir-empty-state", { message: t.t('Lcz_NoDynamicPricingData', { fallback: 'No dynamic pricing data for this date range.' }) }))));
        }
        return (index.h(index.Host, null, index.h("div", { class: "dp-chart-container" }, index.h("canvas", { ref: this.handleCanvasRef }))));
    }
};
IrDpReportChart.style = irDpReportChartCss();

const irDpReportFiltersCss = () => `.sc-ir-dp-report-filters-h{display:block}.dp-report-filters.sc-ir-dp-report-filters{display:flex;align-items:center;gap:0.5rem;margin-bottom:1rem}.dp-report-filters__date-picker.sc-ir-dp-report-filters{width:100%}@media (min-width: 768px){.dp-report-filters__date-picker.sc-ir-dp-report-filters{max-width:350px}}`;

const IrDpReportFilters = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.dpFiltersChange = index.createEvent(this, "dpFiltersChange", 7);
    }
    /**
     * Earliest selectable date. Set by the parent once it discovers that the property's
     * data does not go back the full default lookback window.
     */
    minDate;
    /**
     * Emitted only when the user clicks Search. The shared store (updated as soon as the
     * dates change) keeps every filter instance (chart tab + table tab) visually in sync
     * regardless of whether a search has been triggered yet.
     */
    dpFiltersChange;
    /**
     * `getDate` is the "N ago" anchor. Picked from the from-side it sets only the from-date
     * (see `quickDatesMode="range"` on ir-date-range-filter); picked from the to-side it sets
     * from-date to this anchor *and* to-date to today, producing a complete last-N-days range.
     */
    get quickDates() {
        return [7, 14, 30, 90].map(days => ({
            label: t.t('Lcz_DaysAgo', { fallback: '%1 Days Ago', params: [number.formatCount(days)] }),
            getDate: () => moment.hooks().subtract(days, 'days'),
        }));
    }
    handleDatesChanged = (e) => {
        e.stopImmediatePropagation();
        e.stopPropagation();
        const { from, to } = e.detail;
        if (!from || !to) {
            return;
        }
        dp_report_store.updateDpReportFilters({ from, to });
    };
    handleSearch = () => {
        this.dpFiltersChange.emit({ from: dp_report_store.dp_report.filters.from, to: dp_report_store.dp_report.filters.to });
    };
    render() {
        return (index.h("div", { key: 'c6a1cfbdde05382e80bba6304937ce2f59b9ae74', class: "dp-report-filters" }, index.h("ir-date-range-filter", { key: '3e300b227953c7ee5426350f9077ce3e71316a71', class: "dp-report-filters__date-picker", fromDate: dp_report_store.dp_report.filters.from, toDate: dp_report_store.dp_report.filters.to, minDate: this.minDate, maxDate: moment.hooks().format('YYYY-MM-DD'), showQuickActions: true, quickDates: this.quickDates, quickDatesMode: "range", withClear: false, selectionMode: "auto", onDatesChanged: this.handleDatesChanged }), index.h("wa-tooltip", { key: '76afebdd0eeb845d94e73a3ba0ba342e79dd31ef', for: "search-btn" }, t.t('Lcz_Search', { fallback: 'Search' })), index.h("ir-custom-button", { key: '286399f8badf023c3cb7b3e81e9ec45d75971183', id: "search-btn", loading: dp_report_store.dp_report.isLoading, disabled: dp_report_store.dp_report.isLoading, onClickHandler: this.handleSearch, variant: "neutral", appearance: "outlined" }, index.h("wa-icon", { key: 'eb78c1a70ec4be2043e3d0eff11c88df8f136a14', name: "magnifying-glass" }))));
    }
};
IrDpReportFilters.style = irDpReportFiltersCss();

const irDpReportSummaryCss = () => `.sc-ir-dp-report-summary-h{display:block}.dp-summary__row.sc-ir-dp-report-summary{display:flex;flex-direction:column;gap:1rem}.dp-summary__metric.--gain.sc-ir-dp-report-summary::part(value),.dp-summary__metric.--gain.sc-ir-dp-report-summary [part~="value"]{color:var(--wa-color-success-fill-loud)}.dp-summary__metric.--loss.sc-ir-dp-report-summary::part(value),.dp-summary__metric.--loss.sc-ir-dp-report-summary [part~="value"]{color:var(--wa-color-danger-fill-loud)}@media (min-width: 768px){.dp-summary__row.sc-ir-dp-report-summary{flex-direction:row}.dp-summary__metric.sc-ir-dp-report-summary{flex:1}}`;

const IrDpReportSummary = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        const summary = dp_report_store.dp_report.summary;
        const currencySymbol = dp_report_store.dp_report.rows[0]?.currencySymbol ?? '$';
        const loading = dp_report_store.dp_report.isLoading;
        const totalBookings = summary.total_bookings;
        const totalNbOfProfitableBooking = dp_report_store.dp_report.rows.filter(row => row.profit > 0).length;
        // const totalRevenue = dp_report.rows.reduce((sum, row) => sum + row.accommodationGross, 0);
        // const dpContributionPct = totalRevenue !== 0 ? Number(((summary.total_profit / totalRevenue) * 100).toFixed(1)) : 0;
        return (index.h(index.Host, { key: '7b063577ba78b808e9ff646ee64811af952b34d1' }, index.h("div", { key: 'd3f0ef2c886cb4fb7125e18fecaa2bcef6966865', class: "dp-summary__row" }, index.h("ir-metric-card", { key: 'b12e0589f54d66c7ccedd7f8e1f2f1a8305434eb', class: "dp-summary__metric", icon: "sack-dollar", label: t.t('Lcz_ExtraProfitGenerated', { fallback: 'Extra Profit Generated' }), loading: loading, value: number.formatAmount(currencySymbol, summary.total_profit),
            // trend={dpContributionPct}
            caption: t.t('Lcz_FromNOfMBookings', { fallback: 'from %1 / %2 booking(s)', params: [number.formatCount(totalNbOfProfitableBooking), number.formatCount(totalBookings)] }) }), index.h("ir-metric-card", { key: '54e8a407444a2bf49ce794e2e5852166e4493ac4', class: "dp-summary__metric --gain", icon: "arrow-trend-up", label: t.t('Lcz_AvgGain', { fallback: 'Avg Gain' }), loading: loading, value: number.formatAmount(currencySymbol, summary.avg_gain),
            // caption={`from ${summary.bookings_above_base} booking${summary.bookings_above_base === 1 ? '' : 's'}`}
            caption: t.t('Lcz_PerBooking', { fallback: 'per booking' }) }), index.h("ir-metric-card", { key: '13b3e9588076687e787413912a5a29fcb8c4e7ab', class: "dp-summary__metric --loss", icon: "arrow-trend-down", label: t.t('Lcz_ExtraBookingsFromAppliedIncentives', { fallback: 'Extra Bookings from Applied Incentives' }), loading: loading, value: summary.bookings_below_base, caption: t.t('Lcz_AmountPerBookingAverageReduction', { fallback: '%1/booking(s) average reduction', params: [number.formatAmount(currencySymbol, summary.avg_loss)] }) }))));
    }
};
IrDpReportSummary.style = irDpReportSummaryCss();

const irDpReportTableCss = () => `.sc-ir-dp-report-table-h{--ir-cell-padding:0.5rem 1rem}.table--container.sc-ir-dp-report-table{overflow-x:auto}.table--container.sc-ir-dp-report-table,.data-table.sc-ir-dp-report-table{height:100%}.ir-table-row.sc-ir-dp-report-table td.sc-ir-dp-report-table{padding:var(--ir-cell-padding) !important;text-align:start;z-index:2;background-color:var(--wa-color-surface-default);white-space:nowrap;color:var(--wa-color-text-normal);box-sizing:border-box;transition-duration:var(--wa-transition-fast)}.table.sc-ir-dp-report-table td.sc-ir-dp-report-table{border-top:0;border-bottom:1px solid var(--wa-color-neutral-border-quiet, #abaeb9);transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.table.sc-ir-dp-report-table tbody.sc-ir-dp-report-table tr.sc-ir-dp-report-table:last-child>td.sc-ir-dp-report-table{border-bottom:0 !important}.cell--align-start.sc-ir-dp-report-table{text-align:start !important}.cell--align-center.sc-ir-dp-report-table{text-align:center !important}.cell--align-end.sc-ir-dp-report-table{text-align:end !important}.table.sc-ir-dp-report-table thead.sc-ir-dp-report-table th.sc-ir-dp-report-table{border:none !important;background:color-mix(in oklab, var(--wa-color-neutral-fill-quiet, #f1f2f3) 60%, transparent);color:var(--wa-color-neutral-on-quiet);padding:0.5rem 1rem !important;text-align:start}.data-table.sc-ir-dp-report-table thead.sc-ir-dp-report-table th.sc-ir-dp-report-table{box-sizing:border-box;background:var(--wa-color-surface-default) !important;padding-top:0.5rem !important;padding-bottom:0.5rem !important;border-bottom:var(--wa-border-style) var(--wa-border-width-s) var(--wa-color-neutral-border-normal) !important;color:var(--wa-color-text-normal)}.empty-row.sc-ir-dp-report-table{height:50vh !important;text-align:center;color:var(--wa-color-gray-60)}.sortable.sc-ir-dp-report-table,.ir-table-row.sc-ir-dp-report-table{transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.sortable.sc-ir-dp-report-table{text-transform:capitalize;cursor:pointer}.table.sc-ir-dp-report-table thead.sc-ir-dp-report-table th.sortable.sc-ir-dp-report-table{transition-property:background, border, box-shadow, color;transition-duration:var(--wa-transition-fast);transition-timing-function:var(--wa-transition-easing)}.table.sc-ir-dp-report-table thead.sc-ir-dp-report-table th.sortable.sc-ir-dp-report-table:hover{color:var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));background-color:var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)) !important}.table.sc-ir-dp-report-table thead.sc-ir-dp-report-table th.sortable.sc-ir-dp-report-table:active{color:var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));background-color:color-mix(in oklab, var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)), var(--wa-color-mix-active)) !important}.sortable.sc-ir-dp-report-table:active{color:#212529;background-color:#e2e8f0;border-color:#d3d9df}.sortable.sc-ir-dp-report-table svg.sc-ir-dp-report-table{color:var(--wa-color-brand-fill-loud)}.ir-table-row.sc-ir-dp-report-table:hover td.sc-ir-dp-report-table{background:var(--wa-color-neutral-fill-quiet, #f1f2f3) !important}.--clickable.ir-table-row.sc-ir-dp-report-table:hover td.sc-ir-dp-report-table{background-color:var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)) !important}.--clickable.ir-table-row.sc-ir-dp-report-table:active td.sc-ir-dp-report-table{background-color:color-mix(in oklab, var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)), var(--wa-color-mix-active)) !important}.selected.sc-ir-dp-report-table td.sc-ir-dp-report-table{background:var(--wa-color-brand-fill-quiet) !important;border-color:var(--wa-color-neutral-border-quiet) !important;color:var(--gray-dark) !important;transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.selected.ir-table-row.sc-ir-dp-report-table:hover td.sc-ir-dp-report-table{background-color:color-mix(in oklab, var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal)), var(--wa-color-mix-hover)) !important}.selected.ir-table-row.sc-ir-dp-report-table:active td.sc-ir-dp-report-table{background-color:color-mix(in oklab, var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal)), var(--wa-color-mix-active)) !important}.data-table.sc-ir-dp-report-table .empty-row.sc-ir-dp-report-table{height:50vh !important;text-align:center;color:var(--wa-color-gray-60)}.data-table--pagination.sc-ir-dp-report-table{padding:0.5rem 1rem;background:var(--wa-color-surface-default);border-top:1px solid var(--wa-color-neutral-90)}.sticky-column.sc-ir-dp-report-table{position:sticky !important;inset-inline-end:0;background-color:var(--wa-color-surface-default, white)}.sc-ir-dp-report-table-h{display:block}.dp-report-table.sc-ir-dp-report-table{display:flex;flex-direction:column;border-radius:0.75rem;overflow:hidden;border:1px solid var(--wa-color-neutral-border-quiet, #e5e7eb);background-color:var(--wa-color-surface-default, #fff)}.dp-report__booking-nbr-cell.sc-ir-dp-report-table::part(booking-reference),.dp-report__booking-nbr-cell.sc-ir-dp-report-table [part~="booking-reference"]{display:none}.table--container.sc-ir-dp-report-table{overflow-x:auto}.dp-report-table__effect.sc-ir-dp-report-table{display:inline-flex;align-items:center;justify-content:flex-end;gap:0.375rem;font-weight:500}.dp-report__booking-nbr-cell.sc-ir-dp-report-table::part(container),.dp-report__booking-nbr-cell.sc-ir-dp-report-table [part~="container"]{display:flex;align-items:center;flex-direction:row-reverse;gap:0.5rem}.dp-report__booking-nbr-cell.sc-ir-dp-report-table::part(booking-reference),.dp-report__booking-nbr-cell.sc-ir-dp-report-table [part~="booking-reference"]{font-size:var(--wa-form-control-value-font-size);line-height:calc(var(--wa-form-control-height) - var(--border-width) * 2)}.dp-report-table__effect--gain.sc-ir-dp-report-table{font-weight:600;color:var(--wa-color-success-fill-loud, #16a34a)}.dp-report-table__effect--loss.sc-ir-dp-report-table{font-weight:600;color:var(--wa-color-danger-fill-loud, #dc2626)}.dp-report-table__pagination.sc-ir-dp-report-table{padding:0.5rem 1rem;border-top:1px solid var(--wa-color-neutral-border-quiet, #e5e7eb)}.dp-report-table.sc-ir-dp-report-table ir-booking-number-cell.sc-ir-dp-report-table .booking-nbr-cell__container.sc-ir-dp-report-table{align-self:center}.dp-report-table.sc-ir-dp-report-table ir-booked-on-cell.sc-ir-dp-report-table .booked-on-cell__time.sc-ir-dp-report-table{display:none}.dp-report-table.sc-ir-dp-report-table ir-dates-cell[display='inline'].sc-ir-dp-report-table{justify-content:flex-start !important;gap:0.5rem !important}`;

const tableCss = () => `.sc-ir-dp-report-table-h{--ir-cell-padding:0.5rem 1rem}.table--container.sc-ir-dp-report-table{overflow-x:auto}.table--container.sc-ir-dp-report-table,.data-table.sc-ir-dp-report-table{height:100%}.ir-table-row.sc-ir-dp-report-table td.sc-ir-dp-report-table{padding:var(--ir-cell-padding) !important;text-align:start;z-index:2;background-color:var(--wa-color-surface-default);white-space:nowrap;color:var(--wa-color-text-normal);box-sizing:border-box;transition-duration:var(--wa-transition-fast)}.table.sc-ir-dp-report-table td.sc-ir-dp-report-table{border-top:0;border-bottom:1px solid var(--wa-color-neutral-border-quiet, #abaeb9);transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.table.sc-ir-dp-report-table tbody.sc-ir-dp-report-table tr.sc-ir-dp-report-table:last-child>td.sc-ir-dp-report-table{border-bottom:0 !important}.cell--align-start.sc-ir-dp-report-table{text-align:start !important}.cell--align-center.sc-ir-dp-report-table{text-align:center !important}.cell--align-end.sc-ir-dp-report-table{text-align:end !important}.table.sc-ir-dp-report-table thead.sc-ir-dp-report-table th.sc-ir-dp-report-table{border:none !important;background:color-mix(in oklab, var(--wa-color-neutral-fill-quiet, #f1f2f3) 60%, transparent);color:var(--wa-color-neutral-on-quiet);padding:0.5rem 1rem !important;text-align:start}.data-table.sc-ir-dp-report-table thead.sc-ir-dp-report-table th.sc-ir-dp-report-table{box-sizing:border-box;background:var(--wa-color-surface-default) !important;padding-top:0.5rem !important;padding-bottom:0.5rem !important;border-bottom:var(--wa-border-style) var(--wa-border-width-s) var(--wa-color-neutral-border-normal) !important;color:var(--wa-color-text-normal)}.empty-row.sc-ir-dp-report-table{height:50vh !important;text-align:center;color:var(--wa-color-gray-60)}.sortable.sc-ir-dp-report-table,.ir-table-row.sc-ir-dp-report-table{transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.sortable.sc-ir-dp-report-table{text-transform:capitalize;cursor:pointer}.table.sc-ir-dp-report-table thead.sc-ir-dp-report-table th.sortable.sc-ir-dp-report-table{transition-property:background, border, box-shadow, color;transition-duration:var(--wa-transition-fast);transition-timing-function:var(--wa-transition-easing)}.table.sc-ir-dp-report-table thead.sc-ir-dp-report-table th.sortable.sc-ir-dp-report-table:hover{color:var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));background-color:var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)) !important}.table.sc-ir-dp-report-table thead.sc-ir-dp-report-table th.sortable.sc-ir-dp-report-table:active{color:var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));background-color:color-mix(in oklab, var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)), var(--wa-color-mix-active)) !important}.sortable.sc-ir-dp-report-table:active{color:#212529;background-color:#e2e8f0;border-color:#d3d9df}.sortable.sc-ir-dp-report-table svg.sc-ir-dp-report-table{color:var(--wa-color-brand-fill-loud)}.ir-table-row.sc-ir-dp-report-table:hover td.sc-ir-dp-report-table{background:var(--wa-color-neutral-fill-quiet, #f1f2f3) !important}.--clickable.ir-table-row.sc-ir-dp-report-table:hover td.sc-ir-dp-report-table{background-color:var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)) !important}.--clickable.ir-table-row.sc-ir-dp-report-table:active td.sc-ir-dp-report-table{background-color:color-mix(in oklab, var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)), var(--wa-color-mix-active)) !important}.selected.sc-ir-dp-report-table td.sc-ir-dp-report-table{background:var(--wa-color-brand-fill-quiet) !important;border-color:var(--wa-color-neutral-border-quiet) !important;color:var(--gray-dark) !important;transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.selected.ir-table-row.sc-ir-dp-report-table:hover td.sc-ir-dp-report-table{background-color:color-mix(in oklab, var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal)), var(--wa-color-mix-hover)) !important}.selected.ir-table-row.sc-ir-dp-report-table:active td.sc-ir-dp-report-table{background-color:color-mix(in oklab, var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal)), var(--wa-color-mix-active)) !important}.data-table.sc-ir-dp-report-table .empty-row.sc-ir-dp-report-table{height:50vh !important;text-align:center;color:var(--wa-color-gray-60)}.data-table--pagination.sc-ir-dp-report-table{padding:0.5rem 1rem;background:var(--wa-color-surface-default);border-top:1px solid var(--wa-color-neutral-90)}.sticky-column.sc-ir-dp-report-table{position:sticky !important;inset-inline-end:0;background-color:var(--wa-color-surface-default, white)}`;

const IrDpReportTable = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    pageSizes = [20, 50, 100];
    columnHelper = useTable.createColumnHelper();
    columns = [
        this.columnHelper.display({
            id: 'booking_nbr',
            header: t.t('Lcz_BookingNumberColumn', { fallback: 'Booking #' }),
            cell: info => {
                const row = info.row.original;
                return index.h("ir-booking-number-cell", { class: "dp-report__booking-nbr-cell", bookingNumber: row.booking_nbr, origin: row.raw.origin });
            },
        }),
        this.columnHelper.display({
            id: 'booked_on',
            header: t.t('Lcz_BookedOn', { fallback: 'Booked on' }),
            cell: info => index.h("ir-booked-on-cell", { showTime: false, bookedOn: info.row.original.raw.booked_on }),
        }),
        this.columnHelper.display({
            id: 'booked_by',
            header: t.t('Lcz_BookedBy', { fallback: 'Booked by' }),
            cell: info => {
                const row = info.row.original;
                return index.h("ir-booked-by-cell", { guest: row.raw.guest, identifier: row.booking_nbr, clickableGuest: true });
            },
        }),
        this.columnHelper.display({
            id: 'dates',
            header: t.t('Lcz_Dates', { fallback: 'Dates' }),
            cell: info => index.h("ir-dates-cell", { display: "inline", showArrow: true, checkIn: info.row.original.raw.from_date, checkOut: info.row.original.raw.to_date }),
        }),
        this.columnHelper.display({
            id: 'units',
            header: t.t('Lcz_UnitsBooked', { fallback: 'Units booked' }),
            cell: info => index.h("span", null, number.formatCount(info.row.original.raw.rooms_length)),
        }),
        this.columnHelper.accessor('profit', {
            id: 'effect',
            header: t.t('Lcz_Effect', { fallback: 'Effect' }),
            cell: info => this.renderEffect(info.row.original),
        }),
    ];
    renderEffect(row) {
        // Negative values (price reductions) are never shown — the effect column only reports gains.
        const profit = row.profit > 0 ? row.profit : 0;
        if (profit === 0) {
            return index.h("span", { class: "dp-report-table__effect" }, number.formatAmount(row.currencySymbol, 0));
        }
        return (index.h("span", { class: { 'dp-report-table__effect': true, 'dp-report-table__effect--gain': true } }, index.h("wa-icon", { name: "arrow-trend-up" }), '+', number.formatAmount(row.currencySymbol, profit)));
    }
    handlePageChange = (event) => {
        event.stopImmediatePropagation();
        event.stopPropagation();
        dp_report_store.setDpReportTablePage(event.detail.currentPage);
    };
    handlePageSizeChange = (event) => {
        event.stopImmediatePropagation();
        event.stopPropagation();
        if (event.detail.pageSize) {
            dp_report_store.setDpReportTablePageSize(event.detail.pageSize);
        }
    };
    render() {
        const { currentPage, pageSize } = dp_report_store.dp_report.tablePagination;
        const total = dp_report_store.dp_report.rows.length;
        const pageCount = Math.max(Math.ceil(total / pageSize), 1);
        const startIndex = (currentPage - 1) * pageSize;
        const pageRows = dp_report_store.dp_report.rows.slice(startIndex, startIndex + pageSize);
        const table = useTable.useTable({
            data: pageRows,
            columns: this.columns,
            getCoreRowModel: useTable.getCoreRowModel(),
        });
        return (index.h("div", { key: 'dd26a582e2b5c7a1e2abc29a1563d14955cf99a8', class: "dp-report-table" }, index.h("div", { key: '89454a3ce9fdd9e9875ecd6996e1e974f4d6f967', class: "table--container" }, index.h("table", { key: '7694231aac633f4d2113de202373debfa1b7e491', class: "table data-table" }, index.h("thead", { key: '1b4cc701f1b7bb941b1afaa689c137d8e1ed8926' }, table.getHeaderGroups().map(headerGroup => (index.h("tr", { key: headerGroup.id }, headerGroup.headers.map(header => (index.h("th", { key: header.id, class: { 'cell--align-end': header.column.id === 'effect', 'cell--align-center': header.column.id === 'units' } }, useTable.flexRender(header.column.columnDef.header, header.getContext())))))))), index.h("tbody", { key: '1bca2dce4e2fa8f8aff303bf2bb35f81ef1d79d2' }, dp_report_store.dp_report.isLoading ? (index.h("tr", null, index.h("td", { colSpan: this.columns.length, class: "empty-row" }, index.h("ir-spinner", null)))) : table.getRowModel().rows.length === 0 ? (index.h("tr", null, index.h("td", { colSpan: this.columns.length, class: "empty-row" }, index.h("ir-empty-state", { message: t.t('Lcz_NoDynamicPricingData', { fallback: 'No dynamic pricing data for this date range.' }) })))) : (table.getRowModel().rows.map(row => (index.h("tr", { key: row.id, class: "ir-table-row" }, row.getVisibleCells().map(cell => (index.h("td", { key: cell.id, class: { 'cell--align-end': cell.column.id === 'effect', 'cell--align-center': cell.column.id === 'units' } }, useTable.flexRender(cell.column.columnDef.cell, cell.getContext()))))))))))), index.h("ir-pagination", { key: '9c2a98aa8e38648d2ef7050188311fac819e806f', class: "dp-report-table__pagination", total: total, pages: pageCount, pageSize: pageSize, currentPage: currentPage, allowPageSizeChange: true, pageSizes: this.pageSizes, showing: { from: total ? startIndex + 1 : 0, to: Math.min(startIndex + pageSize, total) }, recordLabel: t.t('Lcz_Bookings', { fallback: 'bookings' }), onPageChange: this.handlePageChange, onPageSizeChange: this.handlePageSizeChange })));
    }
};
IrDpReportTable.style = irDpReportTableCss() + tableCss();

exports.ir_dp_report_chart = IrDpReportChart;
exports.ir_dp_report_filters = IrDpReportFilters;
exports.ir_dp_report_summary = IrDpReportSummary;
exports.ir_dp_report_table = IrDpReportTable;
