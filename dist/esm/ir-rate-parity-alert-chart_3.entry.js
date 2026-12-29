import { r as registerInstance, a as getElement, h, c as createEvent } from './index-Bo8aZu4-.js';
import { C as Chart, r as registerables } from './chart-3KrsuFTS.js';
import { t } from './t-Dmc_XSjd.js';
import { d as formatPercent, f as formatAmount, b as formatCount } from './number-Do2XE51w.js';
import { c as getEnglishName, D as DEFAULT_RATE_PARITY_FILTERS, f as filterRateParityItems, b as getGoogleHotelsUrl, d as formatStay } from './utils-OlY2JxeY.js';
import { C as ChannelLabel } from './ChannelLabel-C4ajpS2m.js';
import './locales.store-dGO-4cZS.js';
import './ir-date-_fYzvoYk.js';
import './language-observer-CHgzsZkY.js';
import './moment-Mki5YqAR.js';
import './_commonjsHelpers-BFTU3MAI.js';

const irRateParityAlertChartCss = () => `.sc-ir-rate-parity-alert-chart-h{display:block}.rate-parity-chart.sc-ir-rate-parity-alert-chart{display:flex;flex-direction:column;gap:var(--wa-space-s)}.rate-parity-chart__heading.sc-ir-rate-parity-alert-chart{margin:0;font-family:var(--wa-font-family-heading);font-weight:var(--wa-font-weight-heading);line-height:var(--wa-line-height-condensed);font-size:var(--wa-font-size-l)}.rate-parity-chart__note.sc-ir-rate-parity-alert-chart{margin:0;padding:0;color:var(--wa-color-text-quiet);font-size:var(--wa-font-size-s)}.rate-parity-chart__empty.sc-ir-rate-parity-alert-chart{display:flex;align-items:center;justify-content:center;min-height:300px}.rate-parity-chart__canvas.sc-ir-rate-parity-alert-chart{position:relative}.rate-parity-chart__canvas.sc-ir-rate-parity-alert-chart canvas.sc-ir-rate-parity-alert-chart{position:absolute;inset:0}`;

