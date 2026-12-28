import { Host, h } from "@stencil/core";
import { v4 } from "uuid";
import * as z from "zod";
import { PoiBaseSchema, PoiSchema, hasPoiType } from "../../../../../services/countries/index";
import { t } from "../../../../../services/locale/t";
/** Edits one point of interest of the city draft. */
export class IrPoiEditorDialog {
    /** The point of interest to edit. The dialog is open while this is set. */
    poi = null;
    isNew = false;
    draft = null;
    poiDone;
    poiEditorClose;
    formId = `poi-form__id-${v4()}`;
    /** Validates whether a type is ticked. The message is read on failure, so it follows the language. */
    typeSchema = z.boolean().superRefine((hasType, ctx) => {
        if (!hasType)
            ctx.addIssue({ code: z.ZodIssueCode.custom, message: t('Lcz_SelectAtLeastOneType', { fallback: 'Select at least one type' }) });
    });
    handlePoiChange(poi) {
        this.draft = poi ? { ...poi } : null;
    }
    updateDraft(changes) {
        this.draft = { ...this.draft, ...changes };
    }
    submit() {
        const result = PoiSchema.safeParse(this.draft);
        if (result.success)
            this.poiDone.emit(result.data);
    }
    renderType(field, label) {
        return (h("wa-checkbox", { size: "s", checked: this.draft[field], defaultChecked: this.draft[field], onchange: e => this.updateDraft({ [field]: e.target.checked }) }, label));
    }
    renderForm() {
        const { name, latitude, longitude } = this.draft;
        return (h("form", { id: this.formId, class: "poi-editor__form", onSubmit: e => {
                e.preventDefault();
                this.submit();
            } }, h("ir-validator", { schema: PoiBaseSchema.shape.name, value: name, valueEvent: "text-change input input-change" }, h("ir-input", { label: t('Lcz_Name', { fallback: 'Name' }), value: name, "onText-change": (e) => this.updateDraft({ name: e.detail }) })), h("ir-coordinate-fields", { latitude: latitude, longitude: longitude, onCoordinatesChange: e => this.updateDraft(e.detail) }), h("div", { class: "poi-editor__type" }, h("span", { class: "poi-editor__label", "aria-hidden": "true" }, t('Lcz_Type', { fallback: 'Type' })), h("ir-validator", { schema: this.typeSchema, value: hasPoiType(this.draft), valueEvent: "", showErrorMessage: true }, h("div", { class: "poi-editor__types", role: "group", "aria-label": t('Lcz_Type', { fallback: 'Type' }) }, this.renderType('is_pickup_location', t('Lcz_IsPickupLocation', { fallback: 'Is a pick-up location' })), this.renderType('is_area', t('Lcz_AreaToIncludeHotels', { fallback: 'Area (to include hotels)' })))))));
    }
    render() {
        return (h(Host, { key: '2b7f1d1e6e5a3be0495b8b04a4d4076b72cea190', "data-testid": "poi-editor-dialog" }, h("ir-dialog", { key: '0a06e3be8e6cfb08d3dd9ff33109b170e936e758', label: this.isNew ? t('Lcz_NewPointOfInterest', { fallback: 'New POI' }) : t('Lcz_EditFieldAriaLabel', { fallback: 'Edit %1', params: [this.poi?.name ?? ''] }), open: !!this.poi, lightDismiss: false, onIrDialogHide: e => {
                e.stopPropagation();
                this.poiEditorClose.emit();
            } }, this.draft && this.renderForm(), h("div", { key: '33f6264248263c456d88c9867f0fe3e685d064f3', slot: "footer", class: "ir-dialog__footer" }, h("ir-custom-button", { key: '1b159d72d6830e6ecfb135a11092702e1689c6f3', size: "m", "data-dialog": "close", appearance: "filled", variant: "neutral" }, t('Lcz_Cancel', { fallback: 'Cancel' })), h("ir-custom-button", { key: '8594d43ac24094ed5d17397ba370d1c55657fbd6', size: "m", type: "submit", form: this.formId, appearance: "accent", variant: "brand" }, t('Lcz_Done', { fallback: 'Done' }))))));
    }
    static get is() { return "ir-poi-editor-dialog"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-poi-editor-dialog.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-poi-editor-dialog.css"]
        };
    }
    static get properties() {
        return {
            "poi": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "Poi | null",
                    "resolved": "{ name?: string; id?: number; latitude?: number; longitude?: number; is_pickup_location?: boolean; is_area?: boolean; }",
                    "references": {
                        "Poi": {
                            "location": "import",
                            "path": "@/services/countries",
                            "id": "src/services/countries/index.ts::Poi",
                            "referenceLocation": "Poi"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The point of interest to edit. The dialog is open while this is set."
                },
                "getter": false,
                "setter": false,
                "defaultValue": "null"
            },
            "isNew": {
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
                "reflect": false,
                "attribute": "is-new",
                "defaultValue": "false"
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
                "method": "poiDone",
                "name": "poiDone",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "complexType": {
                    "original": "Poi",
                    "resolved": "{ name?: string; id?: number; latitude?: number; longitude?: number; is_pickup_location?: boolean; is_area?: boolean; }",
                    "references": {
                        "Poi": {
                            "location": "import",
                            "path": "@/services/countries",
                            "id": "src/services/countries/index.ts::Poi",
                            "referenceLocation": "Poi"
                        }
                    }
                }
            }, {
                "method": "poiEditorClose",
                "name": "poiEditorClose",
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
    static get watchers() {
        return [{
                "propName": "poi",
                "methodName": "handlePoiChange"
            }];
    }
}
