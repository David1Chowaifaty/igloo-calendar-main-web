import { EventEmitter } from '../../../stencil-public-runtime';
import { type City, type Country } from "../../../services/countries/index";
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
    isLinkingMarketplace: boolean;
    /** The removal waiting for the user's confirmation. */
    removal: Removal | null;
    /** The country as saved, or null when it has to be read again: see `CountriesService.saveCountry`. */
    countrySaved: EventEmitter<Country | null>;
    countryEditorClose: EventEmitter<void>;
    private countriesService;
    private formId;
    resetDraft(): void;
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
