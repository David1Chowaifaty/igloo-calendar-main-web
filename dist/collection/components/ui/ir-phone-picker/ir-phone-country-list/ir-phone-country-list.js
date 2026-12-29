import { Host, h } from "@stencil/core";
import { t } from "../../../../services/locale/t";
import { createCountrySearch } from "./country-search";
/**
 * The searchable list `ir-phone-picker` opens. It is only in the page while open, so a closed picker
 * costs no rows, and typing a phone number never renders this list again.
 */
export class IrPhoneCountryList {
    /** The countries to choose from. */
    countries = [];
    /** The country the number belongs to now. */
    selected;
    results = [];
    activeIndex = 0;
    /** Fires with the country the user picked. */
    countryPick;
    /** Fires when the user gives up with Escape. */
    countryCancel;
    search;
    searchField;
    combobox;
    listbox;
    componentWillLoad() {
        this.handleCountriesChange();
    }
    async componentDidLoad() {
        await this.searchField.updateComplete;
        const input = this.searchField?.input;
        if (!input)
            return;
        this.combobox = input;
        // The input sits in wa-input's shadow root, where ids from here do not resolve. Element references do.
        input.setAttribute('role', 'combobox');
        input.setAttribute('aria-label', this.searchLabel());
        input.setAttribute('aria-autocomplete', 'list');
        input.setAttribute('aria-expanded', 'true');
        input.ariaControlsElements = [this.listbox];
        this.showActiveOption();
        this.centerActiveOption();
        this.searchField.focus({ preventScroll: true });
    }
    componentDidRender() {
        this.showActiveOption();
    }
    handleCountriesChange() {
        this.search = createCountrySearch(this.countries);
        this.results = this.countries;
        this.activeIndex = Math.max(0, this.results.indexOf(this.selected));
    }
    searchLabel() {
        return t('Lcz_SearchCountry', { fallback: 'Search country' });
    }
    handleSearch = (event) => {
        event.stopPropagation();
        this.results = this.search(this.searchField.value ?? '');
        this.activeIndex = 0;
    };
    handleKeyDown = (event) => {
        const last = this.results.length - 1;
        switch (event.key) {
            case 'ArrowDown':
                this.activeIndex = this.activeIndex >= last ? 0 : this.activeIndex + 1;
                break;
            case 'ArrowUp':
                this.activeIndex = this.activeIndex <= 0 ? Math.max(0, last) : this.activeIndex - 1;
                break;
            case 'Enter':
                if (event.isComposing)
                    return;
                if (this.results[this.activeIndex])
                    this.countryPick.emit(this.results[this.activeIndex]);
                break;
            case 'Escape':
                this.countryCancel.emit();
                break;
            default:
                return;
        }
        // Handled here: a drawer or form around the picker must not close or submit as well.
        event.preventDefault();
        event.stopPropagation();
    };
    handleClick = (event) => {
        const option = event.target.closest('[role="option"]');
        if (option)
            this.countryPick.emit(this.results[Number(option.dataset.index)]);
    };
    /** Points assistive tech at the active option, and scrolls the list (never the page) to it. */
    showActiveOption() {
        const option = this.listbox?.querySelector('.option--active') ?? null;
        if (this.combobox)
            this.combobox.ariaActiveDescendantElement = option;
        if (!option)
            return;
        const { offsetTop: top, offsetHeight: height } = option;
        const { scrollTop, clientHeight } = this.listbox;
        if (top < scrollTop)
            this.listbox.scrollTop = top;
        else if (top + height > scrollTop + clientHeight)
            this.listbox.scrollTop = top + height - clientHeight;
    }
    /** Opens with the neighbours of the current country in view on both sides. */
    centerActiveOption() {
        const option = this.listbox?.querySelector('.option--active');
        if (option)
            this.listbox.scrollTop = option.offsetTop - (this.listbox.clientHeight - option.offsetHeight) / 2;
    }
    render() {
        const title = t('Lcz_SelectACountry', { fallback: 'Select a country' });
        return (h(Host, { key: 'fe594565b3b7739eef68b4e6048a61b0c1de7336', onKeyDown: this.handleKeyDown }, h("wa-input", { key: 'c209debb9ce6118ab08a38663d60aa5bb38ee146', class: "search", part: "search", size: "s", type: "text", autocomplete: "off", placeholder: this.searchLabel(), ref: el => (this.searchField = el), oninput: this.handleSearch, onchange: event => event.stopPropagation() }, h("wa-icon", { key: '120e75fd93980f266b669eb282b600b7777ab1e6', slot: "start", name: "magnifying-glass", "aria-hidden": "true" })), h("div", { key: 'cbcd1d704c9471a783dc0385eb899cf9891490fc', class: "listbox", part: "listbox", role: "listbox",
            // Browsers make scrollable areas a Tab stop. The options are reached from the search field.
            tabIndex: -1, "aria-label": title, ref: el => (this.listbox = el), onClick: this.handleClick,
            // Focus stays in the search field while the list is clicked or scrolled.
            onMouseDown: event => event.preventDefault() }, this.results.map((country, index) => (h("div", { key: country.id, class: { 'option': true, 'option--active': index === this.activeIndex }, part: "option", role: "option", "aria-selected": String(country === this.selected), "data-index": index }, h("img", { class: "flag", src: country.flag, alt: "", loading: "lazy", decoding: "async" }), h("span", { class: "name" }, country.name), h("bdi", { class: "dial-code", dir: "ltr" }, country.phone_prefix))))), h("p", { key: '139601c64698bc033e0eeb6d5e6e98a6f6a05f75', class: { 'empty': true, 'empty--visible': !this.results.length }, part: "empty", role: "status" }, this.results.length ? '' : t('Lcz_NoResultsFound', { fallback: 'No results found' }))));
    }
    static get is() { return "ir-phone-country-list"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-phone-country-list.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-phone-country-list.css"]
        };
    }
    static get properties() {
        return {
            "countries": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "ICountry[]",
                    "resolved": "ICountry[]",
                    "references": {
                        "ICountry": {
                            "location": "import",
                            "path": "@/models/IBooking",
                            "id": "src/models/IBooking.ts::ICountry",
                            "referenceLocation": "ICountry"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The countries to choose from."
                },
                "getter": false,
                "setter": false,
                "defaultValue": "[]"
            },
            "selected": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "ICountry",
                    "resolved": "ICountry",
                    "references": {
                        "ICountry": {
                            "location": "import",
                            "path": "@/models/IBooking",
                            "id": "src/models/IBooking.ts::ICountry",
                            "referenceLocation": "ICountry"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "The country the number belongs to now."
                },
                "getter": false,
                "setter": false
            }
        };
    }
    static get states() {
        return {
            "results": {},
            "activeIndex": {}
        };
    }
    static get events() {
        return [{
                "method": "countryPick",
                "name": "country-pick",
                "bubbles": false,
                "cancelable": true,
                "composed": false,
                "docs": {
                    "tags": [],
                    "text": "Fires with the country the user picked."
                },
                "complexType": {
                    "original": "ICountry",
                    "resolved": "ICountry",
                    "references": {
                        "ICountry": {
                            "location": "import",
                            "path": "@/models/IBooking",
                            "id": "src/models/IBooking.ts::ICountry",
                            "referenceLocation": "ICountry"
                        }
                    }
                }
            }, {
                "method": "countryCancel",
                "name": "country-cancel",
                "bubbles": false,
                "cancelable": true,
                "composed": false,
                "docs": {
                    "tags": [],
                    "text": "Fires when the user gives up with Escape."
                },
                "complexType": {
                    "original": "void",
                    "resolved": "void",
                    "references": {}
                }
            }];
    }
    static get watchers() {
        return [{
                "propName": "countries",
                "methodName": "handleCountriesChange"
            }];
    }
}
