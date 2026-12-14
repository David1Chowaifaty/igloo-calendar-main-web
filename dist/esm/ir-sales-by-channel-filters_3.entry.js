import { r as registerInstance, c as createEvent, h } from './index-DKZeCK8T.js';
import { h as hooks } from './moment-Mki5YqAR.js';
import { t } from './t-kZ3CEDjP.js';
import { b as formatCount, f as formatAmount, d as formatPercent } from './number-CexvpHUP.js';
import { t as calculateTrend } from './utils-DcaWk9Kx.js';
import './calendar-data-D4DbXAhg.js';
import './booking.dto-Ck0tMxK6.js';
import './ir-date-BqdFh9QL.js';
import './locale-scope-Jre4lb6k.js';
import './index-DeW5X45W.js';
import './calendar-dates-D3hVfsrC.js';
import './type-B558UoTO.js';
import './language-observer-CHgzsZkY.js';
import './_commonjsHelpers-BFTU3MAI.js';

const irSalesByChannelFiltersCss = () => `.sc-ir-sales-by-channel-filters-h{display:block}.or-divider.sc-ir-sales-by-channel-filters{display:flex;align-items:center;gap:0.5rem}.or-divider__line.sc-ir-sales-by-channel-filters{flex:1;height:1px;background-color:var(--wa-color-surface-border, #dee2e6)}.or-divider__text.sc-ir-sales-by-channel-filters{font-size:var(--wa-font-size-xs, 0.75rem);color:var(--wa-color-text-quiet, #6c757d);white-space:nowrap;text-transform:uppercase;letter-spacing:0.05em}`;

