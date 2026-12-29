import { type Country } from "../../services/countries/index";
import type { CountryChange } from './ir-countries-table/ir-countries-table';
import type { CountrySetup } from './types';
export declare class IrCountries {
    /** Authentication token issued by the PMS backend. Nothing loads until it is set. */
    ticket: string;
    /** Overrides the default API base URL. */
    baseurl: string;
    /** Two-letter language code used for translations. */
    language: string;
    isLoading: boolean;
    /** The countries as last saved, or null until they are loaded. */
    countries: Country[] | null;
    /** Why the countries could not be loaded. */
    loadError: string;
    /** Edits made in the table that are not saved yet, oldest first. */
    pendingChanges: CountryChange[];
    setup: CountrySetup;
    isEditorOpen: boolean;
    /** The country being edited, or null while creating one. */
    selectedCountry: Country | null;
    private apiClientService;
    private countriesService;
    private languageSync;
    /** Loads and saves of countries, one at a time. Settles once every one so far has succeeded or failed. */
    private queue;
    private cardRef?;
    /** The card being tracked. Loading again, on a language switch, replaces it. */
    private trackedCard?;
    private stopTracking?;
    componentWillLoad(): void;
    componentDidLoad(): void;
    disconnectedCallback(): void;
    componentDidRender(): void;
    handleLanguageChange(next: string, previous: string): void;
    handleTicketChange(next: string, previous: string): void;
    private authenticate;
    private load;
    private loadCountries;
    /** Loads the lists of the pickers. The page does not wait for them: each fills in when it arrives. */
    private loadSetup;
    private loadList;
    /**
     * Takes over what a save returned. A country can create marketplaces, and rename those that other countries share.
     * Without a country, its new items have ids only the backend knows, so everything is read again.
     */
    private storeCountry;
    /** The countries with the pending edits applied, so an edit shows at once, and is gone if its save fails. */
    private get editedCountries();
    /** Saves one edit at a time, so each builds on the outcome of the one before. */
    private handleCountryChange;
    private saveCountryChange;
    /** Waits for the edits made in the table, or the drawer would open on, and save back, the values before them. */
    private editCountry;
    private openEditor;
    render(): any;
}
