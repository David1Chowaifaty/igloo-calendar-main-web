'use strict';

var index = require('./index-DHtMR1k2.js');
var useTable = require('./useTable-B72azeN2.js');
var irDate = require('./ir-date-DcgU6GRB.js');
var moment = require('./moment-CdViwxPQ.js');
var t = require('./t-DoQbzPaU.js');
var number = require('./number-CWfTdHj1.js');
var utils = require('./utils-BpTijQYH.js');
require('./locales.store-CDGGdQYn.js');
require('./language-observer-DKp37LIu.js');
require('./_commonjsHelpers-BJu3ubxk.js');
require('./IBooking-BT0vyd3Z.js');
require('./index-CLqkDPTC.js');
require('./commonSchemas-DZjzbV_j.js');
require('./locale.controller-B7WCt55F.js');
require('./language-injector-BAyhgjk2.js');
require('./axios-EresIryl.js');

const irMealCountSummaryCss = () => `.sc-ir-meal-count-summary-h{--ir-cell-padding:0.5rem 1rem}.table--container.sc-ir-meal-count-summary{overflow-x:auto}.table--container.sc-ir-meal-count-summary,.data-table.sc-ir-meal-count-summary{height:100%}.ir-table-row.sc-ir-meal-count-summary td.sc-ir-meal-count-summary{padding:var(--ir-cell-padding) !important;text-align:start;z-index:2;background-color:var(--wa-color-surface-default);white-space:nowrap;color:var(--wa-color-text-normal);box-sizing:border-box;transition-duration:var(--wa-transition-fast)}.table.sc-ir-meal-count-summary td.sc-ir-meal-count-summary{border-top:0;border-bottom:1px solid var(--wa-color-neutral-border-quiet, #abaeb9);transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.table.sc-ir-meal-count-summary tbody.sc-ir-meal-count-summary tr.sc-ir-meal-count-summary:last-child>td.sc-ir-meal-count-summary{border-bottom:0 !important}.cell--align-start.sc-ir-meal-count-summary{text-align:start !important}.cell--align-center.sc-ir-meal-count-summary{text-align:center !important}.cell--align-end.sc-ir-meal-count-summary{text-align:end !important}.table.sc-ir-meal-count-summary thead.sc-ir-meal-count-summary th.sc-ir-meal-count-summary{border:none !important;background:color-mix(in oklab, var(--wa-color-neutral-fill-quiet, #f1f2f3) 60%, transparent);color:var(--wa-color-neutral-on-quiet);padding:0.5rem 1rem !important;text-align:start}.data-table.sc-ir-meal-count-summary thead.sc-ir-meal-count-summary th.sc-ir-meal-count-summary{box-sizing:border-box;background:var(--wa-color-surface-default) !important;padding-top:0.5rem !important;padding-bottom:0.5rem !important;border-bottom:var(--wa-border-style) var(--wa-border-width-s) var(--wa-color-neutral-border-normal) !important;color:var(--wa-color-text-normal)}.empty-row.sc-ir-meal-count-summary{height:50vh !important;text-align:center;color:var(--wa-color-gray-60)}.sortable.sc-ir-meal-count-summary,.ir-table-row.sc-ir-meal-count-summary{transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.sortable.sc-ir-meal-count-summary{text-transform:capitalize;cursor:pointer}.table.sc-ir-meal-count-summary thead.sc-ir-meal-count-summary th.sortable.sc-ir-meal-count-summary{transition-property:background, border, box-shadow, color;transition-duration:var(--wa-transition-fast);transition-timing-function:var(--wa-transition-easing)}.table.sc-ir-meal-count-summary thead.sc-ir-meal-count-summary th.sortable.sc-ir-meal-count-summary:hover{color:var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));background-color:var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)) !important}.table.sc-ir-meal-count-summary thead.sc-ir-meal-count-summary th.sortable.sc-ir-meal-count-summary:active{color:var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));background-color:color-mix(in oklab, var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)), var(--wa-color-mix-active)) !important}.sortable.sc-ir-meal-count-summary:active{color:#212529;background-color:#e2e8f0;border-color:#d3d9df}.sortable.sc-ir-meal-count-summary svg.sc-ir-meal-count-summary{color:var(--wa-color-brand-fill-loud)}.ir-table-row.sc-ir-meal-count-summary:hover td.sc-ir-meal-count-summary{background:var(--wa-color-neutral-fill-quiet, #f1f2f3) !important}.--clickable.ir-table-row.sc-ir-meal-count-summary:hover td.sc-ir-meal-count-summary{background-color:var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)) !important}.--clickable.ir-table-row.sc-ir-meal-count-summary:active td.sc-ir-meal-count-summary{background-color:color-mix(in oklab, var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)), var(--wa-color-mix-active)) !important}.selected.sc-ir-meal-count-summary td.sc-ir-meal-count-summary{background:var(--wa-color-brand-fill-quiet) !important;border-color:var(--wa-color-neutral-border-quiet) !important;color:var(--gray-dark) !important;transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.selected.ir-table-row.sc-ir-meal-count-summary:hover td.sc-ir-meal-count-summary{background-color:color-mix(in oklab, var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal)), var(--wa-color-mix-hover)) !important}.selected.ir-table-row.sc-ir-meal-count-summary:active td.sc-ir-meal-count-summary{background-color:color-mix(in oklab, var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal)), var(--wa-color-mix-active)) !important}.data-table.sc-ir-meal-count-summary .empty-row.sc-ir-meal-count-summary{height:50vh !important;text-align:center;color:var(--wa-color-gray-60)}.data-table--pagination.sc-ir-meal-count-summary{padding:0.5rem 1rem;background:var(--wa-color-surface-default);border-top:1px solid var(--wa-color-neutral-90)}.sticky-column.sc-ir-meal-count-summary{position:sticky !important;inset-inline-end:0;background-color:var(--wa-color-surface-default, white)}.sc-ir-meal-count-summary-h{display:flex;flex-direction:column;overflow:hidden;min-height:200px}.meal-count__table.sc-ir-meal-count-summary{width:100%;min-width:560px;table-layout:fixed;font-size:var(--wa-font-size-m)}.meal-count__col--date.sc-ir-meal-count-summary{width:140px}.meal-count__col--num.sc-ir-meal-count-summary{width:70px}.meal-count__col--flex.sc-ir-meal-count-summary{width:100%}.meal-count__table.sc-ir-meal-count-summary thead.sc-ir-meal-count-summary tr.sc-ir-meal-count-summary:first-child th.sc-ir-meal-count-summary:last-child{text-align:start !important}.meal-count__table.sc-ir-meal-count-summary thead.sc-ir-meal-count-summary tr.sc-ir-meal-count-summary:first-child th.sc-ir-meal-count-summary:last-child .meal-count__group-title.sc-ir-meal-count-summary{width:120px;justify-content:center}@media (min-width: 1024px){.meal-count__col--num.sc-ir-meal-count-summary{width:90px}.meal-count__table.sc-ir-meal-count-summary thead.sc-ir-meal-count-summary tr.sc-ir-meal-count-summary:first-child th.sc-ir-meal-count-summary:last-child .meal-count__group-title.sc-ir-meal-count-summary{width:180px}}@media (min-width: 1280px){.meal-count__col--num.sc-ir-meal-count-summary{width:120px}.meal-count__table.sc-ir-meal-count-summary thead.sc-ir-meal-count-summary tr.sc-ir-meal-count-summary:first-child th.sc-ir-meal-count-summary:last-child .meal-count__group-title.sc-ir-meal-count-summary{width:200px}}.meal-count__group-header.sc-ir-meal-count-summary{text-align:center !important;font-weight:var(--wa-font-weight-bold, 700);letter-spacing:0.02em;color:var(--wa-color-text-normal, #0f172a)}.meal-count__group-title.sc-ir-meal-count-summary{display:inline-flex;align-items:center;gap:0.4rem}.meal-count__sub-header.sc-ir-meal-count-summary{font-weight:var(--wa-font-weight-semibold, 600);text-transform:uppercase;letter-spacing:0.04em;color:var(--wa-color-text-quiet, #64748b)}.meal-count__subhead--ch.sc-ir-meal-count-summary{color:var(--wa-color-text-quiet)}.meal-count__table.sc-ir-meal-count-summary td.meal-count__cell--ad.sc-ir-meal-count-summary,.meal-count__table.sc-ir-meal-count-summary thead.sc-ir-meal-count-summary th.meal-count__subhead--ad.sc-ir-meal-count-summary{text-align:end !important;padding-inline:0.4rem 0.2rem !important;font-weight:600}.meal-count__table.sc-ir-meal-count-summary td.meal-count__cell--ch.sc-ir-meal-count-summary,.meal-count__table.sc-ir-meal-count-summary thead.sc-ir-meal-count-summary th.meal-count__subhead--ch.sc-ir-meal-count-summary{text-align:start !important;padding-inline:0.2rem 0.4rem !important}.meal-count__table.sc-ir-meal-count-summary td.meal-count__cell--ad.sc-ir-meal-count-summary,.meal-count__table.sc-ir-meal-count-summary thead.sc-ir-meal-count-summary th.meal-count__subhead--ad.sc-ir-meal-count-summary{border-inline-start:1px solid var(--wa-color-neutral-border-quiet, #eef1f5)}.meal-count__date.sc-ir-meal-count-summary{font-weight:var(--wa-font-weight-medium, 500);color:var(--wa-color-text-normal, #0f172a);white-space:nowrap}.meal-count__cell.sc-ir-meal-count-summary{font-variant-numeric:tabular-nums}.meal-count__cell--primary.sc-ir-meal-count-summary{font-weight:var(--wa-font-weight-bold, 700);color:var(--wa-color-brand-fill-loud)}.meal-count__cell--muted.sc-ir-meal-count-summary{color:var(--wa-color-text-quiet, #64748b)}.meal-count__total-row.sc-ir-meal-count-summary td.sc-ir-meal-count-summary{background:var(--wa-color-neutral-fill-quiet, #f1f5f9) !important;border-top:1px solid var(--wa-color-surface-border, #e2e8f0);border-bottom:0 !important;padding:var(--ir-cell-padding) !important;font-variant-numeric:tabular-nums}.meal-count__total-label.sc-ir-meal-count-summary{font-weight:var(--wa-font-weight-bold, 700);letter-spacing:0.03em;color:var(--wa-color-text-quiet, #64748b)}.meal-count__total-value.sc-ir-meal-count-summary{font-weight:var(--wa-font-weight-bold, 700);color:var(--wa-color-brand-fill-loud)}.meal-count__total-muted.sc-ir-meal-count-summary{color:var(--wa-color-text-quiet, #64748b)}.meal-count__empty.sc-ir-meal-count-summary{display:flex;flex:1;flex-direction:column;align-items:center;justify-content:center;min-height:200px}`;

