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
        return (h("form", { key: '8cef3791fde6832993922063f2b008f84285dac9', class: "filters-bar", onKeyDown: this.handleKeyDown, "data-testid": "rate-parity-filters", onSubmit: e => {
                e.preventDefault();
                this.applyDraft();
            } }, h("wa-select", { key: 'e5df154300601506f6ebd3f92f1532ed3c33a8e5', class: "filters-bar__country-select", size: "s", "data-testid": "rate-parity-country", "aria-label": t('Lcz_Country', { fallback: 'Country' }), value: this.draft.country, withClear: this.draft.country !== 'all', onchange: e => this.updateDraft({ country: e.target.value?.toString() || 'all' }), "onwa-clear": () => this.updateDraft({ country: 'all' }) }, h("wa-option", { key: '6c8988c63320ce4dfb4b34df50d250fc2bf721d5', value: "all" }, t('Lcz_AllCountries', { fallback: 'All countries' })), this.countries.map(country => (h("wa-option", { key: country, value: country }, country)))), h("ir-autocomplete", { key: '66625f0e2e254b5421a14bc223a533c62f3abe7c', class: "filters-bar__search-input", "data-testid": "rate-parity-search", value: this.draft.search, placeholder: t('Lcz_SearchProperties', { fallback: 'Search properties' }), withClear: true, "onText-change": this.handleSearchText, "onCombobox-change": this.handlePropertyPicked }, h("wa-icon", { key: 'ba0913a4a1e77ae2dbb3f61fff67832b9c63fae0', name: "magnifying-glass", slot: "start", class: "filters-bar__search-icon" }), filterRateParityItems(this.properties, this.draft).length === 0 && (h("div", { key: '31cb07953e04cd1df050aedbe580a2edf677105b', class: "filters-bar__no-results", role: "status" }, t('Lcz_NoResultsFound', { fallback: 'No results found' }))), this.suggestions.map(property => (h("ir-autocomplete-option", { key: property.ac_id, label: property.property_name, value: property.property_name }, property.property_name, h("span", { slot: "end", class: "filters-bar__option-code" }, property.aname))))), h("wa-tooltip", { key: 'ce18186d75c31d1251a5a9b995cfd3a1a4bc0144', for: "rate-parity-search-button" }, t('Lcz_Search', { fallback: 'Search' })), h("ir-custom-button", { key: '1a934740aea5afa7d41c30d69e188a5e9b69b343', id: "rate-parity-search-button", variant: "neutral", appearance: "outlined", type: "submit", "data-testid": "rate-parity-submit" }, h("wa-icon", { key: '0a950d0a97c638a1ac7f34b43d2a938a0d3433ce', name: "magnifying-glass", label: t('Lcz_Search', { fallback: 'Search' }) }))));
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
