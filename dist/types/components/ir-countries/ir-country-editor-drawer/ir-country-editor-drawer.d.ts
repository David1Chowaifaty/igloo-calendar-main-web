import { EventEmitter } from '../../../stencil-public-runtime';
import { type City, type Country, type Marketplace } from "../../../services/countries/index";
import type { Removal } from '../ir-removal-dialog/ir-removal-dialog';
import type { CountrySetup } from '../types';
/** The country editor. Owns the draft: nothing reaches the page until Save succeeds. */
export declare class IrCountryEditorDrawer {
    el: HTMLIrCountryEditorDrawerElement;
    open: boolean;
    /** The country to edit. Leave empty to create one. */
    country: Country | null;
    setup: CountrySetup;
    /** Every saved country, to show which ones share a marketplace. */
    countries: Country[];
    draft: Country;
    isSaving: boolean;
    /** The city open in the city drawer. */
    editedCity: City | null;
    marketplaces: Marketplace[];
    isLinkingMarketplace: boolean;
    /** The removal waiting for the user's confirmation. */
    removal: Removal | null;
    countrySaved: EventEmitter<Country>;
    countryEditorClose: EventEmitter<void>;
    private countriesService;
    private formId;
    resetDraft(): void;
    /** Refetched on every opening: saving a country can create marketplaces. */
    loadMarketplaces(): Promise<void>;
    private isLinked;
    private linkMarketplace;
    /** The draft's marketplaces with every country linked to them, the draft included. */
    private get linkedMarketplaces();
    private updateDraft;
    private askToRemoveCity;
    private askToUnlinkMarketplace;
    private save;
    render(): any;
}
