import { EventEmitter } from '../../../../stencil-public-runtime';
import { type Marketplace } from "../../../../services/countries/index";
/** Links the country to a marketplace: an existing one, or a new one created from its name. */
export declare class IrMarketplaceLinkDialog {
    open: boolean;
    /** Marketplaces the country is not linked to yet. */
    available: Marketplace[];
    selection: string;
    name: string;
    /** The name of the marketplace to link. Whoever listens decides whether it already exists. */
    marketplaceChosen: EventEmitter<string>;
    marketplaceDialogClose: EventEmitter<void>;
    private formId;
    handleOpenChange(): void;
    private submit;
    render(): any;
}
