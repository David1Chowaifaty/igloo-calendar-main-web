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
    marketplaces = [];
    isLinkingMarketplace = false;
    /** The removal waiting for the user's confirmation. */
    removal = null;
    countrySaved;
    countryEditorClose;
    countriesService = new CountriesService();
    formId = `country-form__id-${v4()}`;
    // Props arrive one at a time, so `open` can change before `country`: watch both.
    resetDraft() {
        if (this.open)
            this.draft = this.country ? structuredClone(this.country) : createBlankCountry();
    }
    /** Refetched on every opening: saving a country can create marketplaces. */
    async loadMarketplaces() {
        if (!this.open)
            return;
        try {
            this.marketplaces = await this.countriesService.getMarketplaces();
        }
        catch (error) {
            console.error(error);
        }
    }
    isLinked(marketplace) {
        return this.draft.marketplaces.some(linked => linked.id === marketplace.id);
    }
    linkMarketplace(name) {
        const known = [...this.marketplaces, ...this.draft.marketplaces];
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
            console.error(error);
            showToast({ type: 'error', description: '', title: t('Lcz_SomethingWentWrong', { fallback: 'Something went wrong' }) });
        }
        finally {
            this.isSaving = false;
        }
    }
    render() {
        return (h(Host, { key: '3c13c86813c3ded652fe8d1f6cb9ed399e907fc0', "data-testid": "country-editor-drawer" }, h("ir-drawer", { key: 'cdc67c2233b4f681a6188a7ad42bcf0fa004487d', style: { '--ir-drawer-width': '96rem' }, label: this.country ? t('Lcz_EditFieldAriaLabel', { fallback: 'Edit %1', params: [this.country.english_name] }) : t('Lcz_NewCountry', { fallback: 'New country' }), open: this.open, onDrawerHide: e => {
                e.stopPropagation();
                this.countryEditorClose.emit();
            } }, this.open && (h("div", { key: 'd69c08da519e6274aa0196bf0910b9255fc3449f', class: "editor editor--split" }, h("section", { key: '96246fea03890f0b838b9b1a28b0c6401b54aeb4', class: "editor__details", "aria-label": t('Lcz_General', { fallback: 'General' }) }, h("wa-card", { key: '68fa4b6641b28c05082854923e8a9e54fcbd5769', appearance: "plain", class: "editor__card" }, h("ir-country-editor-form", { key: 'ac09838370ec52420a981dab39fd03307bb6c693', formId: this.formId, country: this.draft, setup: this.setup, onCountryFieldChange: e => this.updateDraft(e.detail), onCountryFormSubmit: () => this.save() }))), h("div", { key: 'fecdf50dd9cc6a237560c77493fb29df3c9c229f', class: "editor__lists" }, h("wa-card", { key: '84e6a6d0bd0b4774f55a8a31f777c64e3c94baa9', appearance: "plain", class: "editor__card" }, h("wa-tab-group", { key: 'eefcbd11b7aa6fba014646fd581d5d65c2474458', class: "country-editor__tabs" }, h("wa-tab", { key: 'fd0e5f5509d8819149196f31fdf9e0003044ef48', panel: "cities", ...SELECTED }, t('Lcz_Cities', { fallback: 'Cities' }), h(CountBadge, { key: '104009371a7e294670bf48045924135c3855c241', count: this.draft.cities.length })), h("wa-tab", { key: '2748f81830c6f1aeab03e9617fb2c68b8155c2ee', panel: "marketplaces" }, t('Lcz_Marketplaces', { fallback: 'Marketplaces' }), h(CountBadge, { key: '6451d5dc9b3ddef704bb8722567826eba216cd0a', count: this.draft.marketplaces.length })), h("wa-tab-panel", { key: 'c97eb40fe19812d89447aa8e30fc16986f0597d7', name: "cities", ...SELECTED }, h("ir-country-cities-table", { key: '59f5954f838e9b26193d27dda42e8f0fe6b4d025', cities: this.draft.cities, countryGmtOffset: this.draft.gmt_offset, onCreateCity: () => (this.editedCity = createBlankCity(nextDraftId(this.draft.cities))), onEditCity: e => (this.editedCity = e.detail), onCityChange: e => this.updateDraft({ cities: upsertById(this.draft.cities, e.detail) }), onRemoveCity: e => this.askToRemoveCity(e.detail) })), h("wa-tab-panel", { key: '048c00b3d2e243fd8926b64f09d9abb4b817215c', name: "marketplaces" }, h("ir-country-marketplaces-table", { key: 'e784f36c332862711387d5c1c1ef0d48cfd7d434', marketplaces: this.linkedMarketplaces, savedMarketplaces: this.marketplaces, onMarketplaceChange: e => this.updateDraft({ marketplaces: upsertById(this.draft.marketplaces, e.detail) }), onLinkMarketplace: () => (this.isLinkingMarketplace = true), onUnlinkMarketplace: e => this.askToUnlinkMarketplace(e.detail) }))))))), h("div", { key: '3c8f1ac806b1ccc9a99d7bc603deb4bc000f343a', slot: "footer", class: "editor__footer" }, h("ir-custom-button", { key: '98211d8c1dee90350b3a278c952402dd361c7893', size: "m", "data-drawer": "close", appearance: "filled", variant: "neutral" }, t('Lcz_Cancel', { fallback: 'Cancel' })), h("ir-custom-button", { key: 'a034b7192bc95e66b57ebed3589626da3022495d', size: "m", type: "submit", form: this.formId, loading: this.isSaving, appearance: "accent", variant: "brand" }, t('Lcz_Save', { fallback: 'Save' })))), h("ir-city-editor-drawer", { key: '1b59e6a1ab6369a8edccbdf1a32779bae08b9262', city: this.editedCity, isNew: !this.draft.cities.some(city => city.id === this.editedCity?.id), countryGmtOffset: this.draft.gmt_offset, onCityDone: e => {
                this.updateDraft({ cities: upsertById(this.draft.cities, e.detail) });
                this.editedCity = null;
            }, onCityEditorClose: () => (this.editedCity = null) }), h("ir-marketplace-link-dialog", { key: 'fc5c8bd2017e26cf040d5e061b30d43b5d764778', open: this.isLinkingMarketplace, available: this.marketplaces.filter(marketplace => !this.isLinked(marketplace)), onMarketplaceChosen: e => this.linkMarketplace(e.detail), onMarketplaceDialogClose: () => (this.isLinkingMarketplace = false) }), h("ir-removal-dialog", { key: '54494532e1e8d9854639a9a2ac7381c417d20890', removal: this.removal, onRemovalDialogClose: () => (this.removal = null) })));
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
            "marketplaces": {},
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
                    "text": ""
                },
                "complexType": {
                    "original": "Country",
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
            }, {
                "propName": "open",
                "methodName": "loadMarketplaces"
            }];
    }
}