const IrSalesByChannelFilters = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
        this.applyFilters = createEvent(this, "applyFilters");
    }
    isLoading;
    baseFilters;
    allowedProperties;
    filters;
    window;
    applyFilters;
    componentWillLoad() {
        this.filters = { ...this.baseFilters };
        this.window = this.baseFilters.WINDOW.toString();
    }
    updateFilter(params) {
        this.filters = { ...this.filters, ...params };
    }
    applyFiltersEvt(e) {
        e.stopImmediatePropagation();
        e.stopPropagation();
        this.applyFilters.emit(this.filters);
    }
    resetFilters(e) {
        e.stopImmediatePropagation();
        e.stopPropagation();
        this.filters = { ...this.baseFilters };
        this.window = this.baseFilters.WINDOW.toString();
        this.applyFilters.emit(this.filters);
    }
    get quickDates() {
        return [
            ...[7, 14, 30, 60, 90].map(days => ({
                label: t('Lcz_DaysAgo', { fallback: '%1 Days Ago', params: [formatCount(days)] }),
                getDate: () => hooks().subtract(days, 'days'),
            })),
            {
                label: t('Lcz_YearAgo', { fallback: '%1 Year Ago', params: [formatCount(1)] }),
                getDate: () => hooks().subtract(365, 'days'),
            },
        ];
    }
    render() {
        return (h("ir-filter-card", { key: '62f309f319fbeafe469acab23b481e0aa2e67669' }, h("wa-radio-group", { key: 'b8fbd1f94aed73b2c7d40197900e0302241597f7', label: t('Lcz_Rooms', { fallback: 'Rooms' }), orientation: "horizontal", size: "s", style: { width: '100%' }, value: this.filters?.BOOK_CASE, onchange: (e) => {
                this.updateFilter({ BOOK_CASE: e.target.value });
            } }, h("wa-radio", { key: '3adaeb994d62ef7456bd1980c2a0a8463182c091', style: { flex: '1 1 0%' }, appearance: "button", value: "001" }, t('Lcz_Booked', { fallback: 'Booked' })), h("wa-radio", { key: 'd0cbea78fbf9b03531accc342d1e0a810932fe63', style: { flex: '1 1 0%' }, appearance: "button", value: "002" }, t('Lcz_Stayed', { fallback: 'Stayed' }))), this.allowedProperties.length > 1 && (h("ir-m-combobox", { key: '7dc99810e0ea592659a9bed2c1faf3c3cf1427ef', defaultOption: this.filters?.LIST_AC_ID?.length === this.allowedProperties?.length ? 'all' : this.filters?.LIST_AC_ID[0]?.toString(), onOptionChange: e => {
                const value = e.detail.value;
                if (value === 'all') {
                    this.updateFilter({ LIST_AC_ID: this.allowedProperties.map(p => p.id) });
                }
                else {
                    this.updateFilter({ LIST_AC_ID: this.allowedProperties.filter(p => p.id === Number(value)).map(p => p.id) });
                }
            }, options: [
                { label: t('Lcz_All', { fallback: 'All' }), value: 'all' },
                ...this.allowedProperties.map(p => ({
                    label: p.name,
                    value: p.id.toString(),
                })),
            ] })), h("wa-select", { key: 'd368600d23b335737ecbd8c6f4a0e6c80cbd8abf', label: t('Lcz_SelectedPeriod', { fallback: 'Selected period' }), size: "s", value: this.window, defaultValue: this.window, onchange: (e) => {
                const val = e.target.value;
                const dateDiff = Number(val);
                this.updateFilter({
                    WINDOW: dateDiff,
                    TO_DATE: hooks().format('YYYY-MM-DD'),
                    FROM_DATE: hooks().subtract(dateDiff, 'days').format('YYYY-MM-DD'),
                });
                this.window = val;
            } }, h("wa-option", { key: '5e4ad708a80f433be7d5ff84c71c8e06582bb60a', value: "7" }, t('Lcz_ForThePastNDays', { fallback: 'For the past %1 days', params: [formatCount(7)] })), h("wa-option", { key: '3f18eaedeaffbc87c8756a0d59f240aceed6fe36', value: "14" }, t('Lcz_ForThePastNDays', { fallback: 'For the past %1 days', params: [formatCount(14)] })), h("wa-option", { key: '4db0277918250c74ec944f66bd3a1c17f5a6f709', value: "30" }, t('Lcz_ForThePastNDays', { fallback: 'For the past %1 days', params: [formatCount(30)] })), h("wa-option", { key: 'c9c28d34e0224496f5b91d19467c8389e32541e3', value: "60" }, t('Lcz_ForThePastNDays', { fallback: 'For the past %1 days', params: [formatCount(60)] })), h("wa-option", { key: '7fd2a3fd747a3d960da97e4f759d9da2232d6121', value: "90" }, t('Lcz_ForThePastNDays', { fallback: 'For the past %1 days', params: [formatCount(90)] })), h("wa-option", { key: '73273cec23b802ef7de2964a96d1f62bc3871886', value: "365" }, t('Lcz_ForThePastNDays', { fallback: 'For the past %1 days', params: [formatCount(365)] }))), h("div", { key: '6d6fcac88c827705ade394cd97c1f991d0cf7682', class: "or-divider" }, h("span", { key: 'b55541eacce6088e9a82dc2231df89980f5459c8', class: "or-divider__line" }), h("span", { key: '199c69950439f520a037f9f3d8787ac75fe81832', class: "or-divider__text" }, t('Lcz_Or', { fallback: 'Or' })), h("span", { key: '28a603fc6287b4ebeed420f9e25eaaed55946e44', class: "or-divider__line" })), h("ir-date-range-filter", { key: '2898ce30a55d7cae49f76553981d608424e792a1', label: t('Lcz_DateRange', { fallback: 'Date range' }), fromDate: this.filters?.FROM_DATE, toDate: this.filters?.TO_DATE, maxDate: hooks().format('YYYY-MM-DD'), selectionMode: "auto", quickDates: this.quickDates, withClear: false, onDatesChanged: e => {
                e.stopImmediatePropagation();
                e.stopPropagation();
                const { from, to } = e.detail;
                this.updateFilter({ FROM_DATE: from, TO_DATE: to });
                this.window = '';
            } }), h("wa-checkbox", { key: 'ab514be851048ccd6e76369d65909fc61e9dc721', checked: this.filters?.include_previous_year, onchange: (e) => {
                e.stopImmediatePropagation();
                e.stopPropagation();
                this.updateFilter({ include_previous_year: e.target.checked });
            } }, t('Lcz_CompareWithPreviousYear', { fallback: 'Compare with previous year' })), h("div", { key: 'ca51616c1627bdc6b8cecd5e87307fcd82f950b0', slot: "footer" }, h("ir-custom-button", { key: 'f351ba3303da2323e901701829cf0422710986c9', variant: "neutral", appearance: "outlined", onClickHandler: e => this.resetFilters(e) }, t('Lcz_Reset', { fallback: 'Reset' })), h("ir-custom-button", { key: '27c39150972fc1292e914b5d36b67b271f30f24c', variant: "brand", loading: this.isLoading, onClickHandler: e => this.applyFiltersEvt(e) }, t('Lcz_Apply', { fallback: 'Apply' })))));
    }
};
IrSalesByChannelFilters.style = irSalesByChannelFiltersCss();

