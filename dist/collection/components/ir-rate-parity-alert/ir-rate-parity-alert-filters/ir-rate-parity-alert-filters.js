import { h } from "@stencil/core";
import { t } from "../../../services/locale/t";
import { DEFAULT_RATE_PARITY_FILTERS } from "../utils";
/** Same structure as ir-sales-by-channel-filters: edit locally, emit on Apply / Reset. */
export class IrRateParityAlertFilters {
    baseFilters = DEFAULT_RATE_PARITY_FILTERS;
    /** Properties to offer, as `{ id: ac_id, name }`. */
    properties = [];
    /** Countries to offer, already sorted. */
    countries = [];
    filters;
    applyFilters;
    componentWillLoad() {
        this.filters = { ...this.baseFilters };
    }
    updateFilter(params) {
        this.filters = { ...this.filters, ...params };
    }
    applyFiltersEvt(e) {
        e.stopImmediatePropagation();
        e.stopPropagation();
        this.applyFilters.emit(this.filters);
    }
    resetFilters(e) {
        e.stopImmediatePropagation();
        e.stopPropagation();
        this.filters = { ...this.baseFilters };
        this.applyFilters.emit(this.filters);
    }
    render() {
        return (h("ir-filter-card", { key: '1bd0b25f534dcc774940591837b3103b12cb18e6' }, h("ir-m-combobox", { key: 'c901fb36f2801c22f3a8d27baec438b53a28120e', "data-testid": "rate-parity-property-filter", defaultOption: this.filters?.property, onOptionChange: e => this.updateFilter({ property: e.detail.value }), options: [
                { label: t('Lcz_All', { fallback: 'All' }), value: 'all' },
                ...this.properties.map(p => ({
                    label: p.name,
                    value: p.id.toString(),
                })),
            ] }), h("wa-select", { key: 'ee91f3c13d6ce7e04ec408ba4795edb1344d19da', label: t('Lcz_Country', { fallback: 'Country' }), size: "s", "data-testid": "rate-parity-country", value: this.filters?.country, defaultValue: this.filters?.country, onchange: (e) => {
                this.updateFilter({ country: e.target.value });
            } }, h("wa-option", { key: 'c0a37223159cf1fc2107d1680976cfface144a9a', value: "all" }, t('Lcz_All', { fallback: 'All' })), this.countries.map(country => (h("wa-option", { value: country }, country)))), h("div", { key: '9ef62917e0ca243e6b665b467d05cf9c7aeade7f', slot: "footer" }, h("ir-custom-button", { key: '902991b43ad4b5e99e6b191da9efe4d24db0fafd', variant: "neutral", appearance: "outlined", "data-testid": "rate-parity-reset", onClickHandler: e => this.resetFilters(e) }, t('Lcz_Reset', { fallback: 'Reset' })), h("ir-custom-button", { key: '85b4401999cdc146f18cd94499dba4203ac074a3', variant: "brand", "data-testid": "rate-parity-apply", onClickHandler: e => this.applyFiltersEvt(e) }, t('Lcz_Apply', { fallback: 'Apply' })))));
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
            "baseFilters": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "RateParityFilters",
                    "resolved": "{ property: string; country: string; }",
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
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "defaultValue": "{ property: 'all', country: 'all' }"
            },
            "properties": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "{ id: number; name: string }[]",
                    "resolved": "{ id: number; name: string; }[]",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Properties to offer, as `{ id: ac_id, name }`."
                },
                "getter": false,
                "setter": false,
                "defaultValue": "[]"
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
            }
        };
    }
    static get states() {
        return {
            "filters": {}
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
                    "text": ""
                },
                "complexType": {
                    "original": "RateParityFilters",
                    "resolved": "{ property: string; country: string; }",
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
}