Chart.register(...registerables);
const MAX_PROPERTIES = 50;
/** Left out of the chart, as the API names them. The table still lists them. */
const EXCLUDED_COUNTRIES = ['Saudi Arabia', 'Egypt'];
const ROW_HEIGHT_REM = 1.75;
const IrRateParityAlertChart = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    get el() { return getElement(this); }
    /** Properties to rank. */
    items = [];
    canvas;
    chart;
    componentDidRender() {
        this.drawChart();
    }
    disconnectedCallback() {
        this.chart?.destroy();
        this.chart = undefined;
    }
    getCssVar(name) {
        return getComputedStyle(this.el).getPropertyValue(name).trim();
    }
    get eligibleItems() {
        return this.items.filter(item => !EXCLUDED_COUNTRIES.includes(item.country));
    }
    get ranking() {
        return this.eligibleItems.sort((a, b) => b.pct_higher - a.pct_higher).slice(0, MAX_PROPERTIES);
    }
    formatDifference(value) {
        return formatPercent(value, { maximumFractionDigits: 1, signDisplay: 'always' });
    }
    /** Keeps long names from squeezing the bars, more so on phones. The invisible marks keep "35 Rooms" in order under RTL. */
    shortenName(name) {
        const maxLength = this.canvas.parentElement.clientWidth < 480 ? 16 : 32;
        const shortName = getEnglishName(name);
        const label = shortName.length > maxLength ? `${shortName.slice(0, maxLength - 1).trimEnd()}…` : shortName;
        return `\u2068${label}\u2069`;
    }
    /** Writes each difference at the end of its bar, so the chart needs no value axis. */
    buildValueLabelsPlugin(color, isRtl) {
        return {
            id: 'rateParityValueLabels',
            afterDatasetsDraw: chart => {
                const { ctx, data } = chart;
                ctx.save();
                ctx.fillStyle = color;
                ctx.font = `600 12px ${getComputedStyle(this.el).fontFamily}`;
                ctx.textBaseline = 'middle';
                ctx.textAlign = isRtl ? 'right' : 'left';
                chart.getDatasetMeta(0).data.forEach((bar, index) => {
                    ctx.fillText(this.formatDifference(data.datasets[0].data[index]), bar.x + (isRtl ? -8 : 8), bar.y);
                });
                ctx.restore();
            },
        };
    }
    /** Redrawn from scratch on every render, so it also follows a language or direction change. */
    drawChart() {
        this.chart?.destroy();
        this.chart = undefined;
        if (!this.canvas) {
            return;
        }
        const bars = this.ranking;
        const isRtl = getComputedStyle(this.el).direction === 'rtl';
        const barColor = this.getCssVar('--wa-color-brand-fill-loud');
        const textColor = this.getCssVar('--wa-color-text-normal');
        const font = { family: getComputedStyle(this.el).fontFamily, size: 12 };
        this.chart = new Chart(this.canvas, {
            type: 'bar',
            data: {
                labels: bars.map(bar => bar.property_name),
                datasets: [{ data: bars.map(bar => bar.pct_higher), backgroundColor: barColor, hoverBackgroundColor: barColor, borderRadius: 4, maxBarThickness: 16 }],
            },
            plugins: [this.buildValueLabelsPlugin(textColor, isRtl)],
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: false,
                animation: false,
                // The whole row answers to the pointer, not just the bar.
                interaction: { mode: 'index', axis: 'y', intersect: false },
                // Room for the longest bar's value.
                layout: { padding: isRtl ? { left: 64 } : { right: 64 } },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        displayColors: false,
                        rtl: isRtl,
                        textDirection: isRtl ? 'rtl' : 'ltr',
                        titleFont: font,
                        bodyFont: font,
                        callbacks: {
                            label: ({ dataIndex }) => {
                                const { currency_symbol, direct_nightly, lowest_ota_nightly, lowest_ota_name } = bars[dataIndex];
                                return [
                                    `${t('Lcz_DirectRate', { fallback: 'Direct rate' })}: ${formatAmount(currency_symbol, direct_nightly)}`,
                                    `${t('Lcz_LowestOta', { fallback: 'Lowest OTA' })}: ${formatAmount(currency_symbol, lowest_ota_nightly)} (${lowest_ota_name})`,
                                ];
                            },
                        },
                    },
                },
                scales: {
                    x: { display: false, beginAtZero: true, reverse: isRtl },
                    y: {
                        position: isRtl ? 'right' : 'left',
                        grid: { display: false },
                        border: { display: false },
                        ticks: { color: textColor, font, autoSkip: false, callback: (_value, index) => this.shortenName(bars[index].property_name) },
                    },
                },
            },
        });
    }
    render() {
        const ranking = this.ranking;
        const total = this.eligibleItems.length;
        if (ranking.length === 0) {
            return (h("wa-card", null, h("div", { class: "rate-parity-chart__empty" }, h("ir-empty-state", { message: t('Lcz_NoDataFound', { fallback: 'No data found' }) }))));
        }
        return (h("wa-card", null, h("div", { class: "rate-parity-chart" }, h("h3", { class: "rate-parity-chart__heading" }, t('Lcz_DifferenceFromLowestOta', { fallback: 'Difference from the lowest OTA' })), total > ranking.length && (h("p", { class: "rate-parity-chart__note", "data-testid": "rate-parity-chart-note" }, t('Lcz_TopOfTotalProperties', { fallback: 'Top %1 of %2 properties', params: [formatCount(ranking.length), formatCount(total)] }))), h("div", { class: "rate-parity-chart__canvas", style: { height: `${ranking.length * ROW_HEIGHT_REM}rem` } }, h("canvas", { ref: el => (this.canvas = el), "aria-hidden": "true" }), h("ul", { class: "sr-only" }, ranking.map(item => (h("li", { key: item.ac_id }, item.property_name, ": ", this.formatDifference(item.pct_higher)))))))));
    }
};
IrRateParityAlertChart.style = irRateParityAlertChartCss();

