import { EventEmitter } from '../../../../../stencil-public-runtime';
import { type Poi } from "../../../../../services/countries/index";
import { type TableView } from '../../../searchable-table';
export declare class IrCityPoisTable {
    pois: Poi[];
    view: TableView;
    createPoi: EventEmitter<void>;
    editPoi: EventEmitter<Poi>;
    removePoi: EventEmitter<Poi>;
    /** A point of interest edited in the table itself, with the change applied. */
    poiChange: EventEmitter<Poi>;
    private columnHelper;
    private getTypes;
    private getTypeChoice;
    private coordinateColumn;
    /** Built on render so the headers follow a language switch. */
    private get columns();
    render(): any;
}
