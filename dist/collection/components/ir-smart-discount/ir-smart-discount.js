import { Host, h } from "@stencil/core";
import { nextRateParityRun } from "../ir-rate-parity-alert/utils";
import ApiClient from "../../models/ApiClient";
import { PropertyService } from "../../services/property.service";
import { RoomService } from "../../services/room.service";
import { LanguageSync } from "../../services/locale/language-sync";
import { LocaleController } from "../../services/locale/locale.controller";
import { SCREEN_TABLES } from "../../services/locale/screen-tables";
import { t } from "../../services/locale/t";
import { formatDate } from "../../utils/date/index";
import { showToast } from "../../utils/utils";
import { OptimizerDescription } from "./OptimizerDescription";
const ENABLED_KEY = 'SMART_PARITY_ENABLED';
const PERCENTAGE_KEY = 'SMART_PARITY_UNDERCUT_PCT';
/** The percentages offered: '0' matches the lowest price, '1' to '15' go under it. */
const PERCENTAGES = Array.from({ length: 16 }, (_, percentage) => String(percentage));
/**
 * Smart discount settings of a property, which hotels know as the Direct Rate Optimizer: whether its direct price follows
 * the lowest OTA price, and whether it matches it or by how many percent it stays under it. Its
 * Save button stores them, and so does calling `save()` or submitting the form it is in or that `form` names.
 *
 * @part card - The card around the settings. Set `--spacing` on it to change the space inside.
 * @part card-header - The top of the card.
 * @part card-header-content - Inside `card-header`: the row with the title and the switch.
 * @part card-heading - The title and its description.
 * @part card-title - The title, when `label` sets one.
 * @part card-title-heading - The `h4` around the title. Style `card-title` instead for the text, whose color can't be changed here.
 * @part card-description - The sentence under the title.
 * @part card-description-name - The feature's name in that sentence.
 * @part card-body - The inside of the card, under its header.
 * @part card-body-content - Inside `card-body`: holds the content, and the loader over it.
 * @part content - The dropdown, the note and the Save button. Set `max-inline-size` on it to change how wide they get.
 * @part loader - Covers the content while the settings load.
 * @part loader-spinner - The spinner in the loader.
 * @part loader-spinner-base - The spinner's drawing.
 * @part switch - The switch with its On or Off label.
 * @part switch-base - The wrapper inside the switch.
 * @part switch-control - The track of the switch.
 * @part switch-thumb - The knob of the switch.
 * @part switch-label - The label of the switch.
 * @part switch-name - What the switch turns on, only there for screen readers.
 * @part switch-state - The word On or Off.
 * @part switch-state-on - The same word, only while on.
 * @part select - The dropdown.
 * @part select-form-control - The wrapper inside the dropdown.
 * @part select-label - The dropdown's label, only there for screen readers.
 * @part select-input - The wrapper around the dropdown's box and its list.
 * @part select-combobox - The dropdown's box.
 * @part select-display-input - The chosen option's text.
 * @part select-expand-icon - The dropdown's arrow.
 * @part select-listbox - The list of options.
 * @part option - An option.
 * @part option-label - The text of an option.
 * @part option-checked-icon - The check mark of the chosen option.
 * @part callout - The note about the next update.
 * @part callout-icon - The wrapper around the note's icon.
 * @part callout-symbol - The note's icon.
 * @part callout-symbol-svg - The drawing of the note's icon.
 * @part callout-message - The text of the note.
 * @part save-button - The Save button's place in the content. Its look is on the parts below, named by `ir-custom-button`.
 * @part base - The Save button itself.
 * @part label - The Save button's text.
 * @part spinner - The Save button's spinner while saving.
 */