const irRateParityAlertFiltersCss = () => `.sc-ir-rate-parity-alert-filters-h{display:block}.filters-bar.sc-ir-rate-parity-alert-filters{display:flex;flex-wrap:wrap;align-items:center;gap:0.5rem}.filters-bar__country-select.sc-ir-rate-parity-alert-filters{flex:1 0 100%}.filters-bar__search-input.sc-ir-rate-parity-alert-filters{flex:1;min-width:0}.filters-bar__search-input.sc-ir-rate-parity-alert-filters::part(listbox),.filters-bar__search-input.sc-ir-rate-parity-alert-filters [part~="listbox"]{box-sizing:border-box;max-height:min(300px, var(--auto-size-available-height, 300px))}.filters-bar__search-icon.sc-ir-rate-parity-alert-filters{font-size:0.875rem;color:var(--wa-color-text-quiet, #9ca3af);flex-shrink:0}.filters-bar__option-code.sc-ir-rate-parity-alert-filters{font-size:var(--wa-font-size-s);color:var(--wa-color-text-quiet)}ir-autocomplete-option[current].sc-ir-rate-parity-alert-filters .filters-bar__option-code.sc-ir-rate-parity-alert-filters{color:inherit}.filters-bar__no-results.sc-ir-rate-parity-alert-filters{padding:0.25rem 1rem;color:var(--wa-color-text-quiet)}@media (min-width: 640px){.filters-bar__country-select.sc-ir-rate-parity-alert-filters{flex:0 0 11rem}}@media (min-width: 1024px){.filters-bar__search-input.sc-ir-rate-parity-alert-filters{max-width:22rem}}`;

const IrRateParityAlertFilters = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
        this.applyFilters = createEvent(this, "applyFilters", 7);
    }
    /** The filters currently applied to the table. */
    filters = DEFAULT_RATE_PARITY_FILTERS;
    /** Countries to offer, already sorted. */
    countries = [];
    /** Properties to suggest in the search box. */
    properties = [];
    /** What the user has entered but not necessarily searched for yet. */
    draft;
    /** Emitted when the user presses Search or Enter, picks a suggested property, or clears the search box. */
    applyFilters;
    componentWillLoad() {
        this.draft = this.filters;
    }
    filtersChanged(newValue) {
        this.draft = newValue;
    }
    updateDraft(params) {
        this.draft = { ...this.draft, ...params };
    }
    applyDraft() {
        this.applyFilters.emit(this.draft);
    }
    /** Typing waits for Search; emptying the box applies right away so the table is not left filtered by a search that is gone. */
    handleSearchText = (e) => {
        const wasCleared = this.draft.search !== '' && e.detail === '';
        this.updateDraft({ search: e.detail });
        if (wasCleared) {
            this.applyDraft();
        }
    };
    handlePropertyPicked = (e) => {
        this.updateDraft({ search: e.detail });
        this.applyDraft();
    };
    /** Properties in the chosen country, A→Z. The autocomplete narrows them down as the user types. */
    get suggestions() {
        return filterRateParityItems(this.properties, { search: '', country: this.draft.country }).sort((a, b) => a.property_name.localeCompare(b.property_name));
    }
    /**
     * ir-autocomplete is shadow DOM, so its inner input is not part of the form and Enter would not submit it (same as ir-auth).
     * While a suggestion is highlighted, the autocomplete keeps Enter for itself to pick it.
     */
    handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.isComposing && e.target.tagName === 'IR-AUTOCOMPLETE') {
            e.preventDefault();
            e.currentTarget.requestSubmit();
        }
    };
    render() {
        return (h("form", { key: '8b84d134bbe5bb3dceed0fc09b93a48afea684fd', class: "filters-bar", onKeyDown: this.handleKeyDown, "data-testid": "rate-parity-filters", onSubmit: e => {
                e.preventDefault();
                this.applyDraft();
            } }, h("wa-select", { key: 'f7d8e24577eaccf6df7506fb5b10a32262970820', class: "filters-bar__country-select", size: "s", "data-testid": "rate-parity-country", "aria-label": t('Lcz_Country', { fallback: 'Country' }), value: this.draft.country, withClear: this.draft.country !== 'all', onchange: e => this.updateDraft({ country: e.target.value?.toString() || 'all' }), "onwa-clear": () => this.updateDraft({ country: 'all' }) }, h("wa-option", { key: 'f711d72382082036f6811da93b82b9eca95e7fc6', value: "all" }, t('Lcz_AllCountries', { fallback: 'All countries' })), this.countries.map(country => (h("wa-option", { key: country, value: country }, country)))), h("ir-autocomplete", { key: 'f50913b8ad4b19dbbdee4584bb36cb48b363335b', class: "filters-bar__search-input", "data-testid": "rate-parity-search", value: this.draft.search, placeholder: t('Lcz_SearchProperties', { fallback: 'Search properties' }), withClear: true, "onText-change": this.handleSearchText, "onCombobox-change": this.handlePropertyPicked }, h("wa-icon", { key: '491e3c713777b9df834fbd04998e365a67f18610', name: "magnifying-glass", slot: "start", class: "filters-bar__search-icon" }), filterRateParityItems(this.properties, this.draft).length === 0 && (h("div", { key: '4db721c39f1f45358c6dc4954391e92d719cf3cc', class: "filters-bar__no-results", role: "status" }, t('Lcz_NoResultsFound', { fallback: 'No results found' }))), this.suggestions.map(property => (h("ir-autocomplete-option", { key: property.ac_id, label: property.property_name, value: property.property_name }, property.property_name, h("span", { slot: "end", class: "filters-bar__option-code" }, property.aname))))), h("wa-tooltip", { key: '02172961efd712f97ce0f39315fbe8a4edae0649', for: "rate-parity-search-button" }, t('Lcz_Search', { fallback: 'Search' })), h("ir-custom-button", { key: '0f98570c09a519b23b96a160a910272068bb5a57', id: "rate-parity-search-button", variant: "neutral", appearance: "outlined", type: "submit", "data-testid": "rate-parity-submit" }, h("wa-icon", { key: 'ff5793cd4ee3d6a797e43468181b45969652d264', name: "magnifying-glass", label: t('Lcz_Search', { fallback: 'Search' }) }))));
    }
    static get watchers() { return {
        "filters": [{
                "filtersChanged": 0
            }]
    }; }
};
IrRateParityAlertFilters.style = irRateParityAlertFiltersCss();

