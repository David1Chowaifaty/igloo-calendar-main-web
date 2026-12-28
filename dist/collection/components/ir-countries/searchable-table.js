import { h } from "@stencil/core";
import { getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, } from "@tanstack/table-core";
import { t } from "../../services/locale/t";
import { flexRender, useTable } from "../../utils/useTable";
import { handleGridFocus, handleGridKeyDown, observeGrid } from "../ui/ir-editable-cell/grid-navigation";
/** Id of the buttons column, which stays visible when the table scrolls sideways. */
export const ACTIONS_COLUMN = 'actions';
const PAGE_SIZES = [20, 50, 100];
export const INITIAL_TABLE_VIEW = { search: '', sorting: [], pagination: { pageIndex: 0, pageSize: PAGE_SIZES[0] } };
/** Column option for cells whose text sorts wrongly, such as "GMT+10" before "GMT+2". */
export const sortByNumber = (getNumber) => (a, b) => getNumber(a.original) - getNumber(b.original);
const sortByText = (a, b, columnId) => String(a.getValue(columnId)).localeCompare(String(b.getValue(columnId)), undefined, { sensitivity: 'base' });
const ARIA_SORT = { asc: 'ascending', desc: 'descending' };
const SORT_ICONS = { asc: 'arrow-up', desc: 'arrow-down' };
function renderHeader(header) {
    const label = flexRender(header.column.columnDef.header, header.getContext());
    if (!header.column.getCanSort()) {
        return (h("th", { key: header.id, scope: "col", class: { 'sticky-column': header.column.id === ACTIONS_COLUMN } }, label));
    }
    const direction = header.column.getIsSorted();
    return (h("th", { key: header.id, scope: "col", class: "sortable", "aria-sort": direction ? ARIA_SORT[direction] : 'none', onClick: header.column.getToggleSortingHandler() }, h("button", { type: "button", class: { 'searchable-table__sort': true, 'searchable-table__sort--idle': !direction } }, h("span", null, label), h("wa-icon", { name: direction ? SORT_ICONS[direction] : 'arrows-up-down', "aria-hidden": "true" }))));
}
/** Table shared by the countries and cities lists. The host must include `searchable-table.css` and `common/table.css`. */
export const SearchableTable = ({ rows, columns, view, onViewChange, searchLabel, recordLabel, emptyMessage, emptyIcon, fill, action, }) => {
    const search = view.search.trim();
    const { pageSize } = view.pagination;
    const changeView = (changes) => onViewChange({ ...view, pagination: { pageSize, pageIndex: 0 }, ...changes });
    const table = useTable({
        data: rows,
        columns,
        state: { globalFilter: search, sorting: view.sorting, pagination: view.pagination },
        // Sorting is the only state the table changes itself.
        onStateChange: state => changeView({ sorting: state.sorting }),
        getRowId: row => String(row.id),
        globalFilterFn: 'includesString',
        // The default inspects the first row only, and would skip a column that happens to be blank there.
        getColumnCanGlobalFilter: () => true,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        autoResetPageIndex: false,
        enableMultiSort: false,
        sortDescFirst: false,
        defaultColumn: { sortingFn: sortByText, sortUndefined: 'last' },
    });
    const total = table.getFilteredRowModel().rows.length;
    // Removing the last row of the last page would otherwise leave an empty page.
    const pageIndex = Math.min(view.pagination.pageIndex, Math.max(table.getPageCount() - 1, 0));
    if (pageIndex !== view.pagination.pageIndex) {
        table.setOptions(options => ({ ...options, state: { ...options.state, pagination: { pageSize, pageIndex } } }));
    }
    const visibleRows = table.getRowModel().rows;
    const handlePagination = (event, pagination) => {
        event.stopImmediatePropagation();
        event.stopPropagation();
        event.currentTarget.parentElement.querySelector('.table--container').scrollTop = 0;
        changeView({ pagination });
    };
    return (h("div", { class: { 'searchable-table--fill': fill } }, rows.length > 0 && (h("div", { class: "searchable-table__toolbar" }, h("ir-input", { class: "searchable-table__search", withClear: true, label: searchLabel, placeholder: searchLabel, value: view.search, "onText-change": (e) => changeView({ search: e.detail }) }, h("wa-icon", { slot: "start", name: "magnifying-glass" })), action)), h("div", { class: "table--container" }, h("table", { class: "table data-table", role: rows.length > 0 ? 'grid' : undefined, ref: observeGrid, onFocusin: handleGridFocus, onKeyDown: handleGridKeyDown }, rows.length > 0 && (h("thead", null, table.getHeaderGroups().map(headerGroup => (h("tr", { key: headerGroup.id }, headerGroup.headers.map(renderHeader)))))), h("tbody", null, visibleRows.map(row => (h("tr", { class: "ir-table-row", key: row.id }, row.getVisibleCells().map(cell => (h("td", { key: cell.id, class: { 'sticky-column': cell.column.id === ACTIONS_COLUMN } }, flexRender(cell.column.columnDef.cell, cell.getContext()))))))), visibleRows.length === 0 && (h("tr", { class: "empty-row" }, h("td", { colSpan: columns.length }, h("ir-empty-state", { message: search ? t('Lcz_NoResultsForContext', { fallback: 'No results for %1', params: [search] }) : emptyMessage }, h("wa-icon", { slot: "icon", class: "searchable-table__empty-icon", name: search ? 'magnifying-glass' : emptyIcon }), !search && action))))))), total > 0 && (fill || rows.length > PAGE_SIZES[0]) && (h("ir-pagination", { class: "data-table--pagination", total: total, pages: table.getPageCount(), pageSize: pageSize, currentPage: pageIndex + 1, allowPageSizeChange: true, pageSizes: PAGE_SIZES, showing: { from: pageIndex * pageSize + 1, to: pageIndex * pageSize + visibleRows.length }, recordLabel: recordLabel, onPageChange: (e) => handlePagination(e, { pageSize, pageIndex: e.detail.currentPage - 1 }), onPageSizeChange: (e) => handlePagination(e, { pageSize: e.detail.pageSize, pageIndex: 0 }) }))));
};
