import { Host, h } from "@stencil/core";
import { v4 } from "uuid";
import { CountriesService, CountrySchema } from "../../../services/countries/index";
import { t } from "../../../services/locale/t";
import { showToast } from "../../../utils/utils";
import { CountBadge } from "../count-badge";
import { nextDraftId, removeById, upsertById } from "../draft-items";
import { returnToRefusedEdit } from "../../ui/ir-editable-cell/refused-edit";
/** `null` marks a picker nobody has answered yet; `CountrySchema` rejects it on save. */
const createBlankCountry = () => ({
    id: -1,
    ref: '',
    english_name: '',
    abbreviation: '',
    gmt_offset: null,
    currency: null,
    phone_prefix: '',
    level_two_naming: null,
    cities: [],
    marketplaces: [],
});
const createBlankCity = (id) => ({ id, name: '', gmt_offset: null, latitude: null, longitude: null, permalink: '', pois: [] });
/** Marks the first tab and its panel. Left to the tab group, it sometimes selects none while the drawer slides in. */
const SELECTED = { active: true };
/** The country editor. Owns the draft: nothing reaches the page until Save succeeds. */
export class IrCountryEditorDrawer {
    el;
    open = false;
    /** The country to edit. Leave empty to create one. */
    country = null;
    setup;
    /** Every saved country, to show which ones share a marketplace. */
    countries = [];
    draft = createBlankCountry();
    isSaving = false;
    /** The city open in the city drawer. */
    editedCity = null;
    isLinkingMarketplace = false;
    /** The removal waiting for the user's confirmation. */
    removal = null;
    /** The country as saved, or null when it has to be read again: see `CountriesService.saveCountry`. */
    countrySaved;
    countryEditorClose;
    countriesService = new CountriesService();
    formId = `country-form__id-${v4()}`;
    // Props arrive one at a time, so `open` can change before `country`: watch both.
    resetDraft() {
        if (this.open)
            this.draft = this.country ? structuredClone(this.country) : createBlankCountry();
    }
    isLinked(marketplace) {
        return this.draft.marketplaces.some(linked => linked.id === marketplace.id);
    }
    linkMarketplace(name) {
        const known = [...this.setup.marketplaces, ...this.draft.marketplaces];
        const marketplace = known.find(existing => existing.name.toLowerCase() === name.toLowerCase()) ?? { id: nextDraftId(this.draft.marketplaces), name };
        // One that is already linked may have been renamed in the draft: linking it again must not undo that.
        if (!this.isLinked(marketplace))
            this.updateDraft({ marketplaces: [...this.draft.marketplaces, marketplace] });
        this.isLinkingMarketplace = false;
    }
    /** The draft's marketplaces with every country linked to them, the draft included. */
    get linkedMarketplaces() {
        const others = this.countries.filter(country => country.id !== this.draft.id);
        return this.draft.marketplaces.map(marketplace => ({
            ...marketplace,
            countryNames: [this.draft, ...others.filter(country => country.marketplaces.some(linked => linked.id === marketplace.id))]
                .map(country => country.english_name)
                .filter(Boolean)
                .sort((a, b) => a.localeCompare(b)),
        }));
    }
    updateDraft(changes) {
        this.draft = { ...this.draft, ...changes };
    }
    askToRemoveCity(city) {
        this.removal = {
            message: city.pois.length > 0
                ? t('Lcz_AreYouSureDeleteCityWithPois', { fallback: 'Are you sure you want to delete %1? Its POIs will be deleted too.', params: [city.name] })
                : t('Lcz_AreYouSureDeleteNamed', { fallback: 'Are you sure you want to delete %1?', params: [city.name] }),
            confirmLabel: t('Lcz_Delete', { fallback: 'Delete' }),
            apply: () => this.updateDraft({ cities: removeById(this.draft.cities, city.id) }),
        };
    }
    askToUnlinkMarketplace(marketplace) {
        this.removal = {
            message: t('Lcz_AreYouSureUnlinkMarketplace', { fallback: 'Are you sure you want to unlink %1 from this country?', params: [marketplace.name] }),
            confirmLabel: t('Lcz_Unlink', { fallback: 'Unlink' }),
            apply: () => this.updateDraft({ marketplaces: removeById(this.draft.marketplaces, marketplace.id) }),
        };
    }
    async save() {
        if (returnToRefusedEdit(this.el))
            return;
        const result = CountrySchema.safeParse(this.draft);
        if (!result.success)
            return;
        try {
            this.isSaving = true;
            const saved = await this.countriesService.saveCountry(result.data);
            this.countrySaved.emit(saved);
            showToast({ type: 'success', description: '', title: t('Lcz_SavedSuccessfully', { fallback: 'Saved Successfully' }) });
            this.countryEditorClose.emit();
        }
        catch (error) {
            // `ir-interceptor` has told the user why.
            console.error(error);
        }
        finally {
            this.isSaving = false;
        }
    }
    render() {
        return (h(Host, { key: 'b51c2d3a7e0c134899e7020b3ab929b17bfcc7ac', "data-testid": "country-editor-drawer" }, h("ir-drawer", { key: '8a45be7fa3d1842f22ac944da82af090f392d804', style: { '--ir-drawer-width': '96rem' }, label: this.country ? t('Lcz_EditFieldAriaLabel', { fallback: 'Edit %1', params: [this.country.english_name] }) : t('Lcz_NewCountry', { fallback: 'New country' }), open: this.open, onDrawerHide: e => {
                e.stopPropagation();
                this.countryEditorClose.emit();
            } }, this.open && (h("div", { key: '33682ba84df0d686b09561052cceaf011f9a4746', class: "editor editor--split" }, h("section", { key: 'dc3007e7ced26d9c0d14024a82c20d4d3f863d84', class: "editor__details", "aria-label": t('Lcz_General', { fallback: 'General' }) }, h("wa-card", { key: 'eceec46e5bf6a667bc69c30e4f6de54f2a0c4437', appearance: "plain", class: "editor__card" }, h("ir-country-editor-form", { key: '909278684bd4423d0e5ffcb06b5788de81801fd7', formId: this.formId, country: this.draft, setup: this.setup, onCountryFieldChange: e => this.updateDraft(e.detail), onCountryFormSubmit: () => this.save() }))), h("div", { key: '9a253c995e05add34338c0768b7a3a3f4fd0390a', class: "editor__lists" }, h("wa-card", { key: 'e734b6465725a293df25c932793c7e8b238cd836', appearance: "plain", class: "editor__card" }, h("wa-tab-group", { key: 'e6a5864c56a7fe7624bfae47fd971e6e9ae8c042', class: "country-editor__tabs" }, h("wa-tab", { key: '64cdf47c80e701fc5c2d3aa4c7f2156f6c6e40d1', panel: "cities", ...SELECTED }, t('Lcz_Cities', { fallback: 'Cities' }), h(CountBadge, { key: '79c3044a435366a6bf2b0b394ff081c25d7506a3', count: this.draft.cities.length })), h("wa-tab", { key: '30c332dbfb98ced5607c597782ea389f5c9de316', panel: "marketplaces" }, t('Lcz_Marketplaces', { fallback: 'Marketplaces' }), h(CountBadge, { key: '1d7f0d612c39399b38ecaab7c10bdcf8e5e0d599', count: this.draft.marketplaces.length })), h("wa-tab-panel", { key: 'c368ebd731f386f391ee2b08be0af58e45d70a5f', name: "cities", ...SELECTED }, h("ir-country-cities-table", { key: 'b59fe67954441897192ea2177dcdbb3b5afbe559', cities: this.draft.cities, countryGmtOffset: this.draft.gmt_offset, gmtOffsets: this.setup.gmtOffsets, onCreateCity: () => (this.editedCity = createBlankCity(nextDraftId(this.draft.cities))), onEditCity: e => (this.editedCity = e.detail), onCityChange: e => this.updateDraft({ cities: upsertById(this.draft.cities, e.detail) }), onRemoveCity: e => this.askToRemoveCity(e.detail) })), h("wa-tab-panel", { key: '67a65fa67e43e0b011406f770c68dbcf230ed546', name: "marketplaces" }, h("ir-country-marketplaces-table", { key: 'dc78fe47da090fc7617d36b3b508dfd147bb6a60', marketplaces: this.linkedMarketplaces, savedMarketplaces: this.setup.marketplaces, onMarketplaceChange: e => this.updateDraft({ marketplaces: upsertById(this.draft.marketplaces, e.detail) }), onLinkMarketplace: () => (this.isLinkingMarketplace = true), onUnlinkMarketplace: e => this.askToUnlinkMarketplace(e.detail) }))))))), h("div", { key: '3dfc164aae94db44c1713f81d4aa02ace462518f', slot: "footer", class: "editor__footer" }, h("ir-custom-button", { key: 'c4f3533b81d8ab2f0b1419248b727ff8f2d4f531', size: "m", "data-drawer": "close", appearance: "filled", variant: "neutral" }, t('Lcz_Cancel', { fallback: 'Cancel' })), h("ir-custom-button", { key: 'c3fe7798af96c90b72b07c33161f73ef167bec68', size: "m", type: "submit", form: this.formId, loading: this.isSaving, appearance: "accent", variant: "brand" }, t('Lcz_Save', { fallback: 'Save' })))), h("ir-city-editor-drawer", { key: '829b8b32d8b71a68d49f30189aa176fa1493fcc5', city: this.editedCity, isNew: !this.draft.cities.some(city => city.id === this.editedCity?.id), countryGmtOffset: this.draft.gmt_offset, gmtOffsets: this.setup.gmtOffsets, onCityDone: e => {
                this.updateDraft({ cities: upsertById(this.draft.cities, e.detail) });
                this.editedCity = null;
            }, onCityEditorClose: () => (this.editedCity = null) }), h("ir-marketplace-link-dialog", { key: '5e7137f1095a44acc26a8a38814b95be93f94841', open: this.isLinkingMarketplace, available: this.setup.marketplaces.filter(marketplace => !this.isLinked(marketplace)), onMarketplaceChosen: e => this.linkMarketplace(e.detail), onMarketplaceDialogClose: () => (this.isLinkingMarketplace = false) }), h("ir-removal-dialog", { key: '10ab3ee29f64c0a6033a4502338d8118209a9041', removal: this.removal, onRemovalDialogClose: () => (this.removal = null) })));
    }
    static get is() { return "ir-country-editor-drawer"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-country-editor-drawer.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-country-editor-drawer.css"]
        };
    }
    static get properties() {
        return {
            "open": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "open",
                "defaultValue": "false"
            },
            "country": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "Country | null",
                    "resolved": "{ id?: number; currency?: { code?: string; id?: number; }; phone_prefix?: string; ref?: string; gmt_offset?: number; english_name?: string; abbreviation?: string; level_two_naming?: { code?: string; description?: string; }; cities?: { name?: string; id?: number; permalink?: string; latitude?: number; longitude?: number; gmt_offset?: number; pois?: { name?: string; id?: number; latitude?: number; longitude?: number; is_pickup_location?: boolean; is_area?: boolean; }[]; }[]; marketplaces?: { name?: string; id?: number; }[]; }",
                    "references": {
                        "Country": {
                            "location": "import",
                            "path": "@/services/countries",
                            "id": "src/services/countries/index.ts::Country",
                            "referenceLocation": "Country"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The country to edit. Leave empty to create one."
                },
                "getter": false,
                "setter": false,
                "defaultValue": "null"
            },
            "setup": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "CountrySetup",
                    "resolved": "CountrySetup",
                    "references": {
                        "CountrySetup": {
                            "location": "import",
                            "path": "../types",
                            "id": "src/components/ir-countries/types.ts::CountrySetup",
                            "referenceLocation": "CountrySetup"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false
            },
            "countries": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "Country[]",
                    "resolved": "{ id?: number; currency?: { code?: string; id?: number; }; phone_prefix?: string; ref?: string; gmt_offset?: number; english_name?: string; abbreviation?: string; level_two_naming?: { code?: string; description?: string; }; cities?: { name?: string; id?: number; permalink?: string; latitude?: number; longitude?: number; gmt_offset?: number; pois?: { name?: string; id?: number; latitude?: number; longitude?: number; is_pickup_location?: boolean; is_area?: boolean; }[]; }[]; marketplaces?: { name?: string; id?: number; }[]; }[]",
                    "references": {
                        "Country": {
                            "location": "import",
                            "path": "@/services/countries",
                            "id": "src/services/countries/index.ts::Country",
                            "referenceLocation": "Country"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Every saved country, to show which ones share a marketplace."
                },
                "getter": false,
                "setter": false,
                "defaultValue": "[]"
            }
        };
    }
    static get states() {
        return {
            "draft": {},
            "isSaving": {},
            "editedCity": {},
            "isLinkingMarketplace": {},
            "removal": {}
        };
    }
    static get events() {
        return [{
                "method": "countrySaved",
                "name": "countrySaved",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "The country as saved, or null when it has to be read again: see `CountriesService.saveCountry`."
                },
                "complexType": {
                    "original": "Country | null",
                    "resolved": "{ id?: number; currency?: { code?: string; id?: number; }; phone_prefix?: string; ref?: string; gmt_offset?: number; english_name?: string; abbreviation?: string; level_two_naming?: { code?: string; description?: string; }; cities?: { name?: string; id?: number; permalink?: string; latitude?: number; longitude?: number; gmt_offset?: number; pois?: { name?: string; id?: number; latitude?: number; longitude?: number; is_pickup_location?: boolean; is_area?: boolean; }[]; }[]; marketplaces?: { name?: string; id?: number; }[]; }",
                    "references": {
                        "Country": {
                            "location": "import",
                            "path": "@/services/countries",
                            "id": "src/services/countries/index.ts::Country",
                            "referenceLocation": "Country"
                        }
                    }
                }
            }, {
                "method": "countryEditorClose",
                "name": "countryEditorClose",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "complexType": {
                    "original": "void",
                    "resolved": "void",
                    "references": {}
                }
            }];
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "open",
                "methodName": "resetDraft"
            }, {
                "propName": "country",
                "methodName": "resetDraft"
            }];
    }
}