const irRateParityAlertTableCss = () => `.sc-ir-rate-parity-alert-table-h{--ir-cell-padding:0.5rem 1rem}.table--container.sc-ir-rate-parity-alert-table{overflow-x:auto}.table--container.sc-ir-rate-parity-alert-table,.data-table.sc-ir-rate-parity-alert-table{height:100%}.ir-table-row.sc-ir-rate-parity-alert-table td.sc-ir-rate-parity-alert-table{padding:var(--ir-cell-padding) !important;text-align:start;z-index:2;background-color:var(--wa-color-surface-default);white-space:nowrap;color:var(--wa-color-text-normal);box-sizing:border-box;transition-duration:var(--wa-transition-fast)}.table.sc-ir-rate-parity-alert-table td.sc-ir-rate-parity-alert-table{border-top:0;border-bottom:1px solid var(--wa-color-neutral-border-quiet, #abaeb9);transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.table.sc-ir-rate-parity-alert-table tbody.sc-ir-rate-parity-alert-table tr.sc-ir-rate-parity-alert-table:last-child>td.sc-ir-rate-parity-alert-table{border-bottom:0 !important}.cell--align-start.sc-ir-rate-parity-alert-table{text-align:start !important}.cell--align-center.sc-ir-rate-parity-alert-table{text-align:center !important}.cell--align-end.sc-ir-rate-parity-alert-table{text-align:end !important}.table.sc-ir-rate-parity-alert-table thead.sc-ir-rate-parity-alert-table th.sc-ir-rate-parity-alert-table{border:none !important;background:color-mix(in oklab, var(--wa-color-neutral-fill-quiet, #f1f2f3) 60%, transparent);color:var(--wa-color-neutral-on-quiet);padding:0.5rem 1rem !important;text-align:start}.data-table.sc-ir-rate-parity-alert-table thead.sc-ir-rate-parity-alert-table th.sc-ir-rate-parity-alert-table{box-sizing:border-box;background:var(--wa-color-surface-default) !important;padding-top:0.5rem !important;padding-bottom:0.5rem !important;border-bottom:var(--wa-border-style) var(--wa-border-width-s) var(--wa-color-neutral-border-normal) !important;color:var(--wa-color-text-normal)}.empty-row.sc-ir-rate-parity-alert-table{height:50vh !important;text-align:center;color:var(--wa-color-gray-60)}.sortable.sc-ir-rate-parity-alert-table,.ir-table-row.sc-ir-rate-parity-alert-table{transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.sortable.sc-ir-rate-parity-alert-table{text-transform:capitalize;cursor:pointer}.table.sc-ir-rate-parity-alert-table thead.sc-ir-rate-parity-alert-table th.sortable.sc-ir-rate-parity-alert-table{transition-property:background, border, box-shadow, color;transition-duration:var(--wa-transition-fast);transition-timing-function:var(--wa-transition-easing)}.table.sc-ir-rate-parity-alert-table thead.sc-ir-rate-parity-alert-table th.sortable.sc-ir-rate-parity-alert-table:hover{color:var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));background-color:var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)) !important}.table.sc-ir-rate-parity-alert-table thead.sc-ir-rate-parity-alert-table th.sortable.sc-ir-rate-parity-alert-table:active{color:var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));background-color:color-mix(in oklab, var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)), var(--wa-color-mix-active)) !important}.sortable.sc-ir-rate-parity-alert-table:active{color:#212529;background-color:#e2e8f0;border-color:#d3d9df}.sortable.sc-ir-rate-parity-alert-table svg.sc-ir-rate-parity-alert-table{color:var(--wa-color-brand-fill-loud)}.ir-table-row.sc-ir-rate-parity-alert-table:hover td.sc-ir-rate-parity-alert-table{background:var(--wa-color-neutral-fill-quiet, #f1f2f3) !important}.--clickable.ir-table-row.sc-ir-rate-parity-alert-table:hover td.sc-ir-rate-parity-alert-table{background-color:var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)) !important}.--clickable.ir-table-row.sc-ir-rate-parity-alert-table:active td.sc-ir-rate-parity-alert-table{background-color:color-mix(in oklab, var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)), var(--wa-color-mix-active)) !important}.selected.sc-ir-rate-parity-alert-table td.sc-ir-rate-parity-alert-table{background:var(--wa-color-brand-fill-quiet) !important;border-color:var(--wa-color-neutral-border-quiet) !important;color:var(--gray-dark) !important;transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.selected.ir-table-row.sc-ir-rate-parity-alert-table:hover td.sc-ir-rate-parity-alert-table{background-color:color-mix(in oklab, var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal)), var(--wa-color-mix-hover)) !important}.selected.ir-table-row.sc-ir-rate-parity-alert-table:active td.sc-ir-rate-parity-alert-table{background-color:color-mix(in oklab, var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal)), var(--wa-color-mix-active)) !important}.data-table.sc-ir-rate-parity-alert-table .empty-row.sc-ir-rate-parity-alert-table{height:50vh !important;text-align:center;color:var(--wa-color-gray-60)}.data-table--pagination.sc-ir-rate-parity-alert-table{padding:0.5rem 1rem;background:var(--wa-color-surface-default);border-top:1px solid var(--wa-color-neutral-90)}.sticky-column.sc-ir-rate-parity-alert-table{position:sticky !important;inset-inline-end:0;background-color:var(--wa-color-surface-default, white)}.sc-ir-rate-parity-alert-table-h{display:block;width:100%}.channel-table__scroll.sc-ir-rate-parity-alert-table{position:relative;overflow-x:auto}.channel-table__card.sc-ir-rate-parity-alert-table{min-height:50vh}.channel-table__card.sc-ir-rate-parity-alert-table::part(body),.channel-table__card.sc-ir-rate-parity-alert-table [part~="body"]{padding:0.5rem}.channel-table__empty-wrapper.sc-ir-rate-parity-alert-table{display:flex;align-items:center;justify-content:center;min-height:300px}.booked-by-source__logo.sc-ir-rate-parity-alert-table{width:1.5625rem;height:1.5625rem;background-color:white}.cell--left.sc-ir-rate-parity-alert-table{text-align:start}.cell-stack.sc-ir-rate-parity-alert-table{display:flex;flex-direction:column;gap:0.125rem}.cell-stack.sc-ir-rate-parity-alert-table p.sc-ir-rate-parity-alert-table{margin:0;padding:0}.value--primary.sc-ir-rate-parity-alert-table{font-weight:600}.value--secondary.sc-ir-rate-parity-alert-table{color:var(--wa-color-text-quiet);font-size:var(--wa-font-size-s);font-weight:var(--wa-font-weight-normal)}.task-row.sc-ir-rate-parity-alert-table,.table.sc-ir-rate-parity-alert-table th.sc-ir-rate-parity-alert-table,.table.sc-ir-rate-parity-alert-table td.sc-ir-rate-parity-alert-table{white-space:nowrap;max-width:max-content !important;padding:0.25rem 1rem !important}.property-name.sc-ir-rate-parity-alert-table,.room-name.sc-ir-rate-parity-alert-table{display:inline-block;white-space:normal;overflow-wrap:anywhere;line-height:var(--wa-line-height-condensed)}.property-name.sc-ir-rate-parity-alert-table{font-weight:600;text-align:start}.property-column.sc-ir-rate-parity-alert-table .cell-stack.sc-ir-rate-parity-alert-table{width:max-content;max-width:9rem;white-space:normal}.room-name.sc-ir-rate-parity-alert-table{min-width:10rem;max-width:14rem;margin-inline-start:auto !important}.data-table.sc-ir-rate-parity-alert-table{font-variant-numeric:tabular-nums}.lowest-ota.sc-ir-rate-parity-alert-table{display:flex;align-items:center;justify-content:flex-end}.row-action-btn.sc-ir-rate-parity-alert-table{display:inline-block;width:fit-content}.ir-flip-rtl.sc-ir-rate-parity-alert-table:dir(rtl){scale:-1 1}.ir-table-row.sc-ir-rate-parity-alert-table td.property-column.sc-ir-rate-parity-alert-table,.data-table.sc-ir-rate-parity-alert-table thead.sc-ir-rate-parity-alert-table th.property-column.sc-ir-rate-parity-alert-table{position:sticky;inset-inline-start:0;z-index:4}@media (min-width: 768px){.property-column.sc-ir-rate-parity-alert-table .cell-stack.sc-ir-rate-parity-alert-table{max-width:15rem}}@media (min-width: 1280px){.property-column.sc-ir-rate-parity-alert-table .cell-stack.sc-ir-rate-parity-alert-table{max-width:22rem}.room-name.sc-ir-rate-parity-alert-table{max-width:20rem}}`;

