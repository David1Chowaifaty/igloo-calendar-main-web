import { Host, h } from "@stencil/core";
import { v4 } from "uuid";
import { CitySchema } from "../../../../services/countries/index";
import { t } from "../../../../services/locale/t";
import { toPermalink } from "../../../ui/ir-input/masks";
import { CountBadge } from "../../count-badge";
import { nextDraftId, removeById, upsertById } from "../../draft-items";
import { COUNTRY_DEFAULT_OFFSET, getCityOffsetOptions } from "../../gmt-offset";
import { returnToRefusedEdit } from "../../../ui/ir-editable-cell/refused-edit";
const TEXT_EVENTS = 'text-change input input-change';
const createBlankPoi = (id) => ({ id, name: '', latitude: null, longitude: null, is_pickup_location: false, is_area: false });
/** Edits one city of the country draft. Hands the result back on Done; the country's Save persists it. */
export class IrCityEditorDrawer {
    el;
    /** The city to edit. The drawer is open while this is set. */
    city = null;
    isNew = false;
    countryGmtOffset;
    /** The offsets a city can have of its own. */
    gmtOffsets = [];
    draft = null;
    /** The point of interest open in its dialog. */
    editedPoi = null;
    /** The removal waiting for the user's confirmation. */
    removal = null;
    cityDone;
    cityEditorClose;
    formId = `city-form__id-${v4()}`;
    handleCityChange(city) {
        this.draft = city ? structuredClone(city) : null;
    }
    updateDraft(changes) {
        this.draft = { ...this.draft, ...changes };
    }
    askToRemovePoi(poi) {
        this.removal = {
            message: t('Lcz_AreYouSureDeleteNamed', { fallback: 'Are you sure you want to delete %1?', params: [poi.name] }),
            confirmLabel: t('Lcz_Delete', { fallback: 'Delete' }),
            apply: () => this.updateDraft({ pois: removeById(this.draft.pois, poi.id) }),
        };
    }
    submit() {
        if (returnToRefusedEdit(this.el))
            return;
        const { permalink } = this.draft;
        // Enter submits before the mask has tidied the text. One that was not edited stays as it is: it may be in use.
        const result = CitySchema.safeParse({ ...this.draft, permalink: permalink === this.city.permalink ? permalink : toPermalink(permalink) });
        if (result.success)
            this.cityDone.emit(result.data);
    }
    renderForm() {
        const { name, permalink, gmt_offset, latitude, longitude } = this.draft;
        const offsetValue = gmt_offset?.toString() ?? COUNTRY_DEFAULT_OFFSET;
        return (h("form", { id: this.formId, class: "editor__form", onSubmit: e => {
                e.preventDefault();
                this.submit();
            } }, h("h3", { class: "editor__heading" }, t('Lcz_General', { fallback: 'General' })), h("ir-validator", { class: "editor__field--wide", schema: CitySchema.shape.name, value: name, valueEvent: TEXT_EVENTS }, h("ir-input", { label: t('Lcz_Name', { fallback: 'Name' }), value: name, "onText-change": (e) => this.updateDraft({ name: e.detail }) })), h("ir-validator", { class: "editor__field--wide", schema: CitySchema.shape.permalink, value: permalink, valueEvent: TEXT_EVENTS }, h("ir-input", { label: t('Lcz_Permalink', { fallback: 'Permalink' }), mask: "permalink", value: permalink, "onText-change": (e) => this.updateDraft({ permalink: e.detail }) })), h("wa-select", { class: "editor__field--wide", size: "s", label: t('Lcz_GmtOffset', { fallback: 'GMT offset' }), value: offsetValue, defaultValue: offsetValue, onchange: e => {
                const value = e.target.value;
                this.updateDraft({ gmt_offset: value === COUNTRY_DEFAULT_OFFSET ? null : Number(value) });
            } }, getCityOffsetOptions(this.countryGmtOffset, this.gmtOffsets).map(option => (h("wa-option", { key: option.value, value: option.value }, option.label)))), h("ir-coordinate-fields", { latitude: latitude, longitude: longitude, onCoordinatesChange: e => this.updateDraft(e.detail) })));
    }
    render() {
        return (h(Host, { key: 'fd94a5be78cd866c8637c666aaa7e7fad6dc42b6', "data-testid": "city-editor-drawer" }, h("ir-drawer", { key: '60db9befad24b69e52130cf58bf7c94c07797f36', style: { '--ir-drawer-width': '84rem' }, lightDismiss: false, label: this.isNew ? t('Lcz_NewCity', { fallback: 'New city' }) : t('Lcz_EditFieldAriaLabel', { fallback: 'Edit %1', params: [this.city?.name ?? ''] }), open: !!this.city, onDrawerHide: e => {
                e.stopPropagation();
                this.cityEditorClose.emit();
            } }, this.draft && (h("div", { key: 'e25da855477a61d013eb73cf194303e57bc6c1ad', class: "editor editor--split" }, h("section", { key: '75619af9a0bdd4635bca0eba3a316ef669879e0c', class: "editor__details", "aria-label": t('Lcz_General', { fallback: 'General' }) }, h("wa-card", { key: 'f5fd9984fc282ea27c4c0cca52172850010f7984', appearance: "plain", class: "editor__card" }, this.renderForm())), h("section", { key: '417a069fec538004b3626878e9eb33861c7c4905', class: "editor__lists", "aria-label": t('Lcz_PointsOfInterest', { fallback: 'POI' }) }, h("wa-card", { key: '09d3e3ea37ab26e335c436ed57d9f21d5c5addd0', appearance: "plain", class: "editor__card" }, h("h3", { key: '44d17eebb78fb4d0e322bbe1f80515641541ecdc', slot: "header", class: "editor__heading" }, t('Lcz_PointsOfInterest', { fallback: 'POI' }), h(CountBadge, { key: 'd068a387d1c4bf14c7ab4c8ba85be5c66eecde0f', count: this.draft.pois.length })), h("ir-city-pois-table", { key: 'b84255155c87aecc72795ad51efe103a17612563', pois: this.draft.pois, onCreatePoi: () => (this.editedPoi = createBlankPoi(nextDraftId(this.draft.pois))), onEditPoi: e => (this.editedPoi = e.detail), onPoiChange: e => this.updateDraft({ pois: upsertById(this.draft.pois, e.detail) }), onRemovePoi: e => this.askToRemovePoi(e.detail) }))))), h("div", { key: 'd727a99a5fbc8aa7fdc9083a4af2ff7730da2de1', slot: "footer", class: "editor__footer" }, h("ir-custom-button", { key: '327b92ec7a9d0da621325e7c4c949846d624e695', size: "m", "data-drawer": "close", appearance: "filled", variant: "neutral" }, t('Lcz_Cancel', { fallback: 'Cancel' })), h("ir-custom-button", { key: '9482675443c6955722781253abf078258e42ff11', size: "m", type: "submit", form: this.formId, appearance: "accent", variant: "brand" }, t('Lcz_Done', { fallback: 'Done' })))), h("ir-poi-editor-dialog", { key: 'e3dc3f23611e361d244ef6df98e2adb522da24d4', poi: this.editedPoi, isNew: !this.draft?.pois.some(poi => poi.id === this.editedPoi?.id), onPoiDone: e => {
                this.updateDraft({ pois: upsertById(this.draft.pois, e.detail) });
                this.editedPoi = null;
            }, onPoiEditorClose: () => (this.editedPoi = null) }), h("ir-removal-dialog", { key: '84090ceaa89921ab206b3426cfc2d2d65d356c1d', removal: this.removal, onRemovalDialogClose: e => {
                e.stopPropagation();
                this.removal = null;
            } })));
    }
    static get is() { return "ir-city-editor-drawer"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-city-editor-drawer.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-city-editor-drawer.css"]
        };
    }
    static get properties() {
        return {
            "city": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "City | null",
                    "resolved": "{ name?: string; id?: number; permalink?: string; latitude?: number; longitude?: number; gmt_offset?: number; pois?: { name?: string; id?: number; latitude?: number; longitude?: number; is_pickup_location?: boolean; is_area?: boolean; }[]; }",
                    "references": {
                        "City": {
                            "location": "import",
                            "path": "@/services/countries",
                            "id": "src/services/countries/index.ts::City",
                            "referenceLocation": "City"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The city to edit. The drawer is open while this is set."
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
            },
            "countryGmtOffset": {
                "type": "number",
                "mutable": false,
                "complexType": {
                    "original": "number | null",
                    "resolved": "number",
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
                "attribute": "country-gmt-offset"
            },
            "gmtOffsets": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "number[]",
                    "resolved": "number[]",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The offsets a city can have of its own."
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
            "editedPoi": {},
            "removal": {}
        };
    }
    static get events() {
        return [{
                "method": "cityDone",
                "name": "cityDone",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "complexType": {
                    "original": "City",
                    "resolved": "{ name?: string; id?: number; permalink?: string; latitude?: number; longitude?: number; gmt_offset?: number; pois?: { name?: string; id?: number; latitude?: number; longitude?: number; is_pickup_location?: boolean; is_area?: boolean; }[]; }",
                    "references": {
                        "City": {
                            "location": "import",
                            "path": "@/services/countries",
                            "id": "src/services/countries/index.ts::City",
                            "referenceLocation": "City"
                        }
                    }
                }
            }, {
                "method": "cityEditorClose",
                "name": "cityEditorClose",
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
                "propName": "city",
                "methodName": "handleCityChange"
            }];
    }
}
