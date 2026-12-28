'use strict';

var index = require('./index-DHtMR1k2.js');
var t = require('./t-DoQbzPaU.js');
var number = require('./number-CWfTdHj1.js');
require('./locales.store-CDGGdQYn.js');
require('./ir-date-DcgU6GRB.js');
require('./language-observer-DKp37LIu.js');
require('./moment-CdViwxPQ.js');
require('./_commonjsHelpers-BJu3ubxk.js');

/** Lower case, without accents, so `curacao` finds `Curaçao`. */
const fold = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
/** Prepares the list once, so that each key only compares strings. */
function createCountrySearch(countries) {
    const entries = countries.map(country => ({
        country,
        name: fold(country.name ?? ''),
        code: (country.code ?? '').toLowerCase(),
        dial: (country.phone_prefix ?? '').replace(/\D/g, ''),
    }));
    return query => {
        const text = fold(number.normalizeNumericInput(query)).trim();
        if (!text)
            return countries;
        if (/^[+\d]/.test(text)) {
            const digits = text.replace(/\D/g, '').replace(/^00/, '');
            return entries.filter(entry => entry.dial.startsWith(digits)).map(entry => entry.country);
        }
        // Closest first: the ISO code, then names that start with the text, then names that contain it.
        const ranked = [[], [], []];
        for (const { country, name, code } of entries) {
            if (code === text)
                ranked[0].push(country);
            else if (name.startsWith(text))
                ranked[1].push(country);
            else if (name.includes(text))
                ranked[2].push(country);
        }
        return ranked.flat();
    };
}

const irPhoneCountryListCss = () => `:host{display:flex;flex-direction:column;box-sizing:border-box;width:min(20rem, var(--auto-size-available-width, 100vw));max-height:min(300px, var(--auto-size-available-height, 300px));font:inherit;font-size:var(--wa-font-size-s);color:var(--wa-color-text-normal);background:var(--wa-color-surface-raised);border:var(--wa-border-style) var(--wa-border-width-s) var(--wa-color-surface-border);border-radius:var(--wa-border-radius-m);box-shadow:var(--wa-shadow-m);overflow:hidden}.search{flex:0 0 auto;padding:0.5rem}.listbox{position:relative;flex:1 1 auto;min-height:0;padding-block-end:0.5rem;overflow-y:auto;overscroll-behavior:contain}.option{display:flex;align-items:center;gap:0.75rem;box-sizing:border-box;min-height:2.25rem;padding:0 1em;line-height:var(--wa-line-height-condensed);cursor:pointer;user-select:none;-webkit-user-select:none;content-visibility:auto;contain-intrinsic-size:auto 2.25rem}@media (hover: hover){.option:not(.option--active):hover{background-color:var(--wa-color-neutral-fill-normal);color:var(--wa-color-neutral-on-normal)}}.option--active{background-color:var(--wa-color-brand-fill-loud);color:var(--wa-color-brand-on-loud)}.option[aria-selected='true'] .name{font-weight:var(--wa-font-weight-semibold)}@media (forced-colors: active){.option--active{outline:dashed 1px SelectedItem;outline-offset:-1px}}.flag{flex:0 0 auto;height:var(--wa-font-size-s);aspect-ratio:4/3;border-radius:3px}.name{flex:1 1 auto}.option:not(.option--active) .dial-code{color:var(--wa-color-text-quiet)}.empty{margin:0;color:var(--wa-color-text-quiet);text-align:center}.empty--visible{padding:0.5rem 1rem 1.25rem}`;

const IrPhoneCountryList = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.countryPick = index.createEvent(this, "country-pick", 1);
        this.countryCancel = index.createEvent(this, "country-cancel", 1);
    }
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
        return t.t('Lcz_SearchCountry', { fallback: 'Search country' });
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
        const title = t.t('Lcz_SelectACountry', { fallback: 'Select a country' });
        return (index.h(index.Host, { key: '6490bf2e00cc1e82ef99cede0a16a38e3db6da93', onKeyDown: this.handleKeyDown }, index.h("wa-input", { key: 'b449508ae162760a0115567b9277a64bf70e48e1', class: "search", part: "search", size: "s", type: "text", autocomplete: "off", placeholder: this.searchLabel(), ref: el => (this.searchField = el), oninput: this.handleSearch, onchange: event => event.stopPropagation() }, index.h("wa-icon", { key: 'd4134a9a065f35295e1ad1b2a9614df3e6fdb736', slot: "start", name: "magnifying-glass", "aria-hidden": "true" })), index.h("div", { key: '38bdf385e46e794ded15c80737b66fdf79596ae2', class: "listbox", part: "listbox", role: "listbox",
            // Browsers make scrollable areas a Tab stop. The options are reached from the search field.
            tabIndex: -1, "aria-label": title, ref: el => (this.listbox = el), onClick: this.handleClick,
            // Focus stays in the search field while the list is clicked or scrolled.
            onMouseDown: event => event.preventDefault() }, this.results.map((country, index$1) => (index.h("div", { key: country.id, class: { 'option': true, 'option--active': index$1 === this.activeIndex }, part: "option", role: "option", "aria-selected": String(country === this.selected), "data-index": index$1 }, index.h("img", { class: "flag", src: country.flag, alt: "", loading: "lazy", decoding: "async" }), index.h("span", { class: "name" }, country.name), index.h("bdi", { class: "dial-code", dir: "ltr" }, country.phone_prefix))))), index.h("p", { key: '73d37beb378e18fb1b6b78fb46574e9516d8f54d', class: { 'empty': true, 'empty--visible': !this.results.length }, part: "empty", role: "status" }, this.results.length ? '' : t.t('Lcz_NoResultsFound', { fallback: 'No results found' }))));
    }
    static get watchers() { return {
        "countries": [{
                "handleCountriesChange": 0
            }]
    }; }
};
IrPhoneCountryList.style = irPhoneCountryListCss();

exports.ir_phone_country_list = IrPhoneCountryList;
