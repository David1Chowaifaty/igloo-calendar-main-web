import { h } from "@stencil/core";
import { CountrySchema } from "../../../../services/countries/index";
import { t } from "../../../../services/locale/t";
import { getOffsetOptions } from "../../gmt-offset";
const TEXT_EVENTS = 'text-change input input-change';
/** The country's own fields. Controlled: the drawer owns the draft and handles the submit. */
export class IrCountryEditorForm {
    formId;
    country;
    setup;
    countryFieldChange;
    countryFormSubmit;
    renderTextField(field, label) {
        return (h("ir-validator", { schema: CountrySchema.shape[field], value: this.country[field], valueEvent: TEXT_EVENTS }, h("ir-input", { class: { 'country-form__dial-code': field === 'phone_prefix' }, label: label, value: this.country[field], "onText-change": (e) => this.countryFieldChange.emit({ [field]: e.detail }) })));
    }
    render() {
        const { gmt_offset, currency, level_two_naming } = this.country;
        return (h("form", { key: '70b90ebb960e8c0cf4d68b9774a7a30baab94701', id: this.formId, class: "editor__form", onSubmit: e => {
                e.preventDefault();
                this.countryFormSubmit.emit();
            } }, h("h3", { key: 'e95a096d67326f6e2288fc88958ad805bf498580', class: "editor__heading" }, t('Lcz_General', { fallback: 'General' })), this.renderTextField('ref', t('Lcz_Reference', { fallback: 'Reference' })), this.renderTextField('english_name', t('Lcz_EnglishName', { fallback: 'English name' })), this.renderTextField('abbreviation', t('Lcz_Abbreviation', { fallback: 'Abbreviation' })), this.renderTextField('phone_prefix', t('Lcz_DialCode', { fallback: 'Dial code' })), h("ir-validator", { key: '9d6ddda597232e38a0ced7d1180147d75aea8dfa', schema: CountrySchema.shape.gmt_offset, value: gmt_offset, valueEvent: "" }, h("wa-select", { key: '6b9d6d09e3fa5690ad2b3375c6a35fe037b50a75', size: "s", label: t('Lcz_GmtOffset', { fallback: 'GMT offset' }), value: gmt_offset?.toString(), defaultValue: gmt_offset?.toString(), onchange: e => this.countryFieldChange.emit({ gmt_offset: Number(e.target.value) }) }, getOffsetOptions(this.setup.gmtOffsets).map(option => (h("wa-option", { key: option.value, value: option.value }, option.label))))), h("ir-validator", { key: '1292bcb08bb8d5b28c83ea3be4b9886a0ccbe6f8', schema: CountrySchema.shape.currency, value: currency, valueEvent: "" }, h("wa-select", { key: '018a817623a4cec9ef80a3fbf59aec362eaaa83d', size: "s", label: t('Lcz_BaseCurrency', { fallback: 'Base currency' }), value: currency?.id.toString(), defaultValue: currency?.id.toString(), onchange: e => {
                const id = e.target.value;
                this.countryFieldChange.emit({ currency: this.setup.currencies.find(c => c.id.toString() === id) ?? null });
            } }, this.setup.currencies.map(c => (h("wa-option", { key: c.id, value: c.id.toString() }, c.code))))), h("wa-select", { key: '03eecc17987a17ef2e297dea9f2be09397ad06fd', class: "editor__field--wide country-form__naming", size: "s", withClear: true, label: t('Lcz_LevelTwoNaming', { fallback: 'Level 2 naming' }), value: level_two_naming?.code, defaultValue: level_two_naming?.code, onchange: e => {
                const code = e.target.value;
                this.countryFieldChange.emit({ level_two_naming: this.setup.levelTwoNamings.find(l => l.code === code) ?? null });
            } }, this.setup.levelTwoNamings.map(l => (h("wa-option", { key: l.code, value: l.code }, l.description))))));
    }
    static get is() { return "ir-country-editor-form"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-country-editor-form.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-country-editor-form.css"]
        };
    }
    static get properties() {
        return {
            "formId": {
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
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "form-id"
            },
            "country": {
                "type": "unknown",
                "mutable": false,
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
            "setup": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "CountrySetup",
                    "resolved": "CountrySetup",
                    "references": {
                        "CountrySetup": {
                            "location": "import",
                            "path": "../../types",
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
            }
        };
    }
    static get events() {
        return [{
                "method": "countryFieldChange",
                "name": "countryFieldChange",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "complexType": {
                    "original": "Partial<Country>",
                    "resolved": "{ id?: number; currency?: { code?: string; id?: number; }; phone_prefix?: string; ref?: string; gmt_offset?: number; english_name?: string; abbreviation?: string; level_two_naming?: { code?: string; description?: string; }; cities?: { name?: string; id?: number; permalink?: string; latitude?: number; longitude?: number; gmt_offset?: number; pois?: { name?: string; id?: number; latitude?: number; longitude?: number; is_pickup_location?: boolean; is_area?: boolean; }[]; }[]; marketplaces?: { name?: string; id?: number; }[]; }",
                    "references": {
                        "Partial": {
                            "location": "global",
                            "id": "global::Partial"
                        },
                        "Country": {
                            "location": "import",
                            "path": "@/services/countries",
                            "id": "src/services/countries/index.ts::Country",
                            "referenceLocation": "Country"
                        }
                    }
                }
            }, {
                "method": "countryFormSubmit",
                "name": "countryFormSubmit",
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
}