const irSalesByChannelSummaryCss = () => `.sc-ir-sales-by-channel-summary-h{display:block}.summary-row.sc-ir-sales-by-channel-summary{display:flex;flex-direction:column;align-items:stretch;gap:1rem}.summary-metric.sc-ir-sales-by-channel-summary{flex:1}@media (min-width: 640px){.summary-row.sc-ir-sales-by-channel-summary{flex-direction:row}}`;

const IrSalesByChannelSummary = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    records = [];
    filters;
    sum(field, lastYear = false) {
        return (this.records ?? []).reduce((acc, r) => {
            const val = lastYear ? (r.last_year ? r.last_year[field] : 0) : r[field];
            return acc + (val ?? 0);
        }, 0);
    }
    render() {
        const totalNights = this.sum('NIGHTS');
        const totalRevenue = this.sum('REVENUE');
        const lastYearNights = this.sum('NIGHTS', true);
        const lastYearRevenue = this.sum('REVENUE', true);
        const currency = this.records?.[0]?.currency;
        const hasLastYear = Boolean(this.records?.length && this.filters?.include_previous_year);
        return (h("div", { key: '04a2d9ee8410f583815fc5105c1d1d8e6dfff95a', class: "summary-row" }, h("ir-metric-card", { key: '0b29dbfdd3d26518aa13a375c7d8793d3ac5d7a9', class: "summary-metric", icon: "moon", label: t('Lcz_TotalRoomNights', { fallback: 'Total Room Nights' }), value: formatCount(totalNights), trend: hasLastYear ? calculateTrend(totalNights, lastYearNights) : undefined, trendLabel: t('Lcz_VsLastYear', { fallback: 'vs last year' }), caption: hasLastYear ? `${t('Lcz_LastYear', { fallback: 'Last year:' })} ${formatCount(lastYearNights)}` : undefined }), h("ir-metric-card", { key: '81e45c6e85d751235b118b1ac0d1a67189327bd8', class: "summary-metric", icon: "money-bill", label: t('Lcz_TotalRevenue', { fallback: 'Total Revenue' }), value: formatAmount(currency, totalRevenue), trend: hasLastYear ? calculateTrend(totalRevenue, lastYearRevenue) : undefined, trendLabel: t('Lcz_VsLastYear', { fallback: 'vs last year' }), caption: hasLastYear ? `${t('Lcz_LastYear', { fallback: 'Last year:' })} ${formatAmount(currency, lastYearRevenue)}` : undefined }), h("ir-metric-card", { key: '18586e8f1fda72df33fde66d026fc45ab460d93f', class: "summary-metric", icon: "chart-bar", label: t('Lcz_Sources', { fallback: 'Sources' }), value: formatCount(this.records?.length ?? 0) })));
    }
};
IrSalesByChannelSummary.style = irSalesByChannelSummaryCss();

