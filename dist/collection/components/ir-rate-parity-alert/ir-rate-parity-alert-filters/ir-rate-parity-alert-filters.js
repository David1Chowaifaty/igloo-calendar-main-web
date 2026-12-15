import { h } from "@stencil/core";
import { t } from "../../../services/locale/t";
import { DEFAULT_RATE_PARITY_FILTERS, filterRateParityItems } from "../utils";
/** Filter bar above the table, same structure as ir-city-ledger-folio-filters: edit locally, emit on Search or when a property is picked. */
export class IrRateParityAlertFilters {
    /** The filters currently applied to the table. */
    filters = DEFAULT_RATE_PARITY_FILTERS;
    /** Countries to offer, already sorted. */
    countries = [];
    /** Properties to suggest in the search box. */
    properties = [];
    /** What the user has entered but not necessarily searched for yet. */
    draft;
    /** Emitted when the user presses Search or Enter, picks a suggested property, or clears the search box. */
    applyFilters;
    componentWillLoad() {
        this.draft = this.filters;
    }
    filtersChanged(newValue) {
        this.draft = newValue;
    }
    updateDraft(params) {
        this.draft = { ...this.draft, ...params };
    }
    applyDraft() {
        this.applyFilters.emit(this.draft);
    }
    /** Typing waits for Search; emptying the box applies right away so the table is not left filtered by a search that is gone. */
    handleSearchText = (e) => {
        const wasCleared = this.draft.search !== '' && e.detail === '';
        this.updateDraft({ search: e.detail });
        if (wasCleared) {
            this.applyDraft();
        }
    };
    handlePropertyPicked = (e) => {
        this.updateDraft({ search: e.detail });
        this.applyDraft();
    };
    /** Properties in the chosen country, A→Z. The autocomplete narrows them down as the user types. */
    get suggestions() {
        return filterRateParityItems(this.properties, { search: '', country: this.draft.country }).sort((a, b) => a.property_name.localeCompare(b.property_name));
    }
    /**
     * ir-autocomplete is shadow DOM, so its inner input is not part of the form and Enter would not submit it (same as ir-auth).
     * While a suggestion is highlighted, the autocomplete keeps Enter for itself to pick it.
     */
    handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.isComposing && e.target.tagName === 'IR-AUTOCOMPLETE') {
            e.preventDefault();
            e.currentTarget.requestSubmit();
        }
    };
    render() {
        return (h("form", { key: '3219cf2bd889fbbb6d51c47a8c518dbd83265c2e', class: "filters-bar", onKeyDown: this.handleKeyDown, "data-testid": "rate-parity-filters", onSubmit: e => {
                e.preventDefault();
                this.applyDraft();
            } }, h("wa-select", { key: 'd334fb4fba38663ae81ec82950ee8ca53b8626b5', class: "filters-bar__country-select", size: "s", "data-testid": "rate-parity-country", "aria-label": t('Lcz_Country', { fallback: 'Country' }), value: this.draft.country, withClear: this.draft.country !== 'all', onchange: e => this.updateDraft({ country: e.target.value?.toString() || 'all' }), "onwa-clear": () => this.updateDraft({ country: 'all' }) }, h("wa-option", { key: '1b9ef6cb18c5e3a22741be6d2ae79127ee41b6c4', value: "all" }, t('Lcz_AllCountries', { fallback: 'All countries' })), this.countries.map(country => (h("wa-option", { key: country, value: country }, country)))), h("ir-autocomplete", { key: 'ca53678f9f325336ddce052862d46f1826ff0538', class: "filters-bar__search-input", "data-testid": "rate-parity-search", value: this.draft.search, placeholder: t('Lcz_SearchProperties', { fallback: 'Search properties' }), withClear: true, "onText-change": this.handleSearchText, "onCombobox-change": this.handlePropertyPicked }, h("wa-icon", { key: '8212fce481b13055e7303af9aac04a9ed74360b7', name: "magnifying-glass", slot: "start", class: "filters-bar__search-icon" }), filterRateParityItems(this.properties, this.draft).length === 0 && (h("div", { key: '09f17d858dbd946b64276bacf4076db99c0f44d0', class: "filters-bar__no-results", role: "status" }, t('Lcz_NoResultsFound', { fallback: 'No results found' }))), this.suggestions.map(property => (h("ir-autocomplete-option", { key: property.ac_id, label: property.property_name, value: property.property_name }, property.property_name, h("span", { slot: "end", class: "filters-bar__option-code" }, property.aname))))), h("wa-tooltip", { key: '3baeb94450db9fb1e0077982eb5abbe8a78f17d5', for: "rate-parity-search-button" }, t('Lcz_Search', { fallback: 'Search' })), h("ir-custom-button", { key: '5eee47d3ea57b37db99dc5488d1910b52d0307cf', id: "rate-parity-search-button", variant: "neutral", appearance: "outlined", type: "submit", "data-testid": "rate-parity-submit" }, h("wa-icon", { key: '9cf534c2e4e28e5085a898f7ae4e0882e7c91595', name: "magnifying-glass", label: t('Lcz_Search', { fallback: 'Search' }) }))));
    }
    static get is() { return "ir-rate-parity-alert-filters"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-rate-parity-alert-filters.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-rate-parity-alert-filters.css"]
        };
    }
    static get properties() {
        return {
            "filters": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "RateParityFilters",
                    "resolved": "{ search: string; country: string; }",
                    "references": {
                        "RateParityFilters": {
                            "location": "import",
                            "path": "../utils",
                            "id": "src/components/ir-rate-parity-alert/utils.ts::RateParityFilters",
                            "referenceLocation": "RateParityFilters"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The filters currently applied to the table."
                },
                "getter": false,
                "setter": false,
                "defaultValue": "{ search: '', country: 'all' }"
            },
            "countries": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "string[]",
                    "resolved": "string[]",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Countries to offer, already sorted."
                },
                "getter": false,
                "setter": false,
                "defaultValue": "[]"
            },
            "properties": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "RateParityAlertItem[]",
                    "resolved": "RateParityAlertItem[]",
                    "references": {
                        "RateParityAlertItem": {
                            "location": "import",
                            "path": "@/services/system/types",
                            "id": "src/services/system/types.ts::RateParityAlertItem",
                            "referenceLocation": "RateParityAlertItem"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Properties to suggest in the search box."
                },
                "getter": false,
                "setter": false,
                "defaultValue": "[]"
            }
        };
    }
    static get states() {
        return {
            "draft": {}
        };
    }
    static get events() {
        return [{
                "method": "applyFilters",
                "name": "applyFilters",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the user presses Search or Enter, picks a suggested property, or clears the search box."
                },
                "complexType": {
                    "original": "RateParityFilters",
                    "resolved": "{ search: string; country: string; }",
                    "references": {
                        "RateParityFilters": {
                            "location": "import",
                            "path": "../utils",
                            "id": "src/components/ir-rate-parity-alert/utils.ts::RateParityFilters",
                            "referenceLocation": "RateParityFilters"
                        }
                    }
                }
            }];
    }
    static get watchers() {
        return [{
                "propName": "filters",
                "methodName": "filtersChanged"
            }];
    }
}
