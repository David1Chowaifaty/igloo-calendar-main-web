import { EventEmitter } from '../../../stencil-public-runtime';
import { type Country } from "../../../services/countries/index";
import { type TableView } from '../searchable-table';
import type { CountrySetup } from '../types';
/** An edit made in the table itself. Only the changed fields: the row may be older than the country it edits. */
export interface CountryChange {
    id: number;
    changes: Partial<Country>;
}
export declare class IrCountriesTable {
    countries: Country[];
    /** The lists the offset, currency and naming columns pick from. */
    setup: CountrySetup;
    view: TableView;
    editCountry: EventEmitter<Country>;
    countryChange: EventEmitter<CountryChange>;
    private columnHelper;
    private textColumn;
    private renderSelectCell;
    /** Built on render so the headers follow a language switch. */
    private get columns();
    render(): any;
}