const irSalesByChannelTableCss = () => `.sc-ir-sales-by-channel-table-h{display:block;width:100%}.channel-table__scroll.sc-ir-sales-by-channel-table{overflow-x:auto}.channel-table__card.sc-ir-sales-by-channel-table{min-height:50vh}.channel-table__card.sc-ir-sales-by-channel-table::part(body),.channel-table__card.sc-ir-sales-by-channel-table [part~="body"]{padding:0.5rem}.channel-table__empty-wrapper.sc-ir-sales-by-channel-table{display:flex;align-items:center;justify-content:center;min-height:300px}.booked-by-source__logo.sc-ir-sales-by-channel-table{width:1.5625rem;background-color:white}.cell--left.sc-ir-sales-by-channel-table{text-align:start}.cell--center.sc-ir-sales-by-channel-table{text-align:center}.cell--right.sc-ir-sales-by-channel-table{text-align:end}.cell-stack.sc-ir-sales-by-channel-table{display:flex;flex-direction:column;gap:0.25rem}.cell-stack.--source.sc-ir-sales-by-channel-table{flex-direction:row;align-items:center;gap:0.5rem}.cell-stack.sc-ir-sales-by-channel-table p.sc-ir-sales-by-channel-table{margin:0;padding:0}.value--primary.sc-ir-sales-by-channel-table{font-weight:600}.value--previous.sc-ir-sales-by-channel-table{color:var(--wa-color-brand-text-normal)}.occ-row.sc-ir-sales-by-channel-table{display:flex;align-items:center;gap:0.5rem}.occ-label.sc-ir-sales-by-channel-table{width:8ch;flex-shrink:0}.occ-bar.sc-ir-sales-by-channel-table{flex:1 1 0%}.occ-bar--previous.sc-ir-sales-by-channel-table{--indicator-color:var(--wa-color-brand-fill-normal)}.sales-by-channel-table__progress-col.sc-ir-sales-by-channel-table{width:35%}.sales-by-channel-table__progress-col.single.sc-ir-sales-by-channel-table{display:none !important}@media (min-width: 768px){.sales-by-channel-table__progress-col.single.sc-ir-sales-by-channel-table{display:table-cell !important}}.legend-cell.sc-ir-sales-by-channel-table{white-space:nowrap}.legend-row.sc-ir-sales-by-channel-table{display:flex;align-items:center;justify-content:flex-end;gap:1rem;padding-top:0.5rem}.legend-item.sc-ir-sales-by-channel-table{display:flex;align-items:center;gap:0.5rem}.legend-item.sc-ir-sales-by-channel-table p.sc-ir-sales-by-channel-table{margin:0;padding:0}.legend-dot.sc-ir-sales-by-channel-table{height:12px;aspect-ratio:1;border-radius:4px}.legend-dot--current.sc-ir-sales-by-channel-table{background:var(--wa-color-brand-fill-loud)}.legend-dot--previous.sc-ir-sales-by-channel-table{background:var(--wa-color-brand-fill-normal)}.channel-table__load-more.sc-ir-sales-by-channel-table{display:flex;justify-content:center;padding:1rem}.task-row.sc-ir-sales-by-channel-table,.table.sc-ir-sales-by-channel-table th.sc-ir-sales-by-channel-table,.table.sc-ir-sales-by-channel-table td.sc-ir-sales-by-channel-table{white-space:nowrap;max-width:max-content !important;padding:0.25rem 1rem !important}.table.sc-ir-sales-by-channel-table tfoot.sc-ir-sales-by-channel-table td.sc-ir-sales-by-channel-table{border-bottom:0}`;