const IrMealCountSummary = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    mealCountSummary = [];
    columnHelper = useTable.createColumnHelper();
    mealMeta = {
        breakfast: { label: t.t('Lcz_Breakfast', { fallback: 'Breakfast' }), icon: 'mug-saucer', color: 'var(--wa-color-brand-fill-loud)' },
        lunch: { label: t.t('Lcz_Lunch', { fallback: 'Lunch' }), icon: 'utensils', color: 'var(--wa-color-success-fill-loud)' },
        dinner: { label: t.t('Lcz_Dinner', { fallback: 'Dinner' }), icon: 'moon', color: 'var(--wa-color-warning-fill-loud)' },
    };
    renderMealHeader = (key) => {
        const m = this.mealMeta[key];
        return (index.h("span", { class: "meal-count__group-title" }, index.h("wa-icon", { name: m.icon, class: "meal-count__group-icon", style: { color: m.color } }), index.h("span", null, m.label)));
    };
    columns = [
        this.columnHelper.accessor('Date', {
            header: t.t('Lcz_DateLabel', { fallback: 'Date' }),
            cell: info => index.h("span", { class: "meal-count__date" }, irDate.formatDate(info.getValue(), 'ddd, MMM DD')),
        }),
        this.columnHelper.group({
            id: 'breakfast',
            header: () => this.renderMealHeader('breakfast'),
            columns: [
                this.columnHelper.accessor('Breakfast_Ad', { header: t.t('Lcz_Ad', { fallback: 'Ad' }), cell: info => number.formatCount(info.getValue()) }),
                this.columnHelper.accessor('Breakfast_Ch', { header: t.t('Lcz_Ch', { fallback: 'Ch' }), cell: info => number.formatCount(info.getValue()) }),
            ],
        }),
        this.columnHelper.group({
            id: 'lunch',
            header: () => this.renderMealHeader('lunch'),
            columns: [
                this.columnHelper.accessor('Lunch_Ad', { header: t.t('Lcz_Ad', { fallback: 'Ad' }), cell: info => number.formatCount(info.getValue()) }),
                this.columnHelper.accessor('Lunch_Ch', { header: t.t('Lcz_Ch', { fallback: 'Ch' }), cell: info => number.formatCount(info.getValue()) }),
            ],
        }),
        this.columnHelper.group({
            id: 'dinner',
            header: () => this.renderMealHeader('dinner'),
            columns: [
                this.columnHelper.accessor('Dinner_Ad', { header: t.t('Lcz_Ad', { fallback: 'Ad' }), cell: info => number.formatCount(info.getValue()) }),
                this.columnHelper.accessor('Dinner_Ch', { header: t.t('Lcz_Ch', { fallback: 'Ch' }), cell: info => number.formatCount(info.getValue()) }),
            ],
        }),
    ];
    isAdultCol = (id) => id.endsWith('_Ad');
    isChildCol = (id) => id.endsWith('_Ch');
    render() {
        const list = this.mealCountSummary ?? [];
        if (list.length === 0) {
            return (index.h(index.Host, null, index.h("div", { class: "meal-count__empty" }, index.h("ir-empty-state", { message: t.t('Lcz_NoSummaryDataAvailable', { fallback: 'No summary data available for the current filters.' }) }))));
        }
        const table = useTable.useTable({
            data: list,
            columns: this.columns,
            getCoreRowModel: useTable.getCoreRowModel(),
        });
        const headerGroups = table.getHeaderGroups();
        const depth = headerGroups.length;
        const totals = {
            Breakfast_Ad: list.reduce((s, d) => s + (d.Breakfast_Ad || 0), 0),
            Breakfast_Ch: list.reduce((s, d) => s + (d.Breakfast_Ch || 0), 0),
            Lunch_Ad: list.reduce((s, d) => s + (d.Lunch_Ad || 0), 0),
            Lunch_Ch: list.reduce((s, d) => s + (d.Lunch_Ch || 0), 0),
            Dinner_Ad: list.reduce((s, d) => s + (d.Dinner_Ad || 0), 0),
            Dinner_Ch: list.reduce((s, d) => s + (d.Dinner_Ch || 0), 0),
        };
        const dataCellClass = (id) => ({
            'meal-count__cell': true,
            'meal-count__cell--ad': this.isAdultCol(id),
            'meal-count__cell--ch': this.isChildCol(id),
            'meal-count__cell--primary': this.isAdultCol(id),
            'meal-count__cell--muted': this.isChildCol(id),
        });
        return (index.h(index.Host, null, index.h("div", { class: "table--container" }, index.h("table", { class: "table data-table meal-count__table mb-0" }, index.h("colgroup", null, index.h("col", { class: "meal-count__col--date" }), index.h("col", { class: "meal-count__col--num", span: 5 }), index.h("col", { class: "meal-count__col--flex" })), index.h("thead", null, headerGroups.map((headerGroup, groupIndex) => (index.h("tr", { key: headerGroup.id }, groupIndex === 0 && index.h("th", null), headerGroup.headers.map(header => {
            if (header.isPlaceholder)
                return null;
            const isLeaf = header.subHeaders.length === 0;
            const rowSpan = isLeaf ? depth - groupIndex : 1;
            const isGroupHeader = !isLeaf;
            const id = header.column.id;
            return (index.h("th", { key: header.id, colSpan: header.colSpan, rowSpan: rowSpan, class: {
                    'cell--align-start': id === 'Date',
                    'meal-count__group-header': isGroupHeader,
                    'meal-count__sub-header': isLeaf && id !== 'Date',
                    'meal-count__subhead--ad': this.isAdultCol(id),
                    'meal-count__subhead--ch': this.isChildCol(id),
                } }, useTable.flexRender(header.column.columnDef.header, header.getContext())));
        }))))), index.h("tbody", null, table.getRowModel().rows.map(row => (index.h("tr", { key: row.id, class: "ir-table-row" }, row.getVisibleCells().map(cell => (index.h("td", { key: cell.id, class: cell.column.id === 'Date' ? { 'cell--align-start': true, 'meal-count__cell': true } : dataCellClass(cell.column.id) }, useTable.flexRender(cell.column.columnDef.cell, cell.getContext())))))))), index.h("tfoot", null, index.h("tr", { class: "meal-count__total-row" }, index.h("td", { class: "cell--align-start meal-count__total-label" }, t.t('Lcz_Total', { fallback: 'Total' })), index.h("td", { class: "meal-count__cell--ad meal-count__total-value" }, number.formatCount(totals.Breakfast_Ad)), index.h("td", { class: "meal-count__cell--ch meal-count__total-muted" }, number.formatCount(totals.Breakfast_Ch)), index.h("td", { class: "meal-count__cell--ad meal-count__total-value" }, number.formatCount(totals.Lunch_Ad)), index.h("td", { class: "meal-count__cell--ch meal-count__total-muted" }, number.formatCount(totals.Lunch_Ch)), index.h("td", { class: "meal-count__cell--ad meal-count__total-value" }, number.formatCount(totals.Dinner_Ad)), index.h("td", { class: "meal-count__cell--ch meal-count__total-muted" }, number.formatCount(totals.Dinner_Ch))))))));
    }
};
IrMealCountSummary.style = irMealCountSummaryCss();

