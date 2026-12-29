import { EventEmitter } from '../../../../stencil-public-runtime';
import { type City } from "../../../../services/countries/index";
import { type TableView } from '../../searchable-table';
export declare class IrCountryCitiesTable {
    cities: City[];
    /** Shown for the cities that follow their country's offset. */
    countryGmtOffset: number | null;
    /** The offsets a city can have of its own. */
    gmtOffsets: number[];
    view: TableView;
    createCity: EventEmitter<void>;
    editCity: EventEmitter<City>;
    removeCity: EventEmitter<City>;
    /** A city edited in the table itself, with the change applied. */
    cityChange: EventEmitter<City>;
    private columnHelper;
    /** The city's own offset, else its country's. Undefined while the country has none yet. */
    private getOffset;
    private renderNameCell;
    private renderPermalinkCell;
    private renderCoordinateCell;
    /** Built on render so the headers follow a language switch. */
    private get columns();
    render(): any;
}