const tableCss = () => `.sc-ir-sales-by-channel-table-h{--ir-cell-padding:0.5rem 1rem}.table--container.sc-ir-sales-by-channel-table{overflow-x:auto}.table--container.sc-ir-sales-by-channel-table,.data-table.sc-ir-sales-by-channel-table{height:100%}.ir-table-row.sc-ir-sales-by-channel-table td.sc-ir-sales-by-channel-table{padding:var(--ir-cell-padding) !important;text-align:start;z-index:2;background-color:var(--wa-color-surface-default);white-space:nowrap;color:var(--wa-color-text-normal);box-sizing:border-box;transition-duration:var(--wa-transition-fast)}.table.sc-ir-sales-by-channel-table td.sc-ir-sales-by-channel-table{border-top:0;border-bottom:1px solid var(--wa-color-neutral-border-quiet, #abaeb9);transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.table.sc-ir-sales-by-channel-table tbody.sc-ir-sales-by-channel-table tr.sc-ir-sales-by-channel-table:last-child>td.sc-ir-sales-by-channel-table{border-bottom:0 !important}.cell--align-start.sc-ir-sales-by-channel-table{text-align:start !important}.cell--align-center.sc-ir-sales-by-channel-table{text-align:center !important}.cell--align-end.sc-ir-sales-by-channel-table{text-align:end !important}.table.sc-ir-sales-by-channel-table thead.sc-ir-sales-by-channel-table th.sc-ir-sales-by-channel-table{border:none !important;background:color-mix(in oklab, var(--wa-color-neutral-fill-quiet, #f1f2f3) 60%, transparent);color:var(--wa-color-neutral-on-quiet);padding:0.5rem 1rem !important;text-align:start}.data-table.sc-ir-sales-by-channel-table thead.sc-ir-sales-by-channel-table th.sc-ir-sales-by-channel-table{box-sizing:border-box;background:var(--wa-color-surface-default) !important;padding-top:0.5rem !important;padding-bottom:0.5rem !important;border-bottom:var(--wa-border-style) var(--wa-border-width-s) var(--wa-color-neutral-border-normal) !important;color:var(--wa-color-text-normal)}.empty-row.sc-ir-sales-by-channel-table{height:50vh !important;text-align:center;color:var(--wa-color-gray-60)}.sortable.sc-ir-sales-by-channel-table,.ir-table-row.sc-ir-sales-by-channel-table{transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.sortable.sc-ir-sales-by-channel-table{text-transform:capitalize;cursor:pointer}.table.sc-ir-sales-by-channel-table thead.sc-ir-sales-by-channel-table th.sortable.sc-ir-sales-by-channel-table{transition-property:background, border, box-shadow, color;transition-duration:var(--wa-transition-fast);transition-timing-function:var(--wa-transition-easing)}.table.sc-ir-sales-by-channel-table thead.sc-ir-sales-by-channel-table th.sortable.sc-ir-sales-by-channel-table:hover{color:var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));background-color:var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)) !important}.table.sc-ir-sales-by-channel-table thead.sc-ir-sales-by-channel-table th.sortable.sc-ir-sales-by-channel-table:active{color:var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));background-color:color-mix(in oklab, var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)), var(--wa-color-mix-active)) !important}.sortable.sc-ir-sales-by-channel-table:active{color:#212529;background-color:#e2e8f0;border-color:#d3d9df}.sortable.sc-ir-sales-by-channel-table svg.sc-ir-sales-by-channel-table{color:var(--wa-color-brand-fill-loud)}.ir-table-row.sc-ir-sales-by-channel-table:hover td.sc-ir-sales-by-channel-table{background:var(--wa-color-neutral-fill-quiet, #f1f2f3) !important}.--clickable.ir-table-row.sc-ir-sales-by-channel-table:hover td.sc-ir-sales-by-channel-table{background-color:var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)) !important}.--clickable.ir-table-row.sc-ir-sales-by-channel-table:active td.sc-ir-sales-by-channel-table{background-color:color-mix(in oklab, var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)), var(--wa-color-mix-active)) !important}.selected.sc-ir-sales-by-channel-table td.sc-ir-sales-by-channel-table{background:var(--wa-color-brand-fill-quiet) !important;border-color:var(--wa-color-neutral-border-quiet) !important;color:var(--gray-dark) !important;transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.selected.ir-table-row.sc-ir-sales-by-channel-table:hover td.sc-ir-sales-by-channel-table{background-color:color-mix(in oklab, var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal)), var(--wa-color-mix-hover)) !important}.selected.ir-table-row.sc-ir-sales-by-channel-table:active td.sc-ir-sales-by-channel-table{background-color:color-mix(in oklab, var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal)), var(--wa-color-mix-active)) !important}.data-table.sc-ir-sales-by-channel-table .empty-row.sc-ir-sales-by-channel-table{height:50vh !important;text-align:center;color:var(--wa-color-gray-60)}.data-table--pagination.sc-ir-sales-by-channel-table{padding:0.5rem 1rem;background:var(--wa-color-surface-default);border-top:1px solid var(--wa-color-neutral-90)}.sticky-column.sc-ir-sales-by-channel-table{position:sticky !important;inset-inline-end:0;background-color:var(--wa-color-surface-default, white)}`;