const irMealGuestListCss = () => `.sc-ir-meal-guest-list-h{--ir-cell-padding:0.5rem 1rem}.table--container.sc-ir-meal-guest-list{overflow-x:auto}.table--container.sc-ir-meal-guest-list,.data-table.sc-ir-meal-guest-list{height:100%}.ir-table-row.sc-ir-meal-guest-list td.sc-ir-meal-guest-list{padding:var(--ir-cell-padding) !important;text-align:start;z-index:2;background-color:var(--wa-color-surface-default);white-space:nowrap;color:var(--wa-color-text-normal);box-sizing:border-box;transition-duration:var(--wa-transition-fast)}.table.sc-ir-meal-guest-list td.sc-ir-meal-guest-list{border-top:0;border-bottom:1px solid var(--wa-color-neutral-border-quiet, #abaeb9);transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.table.sc-ir-meal-guest-list tbody.sc-ir-meal-guest-list tr.sc-ir-meal-guest-list:last-child>td.sc-ir-meal-guest-list{border-bottom:0 !important}.cell--align-start.sc-ir-meal-guest-list{text-align:start !important}.cell--align-center.sc-ir-meal-guest-list{text-align:center !important}.cell--align-end.sc-ir-meal-guest-list{text-align:end !important}.table.sc-ir-meal-guest-list thead.sc-ir-meal-guest-list th.sc-ir-meal-guest-list{border:none !important;background:color-mix(in oklab, var(--wa-color-neutral-fill-quiet, #f1f2f3) 60%, transparent);color:var(--wa-color-neutral-on-quiet);padding:0.5rem 1rem !important;text-align:start}.data-table.sc-ir-meal-guest-list thead.sc-ir-meal-guest-list th.sc-ir-meal-guest-list{box-sizing:border-box;background:var(--wa-color-surface-default) !important;padding-top:0.5rem !important;padding-bottom:0.5rem !important;border-bottom:var(--wa-border-style) var(--wa-border-width-s) var(--wa-color-neutral-border-normal) !important;color:var(--wa-color-text-normal)}.empty-row.sc-ir-meal-guest-list{height:50vh !important;text-align:center;color:var(--wa-color-gray-60)}.sortable.sc-ir-meal-guest-list,.ir-table-row.sc-ir-meal-guest-list{transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.sortable.sc-ir-meal-guest-list{text-transform:capitalize;cursor:pointer}.table.sc-ir-meal-guest-list thead.sc-ir-meal-guest-list th.sortable.sc-ir-meal-guest-list{transition-property:background, border, box-shadow, color;transition-duration:var(--wa-transition-fast);transition-timing-function:var(--wa-transition-easing)}.table.sc-ir-meal-guest-list thead.sc-ir-meal-guest-list th.sortable.sc-ir-meal-guest-list:hover{color:var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));background-color:var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)) !important}.table.sc-ir-meal-guest-list thead.sc-ir-meal-guest-list th.sortable.sc-ir-meal-guest-list:active{color:var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));background-color:color-mix(in oklab, var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)), var(--wa-color-mix-active)) !important}.sortable.sc-ir-meal-guest-list:active{color:#212529;background-color:#e2e8f0;border-color:#d3d9df}.sortable.sc-ir-meal-guest-list svg.sc-ir-meal-guest-list{color:var(--wa-color-brand-fill-loud)}.ir-table-row.sc-ir-meal-guest-list:hover td.sc-ir-meal-guest-list{background:var(--wa-color-neutral-fill-quiet, #f1f2f3) !important}.--clickable.ir-table-row.sc-ir-meal-guest-list:hover td.sc-ir-meal-guest-list{background-color:var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)) !important}.--clickable.ir-table-row.sc-ir-meal-guest-list:active td.sc-ir-meal-guest-list{background-color:color-mix(in oklab, var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)), var(--wa-color-mix-active)) !important}.selected.sc-ir-meal-guest-list td.sc-ir-meal-guest-list{background:var(--wa-color-brand-fill-quiet) !important;border-color:var(--wa-color-neutral-border-quiet) !important;color:var(--gray-dark) !important;transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.selected.ir-table-row.sc-ir-meal-guest-list:hover td.sc-ir-meal-guest-list{background-color:color-mix(in oklab, var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal)), var(--wa-color-mix-hover)) !important}.selected.ir-table-row.sc-ir-meal-guest-list:active td.sc-ir-meal-guest-list{background-color:color-mix(in oklab, var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal)), var(--wa-color-mix-active)) !important}.data-table.sc-ir-meal-guest-list .empty-row.sc-ir-meal-guest-list{height:50vh !important;text-align:center;color:var(--wa-color-gray-60)}.data-table--pagination.sc-ir-meal-guest-list{padding:0.5rem 1rem;background:var(--wa-color-surface-default);border-top:1px solid var(--wa-color-neutral-90)}.sticky-column.sc-ir-meal-guest-list{position:sticky !important;inset-inline-end:0;background-color:var(--wa-color-surface-default, white)}.sc-ir-meal-guest-list-h{display:flex;flex-direction:column;overflow:hidden;min-height:200px}.data-table.sc-ir-meal-guest-list{font-size:var(--wa-font-size-m)}.meal-guest-list__cell--ad.sc-ir-meal-guest-list{text-align:end !important;padding-inline:0.4rem 0.2rem !important;font-weight:600;text-transform:uppercase;letter-spacing:0.04em}.meal-guest-list__cell--ch.sc-ir-meal-guest-list{text-align:start !important;padding-inline:0.4rem 0.2rem !important;color:var(--wa-color-text-quiet);text-transform:uppercase;letter-spacing:0.04em}.meal-guest-list__cell--ch.--total.sc-ir-meal-guest-list{color:var(--wa-color-text-quiet)}.meal-guest-list__th.sc-ir-meal-guest-list{display:inline-flex;align-items:center;gap:0.35rem;font-weight:var(--wa-font-weight-semibold, 600);letter-spacing:0.02em;text-transform:uppercase}.meal-guest-list__th--center.sc-ir-meal-guest-list{justify-content:center;width:100%}.meal-guest-list__sort.sc-ir-meal-guest-list{opacity:0.35;transition:opacity var(--wa-transition-fast, 150ms) var(--wa-transition-easing, ease)}.meal-guest-list__sort--active.sc-ir-meal-guest-list{opacity:1;color:var(--wa-color-brand-fill-loud)}.table.sc-ir-meal-guest-list thead.sc-ir-meal-guest-list th.sortable.sc-ir-meal-guest-list:hover .meal-guest-list__sort.sc-ir-meal-guest-list{opacity:0.7}.meal-guest-list__unit.sc-ir-meal-guest-list{font-weight:var(--wa-font-weight-bold, 700);color:var(--wa-color-text-normal, #0f172a)}.meal-guest-list__guest.sc-ir-meal-guest-list{display:flex;align-items:center;gap:var(--wa-space-xs, 0.5rem);color:var(--wa-color-text-normal, #0f172a)}.meal-guest-list__muted.sc-ir-meal-guest-list{color:var(--wa-color-text-quiet, #64748b)}.meal-guest-list__arr.sc-ir-meal-guest-list{--wa-tag-padding:0 0.3rem}.cell--align-center.sc-ir-meal-guest-list{padding-inline:0.45rem !important}.meal-guest-list__total-row.sc-ir-meal-guest-list td.sc-ir-meal-guest-list{background:var(--wa-color-neutral-fill-quiet, #f1f5f9) !important;border-top:1px solid var(--wa-color-surface-border, #e2e8f0);border-bottom:0 !important}.meal-guest-list__total-label.sc-ir-meal-guest-list{text-align:end;font-weight:var(--wa-font-weight-bold, 700);letter-spacing:0.03em;color:var(--wa-color-text-quiet, #64748b)}.meal-guest-list__total-value.sc-ir-meal-guest-list{font-weight:var(--wa-font-weight-bold, 700);color:var(--wa-color-brand-fill-loud)}.meal-guest-list__total-meta.sc-ir-meal-guest-list{color:var(--wa-color-text-quiet, #64748b)}.meal-guest-list__empty.sc-ir-meal-guest-list{display:flex;flex:1;flex-direction:column;align-items:center;justify-content:center;min-height:200px}@media (min-width: 1280px){.cell__rate-plan.sc-ir-meal-guest-list{width:35% !important}}`;

