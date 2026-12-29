import { Host, h } from "@stencil/core";
import ApiClient from "../../models/ApiClient";
import { PropertyService } from "../../services/property.service";
import { RoomService } from "../../services/room.service";
import { LanguageSync } from "../../services/locale/language-sync";
import { LocaleController } from "../../services/locale/locale.controller";
import { SCREEN_TABLES } from "../../services/locale/screen-tables";
import { t } from "../../services/locale/t";
import { showToast } from "../../utils/utils";
const ENABLED_KEY = 'SMART_PARITY_ENABLED';
const PERCENTAGE_KEY = 'SMART_PARITY_UNDERCUT_PCT';
/** The percentages offered: '1' to '15'. */
const PERCENTAGES = Array.from({ length: 15 }, (_, index) => String(index + 1));
/**
 * Smart discount settings of a property: whether its direct price follows the lowest OTA price, and by how many percent
 * it stays under it. It has no button of its own: call `save()`, or submit the form it is in or that `form` names.
 *
 * @part card - The card around the settings: plain, without side padding.
 * @part card-body - The inside of the card. Set `padding` on it to give the settings room.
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
    /** The settings as shown; null until they have loaded. */
    settings = null;
    isLoading = false;
    /** Set by the first save, so an empty percentage isn't marked before the user is done. */
    showsErrors = false;
    /** Emitted with `true` once the settings have loaded and can be saved, and with `false` when others start loading. */
    smartDiscountReadyChange;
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
        if (this.settings) {
            this.settings = null;
            this.smartDiscountReadyChange.emit(false);
        }
        this.isLoading = false;
        this.showsErrors = false;
        if (this.ticket) {
            this.apiClient.setApiClient(this.ticket);
        }
        if (!this.propertyid || !this.apiClient.getToken()) {
            return;
        }
        this.isLoading = true;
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
                this.settings = this.stored;
                this.smartDiscountReadyChange.emit(true);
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
    render() {
        const enabled = this.settings?.[ENABLED_KEY] === '1';
        const percentage = this.settings?.[PERCENTAGE_KEY];
        return (h(Host, { key: '97ab26a1a9aa70d8a519668f132033fc9060a5b7' }, h("wa-card", { key: '8b9dfe2f343edee3cb6519eaaa7696a7da9c4f06', part: "card", exportparts: "body: card-body", class: "smart-discount__card", appearance: "plain" }, this.isLoading && h("wa-spinner", { key: '784cc40774c616e4b12975b9e463078b297d87ae' }), this.settings && [
            h("wa-switch", { key: "enabled", checked: enabled, defaultChecked: enabled, onchange: e => this.update({ [ENABLED_KEY]: e.target.checked ? '1' : '0' }) }, t('Lcz_SmartDiscount', { fallback: 'Smart discount' })),
            h("wa-select", { key: "percentage", size: "s", label: t('Lcz_DiscountPercentage', { fallback: 'Discount percentage' }), hint: t('Lcz_SmartDiscountPercentageHint', { fallback: 'Your direct price will be lower than the lowest OTA price found by this percentage.' }), placeholder: t('Lcz_SelectPlaceholder', { fallback: 'Select...' }), "aria-invalid": String(this.showsErrors && this.lacksPercentage), value: percentage, defaultValue: percentage, onchange: e => this.update({ [PERCENTAGE_KEY]: e.target.value }) }, PERCENTAGES.map(value => (h("wa-option", { key: value, value: value }, value))), h("span", { key: 'f8e8e667ff540e9d9baa3e2920d8048adb00f381', slot: "end" }, "%")),
        ])));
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
            }
        };
    }
    static get states() {
        return {
            "settings": {},
            "isLoading": {},
            "showsErrors": {}
        };
    }
    static get events() {
        return [{
                "method": "smartDiscountReadyChange",
                "name": "smartDiscountReadyChange",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted with `true` once the settings have loaded and can be saved, and with `false` when others start loading."
                },
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                }
            }];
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
                "propName": "language",
                "methodName": "languageChanged"
            }];
    }
}
