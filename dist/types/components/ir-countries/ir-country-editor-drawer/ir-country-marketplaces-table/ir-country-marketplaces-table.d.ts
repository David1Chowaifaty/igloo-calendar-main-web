import { EventEmitter } from '../../../../stencil-public-runtime';
import { type Marketplace } from "../../../../services/countries/index";
import { type TableView } from '../../searchable-table';
export interface LinkedMarketplace extends Marketplace {
    /** English names of every country linked to it, the edited one included. */
    countryNames: string[];
}
export declare class IrCountryMarketplacesTable {
    marketplaces: LinkedMarketplace[];
    /** Every saved marketplace, linked or not. Their names cannot be given to another one. */
    savedMarketplaces: Marketplace[];
    view: TableView;
    linkMarketplace: EventEmitter<void>;
    unlinkMarketplace: EventEmitter<Marketplace>;
    /** A marketplace renamed in the table itself. */
    marketplaceChange: EventEmitter<Marketplace>;
    private columnHelper;
    private canRename;
    /** Built on render so the headers follow a language switch. */
    private get columns();
    render(): any;
}