const IrMealGuestList = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    guestList = [];
    tableState = {};
    columnHelper = useTable.createColumnHelper();
    columns = [
        this.columnHelper.accessor(row => row.unit.name, {
            id: 'unit',
            header: t.t('Lcz_Unit', { fallback: 'Unit' }),
            enableSorting: false,
            cell: info => index.h("span", { class: "meal-guest-list__unit" }, info.getValue()),
        }),
        this.columnHelper.accessor(row => `${row.guest.first_name} ${row.guest.last_name}`.trim(), {
            id: 'guest',
            header: t.t('Lcz_GuestName', { fallback: 'Guest name' }),
            enableSorting: false,
            cell: info => (index.h("div", { class: "meal-guest-list__guest" }, index.h("span", null, info.getValue()), info.row.original.is_arriving_today && (index.h("wa-badge", { variant: "brand", appearance: "filled", pill: true }, t.t('Lcz_ArrivingToday', { fallback: 'Arriving today' }))))),
        }),
        this.columnHelper.accessor(row => `${row.occupancy.adult_nbr} - ${row.occupancy.children_nbr}`, {
            id: 'occupancy',
            header: () => (index.h("span", null, index.h("span", { class: "meal-guest-list__cell--ad" }, t.t('Lcz_Ad', { fallback: 'Ad' })), index.h("span", { class: "meal-guest-list__cell--ch" }, t.t('Lcz_Ch', { fallback: 'Ch' })))),
            enableSorting: false,
            cell: info => {
                const [ad, ch] = info.getValue().split(' - ');
                return (index.h("span", null, index.h("span", { class: "meal-guest-list__cell--ad" }, number.formatCount(Number(ad))), index.h("span", { class: "meal-guest-list__cell--ch" }, number.formatCount(Number(ch)))));
            },
        }),
        this.columnHelper.accessor(row => row.source?.Label ?? '', {
            id: 'source',
            header: t.t('Lcz_Source', { fallback: 'Source' }),
            enableSorting: false,
            cell: info => index.h("span", { class: "meal-guest-list__muted" }, info.getValue()),
        }),
        this.columnHelper.accessor(row => row.rate_plan?.short_name ?? '', {
            id: 'ratePlan',
            header: t.t('Lcz_RatePlan', { fallback: 'Rate plan' }),
            enableSorting: false,
            cell: info => index.h("span", { class: "meal-guest-list__muted" }, info.getValue()),
        }),
    ];
    onTableStateChange = (updater) => {
        const next = typeof updater === 'function' ? updater(this.tableState) : updater;
        if (JSON.stringify(this.tableState) === JSON.stringify(next))
            return;
        this.tableState = next;
    };
    render() {
        const list = this.guestList ?? [];
        if (list.length === 0) {
            return (index.h(index.Host, null, index.h("div", { class: "meal-guest-list__empty" }, index.h("ir-empty-state", { message: t.t('Lcz_NoGuestsFoundForCurrentFilters', { fallback: 'No guests found for the current filters.' }) }))));
        }
        const table = useTable.useTable({
            data: list,
            columns: this.columns,
            state: this.tableState,
            onStateChange: this.onTableStateChange,
            getCoreRowModel: useTable.getCoreRowModel(),
            // getSortedRowModel: getSortedRowModel(),
        });
        const totalAdults = list.reduce((sum, item) => sum + (item.occupancy?.adult_nbr || 0), 0);
        const totalChildren = list.reduce((sum, item) => sum + (item.occupancy?.children_nbr || 0), 0);
        const isCentered = (id) => id === 'occupancy';
        return (index.h(index.Host, null, index.h("div", { class: "table--container" }, index.h("table", { class: "table data-table  mb-0" }, index.h("thead", null, table.getHeaderGroups().map(headerGroup => (index.h("tr", { key: headerGroup.id }, headerGroup.headers.map(header => {
            const canSort = header.column.getCanSort();
            return (index.h("th", { key: header.id, class: { 'sortable': canSort, 'cell__rate-plan': header.id === 'ratePlan', 'cell--align-center': isCentered(header.column.id) }, onClick: canSort ? header.column.getToggleSortingHandler() : undefined }, index.h("div", { class: { 'meal-guest-list__th': false, 'meal-guest-list__th--center': isCentered(header.column.id) } }, index.h("span", null, useTable.flexRender(header.column.columnDef.header, header.getContext())))));
        }))))), index.h("tbody", null, table.getRowModel().rows.map(row => (index.h("tr", { key: row.id, class: "ir-table-row" }, row.getVisibleCells().map(cell => (index.h("td", { key: cell.id, class: { 'cell--align-center': isCentered(cell.column.id) } }, useTable.flexRender(cell.column.columnDef.cell, cell.getContext())))))))), index.h("tfoot", null, index.h("tr", { class: "meal-guest-list__total-row" }, index.h("td", null), index.h("td", { class: "meal-guest-list__total-label" }, t.t('Lcz_Total', { fallback: 'Total' })), index.h("td", { class: "meal-guest-list__total-value " }, index.h("span", null, index.h("span", { class: "meal-guest-list__cell--ad --total" }, number.formatCount(totalAdults)), index.h("span", { class: "meal-guest-list__cell--ch --total" }, number.formatCount(totalChildren)))), index.h("td", { colSpan: 2, class: "meal-guest-list__total-meta" })))))));
    }
};
IrMealGuestList.style = irMealGuestListCss();

