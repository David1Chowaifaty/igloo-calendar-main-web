import { FunctionalComponent, VNode } from '../../stencil-public-runtime';
import { type ColumnDef, type PaginationState, type Row, type SortingState } from '@tanstack/table-core';
/** What the user has set on a table. Held by the host component, which re-renders on change. */
export interface TableView {
    search: string;
    sorting: SortingState;
    pagination: PaginationState;
}
/** Id of the buttons column, which stays visible when the table scrolls sideways. */
export declare const ACTIONS_COLUMN = "actions";
export declare const INITIAL_TABLE_VIEW: TableView;
/** Column option for cells whose text sorts wrongly, such as "GMT+10" before "GMT+2". */
export declare const sortByNumber: <T>(getNumber: (item: T) => number) => (a: Row<T>, b: Row<T>) => number;
interface SearchableTableProps {
    rows: {
        id?: number;
    }[];
    /** Accessors return the text on screen, so searching matches what the user sees. */
    columns: ColumnDef<any, any>[];
    view: TableView;
    onViewChange: (view: TableView) => void;
    searchLabel: string;
    /** Lowercase plural used by the pagination, e.g. "cities". */
    recordLabel: string;
    /** Shown when there are no rows at all. A search without a match has its own message. */
    emptyMessage?: string;
    /** Icon above the empty message. */
    emptyIcon?: string;
    /** Takes the height its host gives it: the rows scroll under the headers, above page controls that are always there. */
    fill?: boolean;
    /** Button that adds a row. Sits beside the search, or under the empty message. */
    action?: VNode;
}
/** Table shared by the countries and cities lists. The host must include `searchable-table.css` and `common/table.css`. */
export declare const SearchableTable: FunctionalComponent<SearchableTableProps>;
export {};