const IrSalesByChannelTable = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    records;
    allowedProperties;
    mode;
    visibleCount = 10;
    properties = new Map();
    componentWillLoad() {
        this.setupProperties();
    }
    handlePropertiesChange() {
        this.setupProperties();
    }
    setupProperties() {
        const map = new Map();
        for (const property of this.allowedProperties) {
            map.set(property.id, property.name);
        }
        this.properties = new Map(map);
    }
    handleLoadMore = () => {
        this.visibleCount = Math.min(this.visibleCount + 10, this.records.length);
    };
    render() {
        const records = this.records ?? [];
        const visibleRecords = records.slice(0, this.visibleCount);
        const isSingleProperty = this.mode === 'property';
        if (records.length === 0) {
            return (h("wa-card", { class: "channel-table__card" }, h("div", { class: "channel-table__empty-wrapper" }, h("ir-empty-state", { message: t('Lcz_NoSalesDataFound', { fallback: 'No sales data found.' }) }))));
        }
        return (h("wa-card", { class: "channel-table__card" }, h("div", { class: "channel-table__scroll" }, h("table", { class: "table data-table", "data-testid": "hk_tasks_table" }, h("thead", { class: "table-header" }, h("tr", null, h("th", { class: "cell--left" }, t('Lcz_Source', { fallback: 'Source' })), h("th", { class: "cell--center" }, t('Lcz_RoomNights', { fallback: 'Room nights' })), h("th", { class: "cell--right" }, t('Lcz_RoomRevenue', { fallback: 'Room Revenue' })), h("th", { class: `sales-by-channel-table__progress-col ${!isSingleProperty ? 'single' : ''}` }))), h("tbody", null, visibleRecords.map(record => {
            const mainPercentage = formatPercent(parseFloat(record.PCT.toString()), { minimumFractionDigits: 2, maximumFractionDigits: 2 });
            const secondaryPercentage = record.last_year
                ? formatPercent(parseFloat(record.last_year.PCT.toString()), { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                : null;
            return (h("tr", { "data-testid": "record_row", class: { 'task-table-row ir-table-row': true } }, h("td", { class: "cell--left" }, h("div", { class: "cell-stack --source" }, h("img", { class: "booked-by-source__logo", id: `source-logo__`, src: record.SOURCE_ICON, alt: record.SOURCE }), h("p", null, record.SOURCE))), h("td", { class: "cell--center" }, h("div", { class: "cell-stack" }, h("p", { class: record.last_year?.NIGHTS ? 'value--primary' : '' }, formatCount(record.NIGHTS)), record.last_year?.NIGHTS && h("p", { class: "value--previous" }, formatCount(record.last_year.NIGHTS)))), h("td", { class: "cell--right" }, h("div", { class: "cell-stack" }, h("p", { class: record.last_year?.REVENUE ? 'value--primary' : '' }, formatAmount(record.currency, record.REVENUE)), record.last_year?.REVENUE && h("p", { class: "value--previous" }, formatAmount(record.currency, record.last_year.REVENUE)))), h("td", { class: `sales-by-channel-table__progress-col ${!isSingleProperty ? 'single' : ''}` }, isSingleProperty && (h("div", { class: "cell-stack" }, h("div", { class: "occ-row" }, h("span", { class: "occ-label" }, mainPercentage), h("wa-progress-bar", { class: "occ-bar", value: parseFloat(record.PCT.toString()) })), record.last_year?.PCT && (h("div", { class: "occ-row" }, h("span", { class: "occ-label" }, secondaryPercentage), h("wa-progress-bar", { class: "occ-bar occ-bar--previous", value: parseFloat(record.last_year.PCT.toString()) }))))))));
        })), isSingleProperty && (h("tfoot", null, h("tr", { style: { fontSize: '12px' } }, h("td", { colSpan: 3 }), h("td", { class: "legend-cell" }, h("div", { class: "legend-row" }, h("div", { class: "legend-item" }, h("div", { class: "legend-dot legend-dot--current" }), h("p", null, t('Lcz_SelectedPeriod', { fallback: 'Selected period' }))), h("div", { class: "legend-item" }, h("div", { class: "legend-dot legend-dot--previous" }), h("p", null, t('Lcz_PreviousYear', { fallback: 'Previous year' }))))))))), this.visibleCount < records.length && (h("div", { class: "channel-table__load-more" }, h("ir-custom-button", { variant: "neutral", appearance: "outlined", size: "s", onClickHandler: this.handleLoadMore }, t('Lcz_LoadMore', { fallback: 'Load more' })))))));
    }
    static get watchers() { return {
        "allowedProperties": [{
                "handlePropertiesChange": 0
            }]
    }; }
};
IrSalesByChannelTable.style = irSalesByChannelTableCss() + tableCss();

export { IrSalesByChannelFilters as ir_sales_by_channel_filters, IrSalesByChannelSummary as ir_sales_by_channel_summary, IrSalesByChannelTable as ir_sales_by_channel_table };