const irMealReportFiltersCss = () => `.sc-ir-meal-report-filters-h{display:block}.ir-meal-report-filters__warning.sc-ir-meal-report-filters{padding:var(--wa-space-xs);border:1px solid var(--wa-color-warning-200);border-radius:var(--wa-border-radius-m);background:var(--wa-color-warning-50);color:var(--wa-color-warning-700);font-size:var(--wa-font-size-x-small)}`;

const IrMealReportFilters = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.reportTypeChange = index.createEvent(this, "reportTypeChange", 7);
        this.dateChange = index.createEvent(this, "dateChange", 7);
        this.mealTypeChange = index.createEvent(this, "mealTypeChange", 7);
        this.filterApply = index.createEvent(this, "filterApply", 7);
        this.filterReset = index.createEvent(this, "filterReset", 7);
        this.presetDate = index.createEvent(this, "presetDate", 7);
    }
    reportType = 'GUEST_LIST';
    fromDate;
    toDate;
    mealType = null;
    setupEntries;
    isLoading = false;
    reportTypeChange;
    dateChange;
    mealTypeChange;
    filterApply;
    filterReset;
    presetDate;
    render() {
        const mealTypes = this.setupEntries?.meal_type || [];
        const todayDate = moment.hooks().format('YYYY-MM-DD');
        const tomorrowDate = moment.hooks().add(1, 'day').format('YYYY-MM-DD');
        // Reflect which preset (Today/Tomorrow) is currently active based on the selected fromDate.
        const selectedPreset = this.fromDate === todayDate ? 'today' : this.fromDate === tomorrowDate ? 'tomorrow' : '';
        return (index.h("ir-filter-card", { key: '3456d828aca48405bcc94cb23dfafc33e8a67efa' }, index.h("wa-radio-group", { key: '114873db7b21e386485d9c25cbc4ec166b79aec0', label: t.t('Lcz_ReportType', { fallback: 'Report type' }), size: "s", orientation: "horizontal", value: this.reportType, onchange: e => {
                this.reportTypeChange.emit(e.target.value);
            } }, index.h("wa-radio", { key: '44be84cd4a45368d554b15f78dc454b6c80939e9', style: { flex: '1' }, appearance: "button", value: "GUEST_LIST" }, t.t('Lcz_GuestList', { fallback: 'Guest list' })), index.h("wa-radio", { key: '9f8c00fea4e4cc9691541fe36bc2e00cb7353b55', style: { flex: '1' }, appearance: "button", value: "MEAL_COUNT" }, t.t('Lcz_MealCount', { fallback: 'Meal count' }))), this.reportType === 'GUEST_LIST' ? (index.h("wa-radio-group", { label: t.t('Lcz_StayDate', { fallback: 'Stay date' }), size: "s", orientation: "horizontal", value: selectedPreset, onchange: e => {
                this.presetDate.emit(e.target.value);
            } }, index.h("wa-radio", { style: { flex: '1' }, appearance: "button", value: "today" }, t.t('Lcz_Today', { fallback: 'Today' })), index.h("wa-radio", { style: { flex: '1' }, appearance: "button", value: "tomorrow" }, t.t('Lcz_Tomorrow', { fallback: 'Tomorrow' })))) : (index.h("div", null, index.h("ir-date-range-filter", { label: t.t('Lcz_StayDate', { fallback: 'Stay date' }), fromDate: this.fromDate, showQuickActions: false, toDate: this.toDate, minDate: moment.hooks().format('YYYY-MM-DD'), maxDate: moment.hooks().add(14, 'days').format('YYYY-MM-DD'), onDatesChanged: e => {
                const { from, to } = e.detail;
                this.dateChange.emit({
                    from,
                    to,
                });
            }, withClear: false, selectionMode: "auto" }))), this.reportType === 'GUEST_LIST' &&
            (mealTypes.length > 0 ? (index.h("wa-radio-group", { defaultValue: this.mealType, label: t.t('Lcz_MealType', { fallback: 'Meal type' }), size: "s", orientation: "horizontal", value: this.mealType, style: { width: '100%' }, onchange: e => {
                    this.mealTypeChange.emit(e.target.value);
                } }, mealTypes.map(type => (index.h("wa-radio", { style: { flex: '1' }, appearance: "button", value: type.CODE_NAME }, utils.getSetupEntryLabel(type)))))) : (index.h("div", { class: "ir-meal-report-filters__warning" }, t.t('Lcz_NoMealTypesFound', { fallback: 'No meal types found.' })))), index.h("div", { key: 'e4ce1c9a310aa798bfa119db01ae21639b823a43', slot: "footer" }, index.h("ir-custom-button", { key: '35aa87d97bc86f8c5050dc0898dd1e581f698d7f', type: "button", size: "s", variant: "neutral", appearance: "filled", onClickHandler: (e) => {
                const ev = e.detail;
                if (ev && typeof ev.preventDefault === 'function') {
                    ev.preventDefault();
                    ev.stopPropagation();
                }
                this.filterReset.emit();
            } }, t.t('Lcz_Reset', { fallback: 'Reset' })), index.h("ir-custom-button", { key: '2159260c0b03efe50470da8314fc3e0a4de98e62', type: "button", size: "s", variant: "brand", loading: this.isLoading, onClickHandler: (e) => {
                const ev = e.detail;
                if (ev && typeof ev.preventDefault === 'function') {
                    ev.preventDefault();
                    ev.stopPropagation();
                }
                this.filterApply.emit();
            } }, t.t('Lcz_Apply', { fallback: 'Apply' })))));
    }
};
IrMealReportFilters.style = irMealReportFiltersCss();

exports.ir_meal_count_summary = IrMealCountSummary;
exports.ir_meal_guest_list = IrMealGuestList;
exports.ir_meal_report_filters = IrMealReportFilters;
