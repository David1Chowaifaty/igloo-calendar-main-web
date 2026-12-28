import { type Country } from "../../services/countries/index";
import type { CountrySetup } from './types';
export declare class IrCountries {
    /** Authentication token issued by the PMS backend. Nothing loads until it is set. */
    ticket: string;
    /** Overrides the default API base URL. */
    baseurl: string;
    /** Two-letter language code used for translations. */
    language: string;
    isLoading: boolean;
    countries: Country[];
    setup: CountrySetup;
    isEditorOpen: boolean;
    /** The country being edited, or null while creating one. */
    selectedCountry: Country | null;
    private apiClientService;
    private countriesService;
    private languageSync;
    /** Settles once every edit made in the table so far has been saved, or has failed. */
    private tableSaves;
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
    private init;
    /** Saving a country can rename its marketplaces, which other countries may share. */
    private storeCountry;
    /** Saves one edit at a time, so each builds on the outcome of the one before. */
    private handleCountryChange;
    private saveCountryChange;
    /** Waits for the edits made in the table, or the drawer would open on, and save back, the values before them. */
    private editCountry;
    private openEditor;
    render(): any;
}