export class IrSmartDiscount {
    el;
    /** Authentication token issued by the PMS backend. Leave it out inside a component that already set one. */
    ticket;
    /** ID of the property (hotel) the settings belong to. */
    propertyid;
    /** Two-letter language code used for translations and API locale. */
    language = '';
    /** API base URL override. */
    baseurl;
    /** Id of the form whose submission saves the settings. Without it, the form around the component does, if there is one. */
    form;
    /** Title of the card. Without it, the card has none. */
    label;
    /** The card's look, as on `wa-card`. The default has no visible border, background or shadow. */
    appearance = 'plain';
    /** Leaves the switch out: saving then always turns the discount on. */
    hideSwitch = false;
    /** The settings as shown; null until they have loaded. */
    settings = null;
    /** Also until there is a property and a ticket to load with. */
    isLoading = true;
    /** Set by the first save, so an empty percentage isn't marked before the user is done. */
    showsErrors = false;
    apiClient = new ApiClient();
    roomService = new RoomService();
    propertyService = new PropertyService();
    /** Only passes `language` on, to switch the strings: the settings don't depend on the language. */
    languageSync = new LanguageSync(SCREEN_TABLES.smartDiscount, () => { });
    /** The settings as stored, so only what changed is saved. */
    stored = null;
    /** Drops a response that lands after a newer load started. */
    loadSeq = 0;
    /** The save on its way, which a second call joins. */
    pendingSave = null;
    formEl = null;
    connectedCallback() {
        this.attachForm();
    }
    componentWillLoad() {
        if (this.baseurl) {
            this.apiClient.setBaseUrl(this.baseurl);
        }
        this.load();
    }
    disconnectedCallback() {
        this.detachForm();
    }
    attachForm() {
        this.detachForm();
        this.formEl = this.form ? this.el.getRootNode().querySelector(`form[id="${CSS.escape(this.form)}"]`) : this.el.closest('form');
        this.formEl?.addEventListener('submit', this.handleFormSubmit);
    }
    detachForm() {
        this.formEl?.removeEventListener('submit', this.handleFormSubmit);
        this.formEl = null;
    }
    /** The browser would leave the page, and drop the requests with it. */
    handleFormSubmit = (e) => {
        e.preventDefault();
        this.save();
    };
    handlePropertyChange() {
        this.load();
    }
    languageChanged(next, previous) {
        this.languageSync.propChanged(next, previous);
    }
    async load() {
        const seq = ++this.loadSeq;
        this.settings = null;
        this.isLoading = true;
        this.showsErrors = false;
        if (this.ticket) {
            this.apiClient.setApiClient(this.ticket);
        }
        if (!this.propertyid || !this.apiClient.getToken()) {
            return;
        }
        try {
            // Every string has an English fallback, so the settings show without them too.
            const localeReady = LocaleController.load({ language: this.language, tables: SCREEN_TABLES.smartDiscount }).catch(error => console.error('Failed to load the smart discount strings', error));
            const [{ My_Result: property }] = await Promise.all([
                // Also refreshes the shared property store, so it asks for everything the calendar does: less would drop data other screens read.
                this.roomService.getExposedProperty({
                    id: this.propertyid,
                    language: LocaleController.language,
                    is_backend: true,
                    include_units_hk_status: true,
                    include_sales_rate_plans: true,
                }),
                localeReady,
            ]);
            if (seq === this.loadSeq) {
                this.stored = this.readSettings(property.extra_info);
                this.settings = this.hideSwitch ? { ...this.stored, [ENABLED_KEY]: '1' } : this.stored;
            }
        }
        catch (error) {
            // ir-interceptor already told the user.
            console.error('Failed to load the smart discount', error);
        }
        finally {
            if (seq === this.loadSeq) {
                this.isLoading = false;
            }
        }
    }
    readSettings(extras) {
        const valueOf = (key) => extras?.find(extra => extra.key === key)?.value;
        const percentage = valueOf(PERCENTAGE_KEY);
        return { [ENABLED_KEY]: valueOf(ENABLED_KEY) === '1' ? '1' : '0', [PERCENTAGE_KEY]: PERCENTAGES.includes(percentage) ? percentage : '' };
    }
    /** Turning the discount on takes a percentage. */
    get lacksPercentage() {
        return this.settings?.[ENABLED_KEY] === '1' && !this.settings[PERCENTAGE_KEY];
    }
    /**
     * Stores the settings that changed, each with its own request, and tells the user. Resolves to whether they are all
     * stored: false when the percentage is missing, a request failed, or there is nothing to save yet.
     */
    async save() {
        if (!this.settings) {
            return false;
        }
        this.showsErrors = true;
        if (this.lacksPercentage) {
            return false;
        }
        this.pendingSave ??= this.saveChanges().finally(() => (this.pendingSave = null));
        return this.pendingSave;
    }
    async saveChanges() {
        // What the user saved, whatever changes while the requests are on their way.
        const { settings, propertyid, loadSeq } = this;
        try {
            // Turning on comes last and turning off first, so the discount never runs on a percentage it wasn't meant to.
            const keys = settings[ENABLED_KEY] === '1' ? [PERCENTAGE_KEY, ENABLED_KEY] : [ENABLED_KEY, PERCENTAGE_KEY];
            for (const key of keys) {
                const value = settings[key];
                if (value === this.stored[key]) {
                    continue;
                }
                await this.propertyService.setAcExtra({ AC_ID: propertyid, EXTRA_KEY: key, EXTRA_VALUE: value });
                if (loadSeq !== this.loadSeq) {
                    return false;
                }
                this.stored = { ...this.stored, [key]: value };
            }
        }
        catch (error) {
            // ir-interceptor already told the user. What is stored stays so: saving again only sends the rest.
            console.error('Failed to save the smart discount', error);
            return false;
        }
        showToast({ type: 'success', title: t('Lcz_SavedSuccessfully', { fallback: 'Saved Successfully' }), description: '', position: 'top-right' });
        return true;
    }
    update(changes) {
        this.settings = { ...this.settings, ...changes };
    }
    describe(percentage) {
        return percentage === '0' ? t('Lcz_MatchLowestPrice', { fallback: 'Match lowest price' }) : t('Lcz_LowerByPercentage', { fallback: 'Lower by %1%', params: [percentage] });
    }
    renderSwitch(enabled) {
        return (h("wa-switch", { size: "l", part: "switch", exportparts: "base: switch-base, control: switch-control, thumb: switch-thumb, label: switch-label", class: `smart-discount__switch ${this.settings ? '' : 'smart-discount--hidden'}`, checked: enabled, defaultChecked: enabled, onchange: e => this.update({ [ENABLED_KEY]: e.target.checked ? '1' : '0' }) }, h("span", { part: "switch-name", class: "smart-discount__name" }, t('Lcz_DirectRateOptimizer', { fallback: 'Direct Rate Optimizer' })), ' ', h("span", { part: enabled ? 'switch-state switch-state-on' : 'switch-state', class: { 'smart-discount__state': true, 'smart-discount__state--on': enabled } }, enabled ? t('Lcz_SwitchOn', { fallback: 'On' }) : t('Lcz_Off', { fallback: 'Off' }))));
    }
    render() {
        const enabled = this.settings?.[ENABLED_KEY] === '1';
        const percentage = this.settings?.[PERCENTAGE_KEY] ?? '';
        return (h(Host, { key: '12dd619af6a4ed1544da79029011a6d799e02140' }, h("wa-card", { key: '88b9004221f933be0c637f4d7fcc9d1cb74bb3ed', part: "card", exportparts: "header: card-header, body: card-body,title:card-title", class: "smart-discount__card", appearance: this.appearance }, (this.label || !this.hideSwitch) && (h("div", { key: "header", slot: "header", part: "card-header-content", class: "smart-discount__header" }, this.label && (h("div", { key: '18dc27f11853719b322becde2ebd5d35c7573f97', part: "card-heading", class: "smart-discount__heading" }, h("h4", { key: 'bcd118c070447bc964ad090f0ce8a01f6908d2f3', part: "card-title-heading", class: "smart-discount__title" }, h("span", { key: '8ae68dce05c6b8a15c5d790ee96dd38296556b5c', part: "card-title", class: "smart-discount__title-text" }, this.label)), h(OptimizerDescription, { key: 'f9846b8271184e926f50b381228ed9f9a95c4667' }))), !this.hideSwitch && this.renderSwitch(enabled))), h("div", { key: '92df2463e3e4f402751800e2424780f6fe91cd7b', part: "card-body-content", class: "smart-discount__body" }, this.isLoading && (h("div", { key: "loader", part: "loader", class: "smart-discount__loader" }, h("wa-spinner", { key: 'ba409c33d16419788364dfd309dc1aa2cebf6a28', part: "loader-spinner", exportparts: "base: loader-spinner-base" }))), h("div", { key: "content", part: "content", class: { 'smart-discount__content': true, 'smart-discount--hidden': this.isLoading } }, h("wa-select", { key: this.describe('0'), part: "select", exportparts: "form-control: select-form-control, form-control-label: select-label, form-control-input: select-input, combobox: select-combobox, display-input: select-display-input, expand-icon: select-expand-icon, listbox: select-listbox", class: "smart-discount__percentage", size: "s", label: t('Lcz_DiscountPercentage', { fallback: 'Discount percentage' }), placeholder: t('Lcz_SelectPlaceholder', { fallback: 'Select...' }), "aria-invalid": String(this.showsErrors && this.lacksPercentage), disabled: !enabled, value: percentage, defaultValue: percentage, onchange: e => this.update({ [PERCENTAGE_KEY]: e.target.value }) }, PERCENTAGES.map(value => (h("wa-option", { key: value, value: value, part: "option", exportparts: "label: option-label, checked-icon: option-checked-icon" }, this.describe(value))))), h("wa-callout", { key: '04d6b6e00e1d698669cd0bf29ed25606c574dd41', variant: "brand", size: "s", part: "callout", exportparts: "icon: callout-icon, message: callout-message" }, h("wa-icon", { key: 'eb98e93313dbca93d73a3d4872bf562444bd1ee5', slot: "icon", name: "circle-info", part: "callout-symbol", exportparts: "svg: callout-symbol-svg" }), t('Lcz_AutomaticUpdatesTakeEffectOn', {
            fallback: 'Automatic updates will take effect on %1',
            params: [formatDate(nextRateParityRun(new Date()), 'dddd, D MMMM')],
        })), h("ir-custom-button", { key: 'c2f97714418d5c9adea75c501a676636387ab9f0', part: "save-button", variant: "brand", disabled: !this.settings, loading: !!this.pendingSave, onClickHandler: () => this.save() }, t('Lcz_Save', { fallback: 'Save' })))))));
    }
    static get is() { return "ir-smart-discount"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-smart-discount.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-smart-discount.css"]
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
                    "text": "Authentication token issued by the PMS backend. Leave it out inside a component that already set one."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "ticket"
            },
            "propertyid": {
                "type": "number",
                "mutable": false,
                "complexType": {
                    "original": "number",
                    "resolved": "number",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "ID of the property (hotel) the settings belong to."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "propertyid"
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
                    "text": "Two-letter language code used for translations and API locale."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "language",
                "defaultValue": "''"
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
                    "text": "API base URL override."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "baseurl"
            },
            "form": {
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
                    "text": "Id of the form whose submission saves the settings. Without it, the form around the component does, if there is one."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "form"
            },
            "label": {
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
                    "text": "Title of the card. Without it, the card has none."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "label"
            },
            "appearance": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "WaCard['appearance']",
                    "resolved": "\"accent\" | \"filled\" | \"filled-outlined\" | \"outlined\" | \"plain\"",
                    "references": {
                        "WaCard": {
                            "location": "global",
                            "id": "global::WaCard"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The card's look, as on `wa-card`. The default has no visible border, background or shadow."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "appearance",
                "defaultValue": "'plain'"
            },
            "hideSwitch": {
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
                    "text": "Leaves the switch out: saving then always turns the discount on."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "hide-switch",
                "defaultValue": "false"
            }
        };
    }
    static get states() {
        return {
            "settings": {},
            "isLoading": {},
            "showsErrors": {},
            "pendingSave": {}
        };
    }
    static get methods() {
        return {
            "save": {
                "complexType": {
                    "signature": "() => Promise<boolean>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<boolean>"
                },
                "docs": {
                    "text": "Stores the settings that changed, each with its own request, and tells the user. Resolves to whether they are all\nstored: false when the percentage is missing, a request failed, or there is nothing to save yet.",
                    "tags": []
                }
            }
        };
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "form",
                "methodName": "attachForm"
            }, {
                "propName": "ticket",
                "methodName": "handlePropertyChange"
            }, {
                "propName": "propertyid",
                "methodName": "handlePropertyChange"
            }, {
                "propName": "hideSwitch",
                "methodName": "handlePropertyChange"
            }, {
                "propName": "language",
                "methodName": "languageChanged"
            }];
    }
}
