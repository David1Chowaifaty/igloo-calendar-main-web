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
export class IrCountries {
    /** Authentication token issued by the PMS backend. Nothing loads until it is set. */
    ticket;
    /** Overrides the default API base URL. */
    baseurl;
    /** Two-letter language code used for translations. */
    language = 'en';
    isLoading = true;
    countries = [];
    setup = { currencies: [], levelTwoNamings: [] };
    isEditorOpen = false;
    /** The country being edited, or null while creating one. */
    selectedCountry = null;
    apiClientService = new ApiClient();
    countriesService = new CountriesService();
    languageSync = new LanguageSync(SCREEN_TABLES.countries, () => this.init());
    /** Settles once every edit made in the table so far has been saved, or has failed. */
    tableSaves = Promise.resolve();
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
        this.init();
    }
    async init() {
        try {
            this.isLoading = true;
            const [countries, currencies, levelTwoNamings] = await Promise.all([
                this.countriesService.getCountries(),
                this.countriesService.getCurrencies(),
                this.countriesService.getLevelTwoNamings(),
                LocaleController.load({ language: this.language, tables: SCREEN_TABLES.countries }),
            ]);
            this.countries = countries;
            this.setup = { currencies, levelTwoNamings };
        }
        catch (error) {
            console.error(error);
        }
        finally {
            this.isLoading = false;
        }
    }
    /** Saving a country can rename its marketplaces, which other countries may share. */
    storeCountry(saved) {
        this.countries = upsertById(this.countries, saved).map(country => withMarketplaceNames(country, saved.marketplaces));
    }
    /** Saves one edit at a time, so each builds on the outcome of the one before. */
    handleCountryChange(change) {
        this.tableSaves = this.tableSaves.then(() => this.saveCountryChange(change));
    }
    async saveCountryChange({ id, changes }) {
        try {
            const country = this.countries.find(existing => existing.id === id);
            this.storeCountry(await this.countriesService.saveCountry({ ...country, ...changes }));
            showToast({ type: 'success', description: '', title: t('Lcz_SavedSuccessfully', { fallback: 'Saved Successfully' }) });
        }
        catch (error) {
            console.error(error);
            showToast({ type: 'error', description: '', title: t('Lcz_SomethingWentWrong', { fallback: 'Something went wrong' }) });
        }
    }
    /** Waits for the edits made in the table, or the drawer would open on, and save back, the values before them. */
    async editCountry({ id }) {
        await this.tableSaves;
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
        return (h("ir-page", { label: t('Lcz_Countries', { fallback: 'Countries' }), "data-testid": "ir-countries" }, h("ir-custom-button", { slot: "page-header", variant: "brand", onClickHandler: () => this.openEditor(null) }, h("wa-icon", { name: "plus", slot: "start" }), t('Lcz_NewCountry', { fallback: 'New country' })), h("wa-card", { appearance: "plain", class: "countries__card", ref: el => (this.cardRef = el) }, h("ir-countries-table", { countries: this.countries, setup: this.setup, onEditCountry: e => this.editCountry(e.detail), onCountryChange: e => this.handleCountryChange(e.detail) })), h("ir-country-editor-drawer", { open: this.isEditorOpen, country: this.selectedCountry, setup: this.setup, countries: this.countries, onCountrySaved: e => this.storeCountry(e.detail), onCountryEditorClose: () => (this.isEditorOpen = false) })));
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