const IrRateParityAlertTable = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
        this.openRateParityDetails = createEvent(this, "openRateParityDetails", 7);
    }
    /** Rows to show, already filtered and sorted by the caller. */
    items = [];
    /** Emitted when the user asks for a row's channel-level details. */
    openRateParityDetails;
    renderRow(item) {
        const nightsLabel = item.los_nights === 1 ? t('Lcz_Night', { fallback: 'night' }) : t('Lcz_Nights', { fallback: 'nights' });
        const lowestOta = item.channels.find(channel => channel.channel_name === item.lowest_ota_name);
        const viewMoreId = `rate-parity-view-more-${item.ac_id}`;
        const viewMoreLabel = t('Lcz_ViewMore', { fallback: 'View more' });
        const googleHotelsId = `rate-parity-google-hotels-${item.ac_id}`;
        const googleHotelsLabel = t('Lcz_SearchOnGoogleHotels', { fallback: 'Search on Google Hotels' });
        const openDetails = () => this.openRateParityDetails.emit(item);
        return (h("tr", { key: item.ac_id, "data-testid": "rate-parity-row", class: { 'task-table-row ir-table-row': true } }, h("td", { class: "cell--left property-column" }, h("div", { class: "cell-stack" }, h("ir-custom-button", { link: true, "data-testid": "rate-parity-property", onClickHandler: openDetails }, h("span", { class: "property-name" }, item.property_name)), h("p", { class: "value--secondary" }, item.aname, " \u00B7 ", item.country))), h("td", { class: "cell--left" }, h("div", { class: "cell-stack" }, h("p", { class: "value--primary" }, formatStay(item.checkin_date, item.checkout_date)), h("p", { class: "value--secondary" }, formatCount(item.los_nights), " ", nightsLabel))), h("td", { class: "cell--align-end" }, h("div", { class: "cell-stack" }, h("p", { class: "value--primary" }, formatAmount(item.currency_symbol, item.direct_nightly)), item.direct_room_name && h("p", { class: "value--secondary room-name" }, item.direct_room_name))), h("td", { class: "cell--align-end" }, h("div", { class: "cell-stack" }, h("p", { class: "value--primary" }, formatAmount(item.currency_symbol, item.lowest_ota_nightly)), h("p", { class: "value--secondary lowest-ota", "data-testid": "rate-parity-lowest-ota" }, h(ChannelLabel, { logoId: `rate-parity-lowest-ota-${item.ac_id}`, name: item.lowest_ota_name, icon: lowestOta?.channel_icon })))), h("td", { class: "cell--align-end" }, h("div", { class: "cell-stack" }, h("p", null, h("wa-badge", { variant: "danger", appearance: "filled", pill: true, "data-testid": "rate-parity-gap" }, formatPercent(item.pct_higher, { maximumFractionDigits: 1, signDisplay: 'always' }))), h("p", { class: "value--secondary", "data-testid": "rate-parity-gap-amount" }, formatAmount(item.currency_symbol, item.direct_nightly - item.lowest_ota_nightly)))), h("td", { class: "cell--align-end" }, h("wa-tooltip", { for: googleHotelsId }, googleHotelsLabel), h("ir-custom-button", { id: googleHotelsId, class: "row-action-btn", variant: "neutral", appearance: "plain", href: getGoogleHotelsUrl(item), target: "_blank", rel: "noopener noreferrer", "data-testid": "rate-parity-google-hotels" }, h("wa-icon", { name: "google", family: "brands", label: googleHotelsLabel })), h("wa-tooltip", { for: viewMoreId }, viewMoreLabel), h("ir-custom-button", { id: viewMoreId, class: "row-action-btn", variant: "neutral", appearance: "plain", "data-testid": "rate-parity-view-more", onClickHandler: openDetails }, h("wa-icon", { class: "ir-flip-rtl", name: "chevron-right", label: viewMoreLabel })))));
    }
    render() {
        const records = this.items ?? [];
        if (records.length === 0) {
            return (h("wa-card", { class: "channel-table__card" }, h("div", { class: "channel-table__empty-wrapper" }, h("ir-empty-state", { message: t('Lcz_NoDataFound', { fallback: 'No data found' }) }))));
        }
        return (h("wa-card", { class: "channel-table__card" }, h("div", { class: "channel-table__scroll" }, h("table", { class: "table data-table" }, h("thead", { class: "table-header" }, h("tr", null, h("th", { class: "cell--left property-column" }, t('Lcz_Property', { fallback: 'Property' }), " (", formatCount(records.length), ")"), h("th", { class: "cell--left" }, t('Lcz_Dates', { fallback: 'Dates' })), h("th", { class: "cell--align-end" }, t('Lcz_DirectRate', { fallback: 'Direct rate' })), h("th", { class: "cell--align-end" }, t('Lcz_LowestOta', { fallback: 'Lowest OTA' })), h("th", { class: "cell--align-end" }, t('Lcz_Difference', { fallback: 'Difference' })), h("th", { class: "cell--align-end" }, h("span", { class: "sr-only" }, t('Lcz_Actions', { fallback: 'Actions' }))))), h("tbody", null, records.map(item => this.renderRow(item)))))));
    }
};
IrRateParityAlertTable.style = irRateParityAlertTableCss();

export { IrRateParityAlertChart as ir_rate_parity_alert_chart, IrRateParityAlertFilters as ir_rate_parity_alert_filters, IrRateParityAlertTable as ir_rate_parity_alert_table };
