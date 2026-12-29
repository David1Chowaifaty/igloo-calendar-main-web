import { h } from "@stencil/core";
import ApiClient from "../../models/ApiClient";
import { CountriesService, withMarketplaceNames } from "../../services/countries/index";
import { LanguageSync } from "../../services/locale/language-sync";
import { LocaleController } from "../../services/locale/locale.controller";
import { SCREEN_TABLES } from "../../services/locale/screen-tables";
import { t } from "../../services/locale/t";
import { showToast } from "../../utils/utils";
import { upsertById } from "./draft-items";
import { trackViewportTop } from "./fill-viewport";
import { InterceptorError } from "../ir-interceptor/InterceptorError";
export class IrCountries {
    /** Authentication token issued by the PMS backend. Nothing loads until it is set. */
    ticket;
    /** Overrides the default API base URL. */
    baseurl;
    /** Two-letter language code used for translations. */
    language = 'en';
    isLoading = true;
    /** The countries as last saved, or null until they are loaded. */
    countries = null;
    /** Why the countries could not be loaded. */
    loadError = '';
    /** Edits made in the table that are not saved yet, oldest first. */
    pendingChanges = [];
    setup = { currencies: [], levelTwoNamings: [], gmtOffsets: [], marketplaces: [] };
    isEditorOpen = false;
    /** The country being edited, or null while creating one. */
    selectedCountry = null;
    apiClientService = new ApiClient();
    countriesService = new CountriesService();
    languageSync = new LanguageSync(SCREEN_TABLES.countries, () => this.load());
    /** Loads and saves of countries, one at a time. Settles once every one so far has succeeded or failed. */
    queue = Promise.resolve();
    cardRef;
    /** The card being tracked. Loading again, on a language switch, replaces it. */
    trackedCard;
    stopTracking;
    componentWillLoad() {
        this.authenticate();
    }
    componentDidLoad() {
        this.languageSync.connect();
    }
    disconnectedCallback() {
        this.languageSync.disconnect();
        this.stopTracking?.();
    }
    componentDidRender() {
        if (this.cardRef === this.trackedCard)
            return;
        this.stopTracking?.();
        this.trackedCard = this.cardRef;
        this.stopTracking = this.cardRef && trackViewportTop(this.cardRef);
    }
    handleLanguageChange(next, previous) {
        this.languageSync.propChanged(next, previous);
    }
    handleTicketChange(next, previous) {
        if (next !== previous)
            this.authenticate();
    }
    authenticate() {
        if (!this.ticket)
            return;
        if (this.baseurl)
            this.apiClientService.setBaseUrl(this.baseurl);
        this.apiClientService.setApiClient(this.ticket);
        this.load();
    }
    async load() {
        this.isLoading = !this.countries;
        // Started first: it selects the language the other requests are sent in. Without labels there are still the fallbacks.
        const labels = LocaleController.load({ language: this.language, tables: SCREEN_TABLES.countries }).catch(error => console.error(error));
        this.loadSetup();
        // In turn with the saves: countries read before a save must not replace what it saved.
        this.queue = this.queue.then(() => this.loadCountries());
        await Promise.all([this.queue, labels]);
        this.isLoading = false;
    }
    async loadCountries() {
        try {
            this.countries = await this.countriesService.getCountries();
        }
        catch (error) {
            console.error(error);
            this.loadError = error instanceof InterceptorError ? error.message : t('Lcz_SomethingWentWrong', { fallback: 'Something went wrong' });
        }
    }
    /** Loads the lists of the pickers. The page does not wait for them: each fills in when it arrives. */
    loadSetup() {
        this.loadList('currencies', this.countriesService.getCurrencies());
        this.loadList('levelTwoNamings', this.countriesService.getLevelTwoNamings());
        this.loadList('gmtOffsets', this.countriesService.getGmtOffsets());
        this.loadList('marketplaces', this.countriesService.getMarketplaces());
    }
    async loadList(name, request) {
        try {
            const list = await request;
            this.setup = { ...this.setup, [name]: list };
        }
        catch (error) {
            console.error(error);
        }
    }
    /**
     * Takes over what a save returned. A country can create marketplaces, and rename those that other countries share.
     * Without a country, its new items have ids only the backend knows, so everything is read again.
     */
    async storeCountry(saved) {
        if (!saved) {
            await Promise.all([this.loadCountries(), this.loadList('marketplaces', this.countriesService.getMarketplaces())]);
            return;
        }
        this.countries = upsertById(this.countries, saved).map(country => withMarketplaceNames(country, saved.marketplaces));
        this.setup = { ...this.setup, marketplaces: saved.marketplaces.reduce(upsertById, this.setup.marketplaces) };
    }
    /** The countries with the pending edits applied, so an edit shows at once, and is gone if its save fails. */
    get editedCountries() {
        return this.pendingChanges.reduce((countries, { id, changes }) => countries.map(country => (country.id === id ? { ...country, ...changes } : country)), this.countries);
    }
    /** Saves one edit at a time, so each builds on the outcome of the one before. */
    handleCountryChange(change) {
        this.pendingChanges = [...this.pendingChanges, change];
        this.queue = this.queue.then(() => this.saveCountryChange(change));
    }
    async saveCountryChange(change) {
        try {
            const country = this.countries.find(({ id }) => id === change.id);
            await this.storeCountry(await this.countriesService.saveCountry({ ...country, ...change.changes }));
            showToast({ type: 'success', description: '', title: t('Lcz_SavedSuccessfully', { fallback: 'Saved Successfully' }) });
        }
        catch (error) {
            // `ir-interceptor` has told the user why.
            console.error(error);
        }
        finally {
            this.pendingChanges = this.pendingChanges.filter(pending => pending !== change);
        }
    }
    /** Waits for the edits made in the table, or the drawer would open on, and save back, the values before them. */
    async editCountry({ id }) {
        await this.queue;
        this.openEditor(this.countries.find(country => country.id === id));
    }
    openEditor(country) {
        this.selectedCountry = country;
        this.isEditorOpen = true;
    }
    render() {
        if (this.isLoading) {
            return h("ir-loading-screen", null);
        }
        if (!this.countries) {
            return (h("ir-page", { label: t('Lcz_Countries', { fallback: 'Countries' }), "data-testid": "ir-countries" }, h("wa-card", { appearance: "plain" }, h("ir-empty-state", { message: this.loadError }))));
        }
        return (h("ir-page", { label: t('Lcz_Countries', { fallback: 'Countries' }), "data-testid": "ir-countries" }, h("ir-custom-button", { slot: "page-header", variant: "brand", onClickHandler: () => this.openEditor(null) }, h("wa-icon", { name: "plus", slot: "start" }), t('Lcz_NewCountry', { fallback: 'New country' })), h("wa-card", { appearance: "plain", class: "countries__card", ref: el => (this.cardRef = el) }, h("ir-countries-table", { countries: this.editedCountries, setup: this.setup, onEditCountry: e => this.editCountry(e.detail), onCountryChange: e => this.handleCountryChange(e.detail) })), h("ir-country-editor-drawer", { open: this.isEditorOpen, country: this.selectedCountry, setup: this.setup, countries: this.countries, onCountrySaved: e => (this.queue = this.queue.then(() => this.storeCountry(e.detail))), onCountryEditorClose: () => (this.isEditorOpen = false) })));
    }
    static get is() { return "ir-countries"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-countries.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-countries.css"]
        };
    }
    static get properties() {
        return {
            "ticket": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Authentication token issued by the PMS backend. Nothing loads until it is set."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "ticket"
            },
            "baseurl": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Overrides the default API base URL."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "baseurl"
            },
            "language": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Two-letter language code used for translations."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "language",
                "defaultValue": "'en'"
            }
        };
    }
    static get states() {
        return {
            "isLoading": {},
            "countries": {},
            "loadError": {},
            "pendingChanges": {},
            "setup": {},
            "isEditorOpen": {},
            "selectedCountry": {}
        };
    }
    static get watchers() {
        return [{
                "propName": "language",
                "methodName": "handleLanguageChange"
            }, {
                "propName": "ticket",
                "methodName": "handleTicketChange"
            }];
    }
}
