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
            } }, getCityOffsetOptions(this.countryGmtOffset).map(option => (h("wa-option", { key: option.value, value: option.value }, option.label)))), h("ir-coordinate-fields", { latitude: latitude, longitude: longitude, onCoordinatesChange: e => this.updateDraft(e.detail) })));
    }
    render() {
        return (h(Host, { key: 'dc030ebc0f4515a3d762a34fdab526dcfd314394', "data-testid": "city-editor-drawer" }, h("ir-drawer", { key: '0ad7468cf5aa93b674e54c5b5ccb12b236280c93', style: { '--ir-drawer-width': '84rem' }, lightDismiss: false, label: this.isNew ? t('Lcz_NewCity', { fallback: 'New city' }) : t('Lcz_EditFieldAriaLabel', { fallback: 'Edit %1', params: [this.city?.name ?? ''] }), open: !!this.city, onDrawerHide: e => {
                e.stopPropagation();
                this.cityEditorClose.emit();
            } }, this.draft && (h("div", { key: '6c0feb6c509cf48534f18bccf16dc73c25752ada', class: "editor editor--split" }, h("section", { key: 'dfb74d5ac5658d6ca1e59c4d985a28eccafa176d', class: "editor__details", "aria-label": t('Lcz_General', { fallback: 'General' }) }, h("wa-card", { key: '0d80538b2139ec5e7bc9f72790bc9fc749a18cc0', appearance: "plain", class: "editor__card" }, this.renderForm())), h("section", { key: 'ab4cd54951563ccd1d6befdd00c90f4c0afcfb4f', class: "editor__lists", "aria-label": t('Lcz_PointsOfInterest', { fallback: 'POI' }) }, h("wa-card", { key: 'b2cc604260c0afb831fa420b754b9fd7bd59959d', appearance: "plain", class: "editor__card" }, h("h3", { key: '793e049d3a23f8804c5357b9872bc4616ba6cef1', slot: "header", class: "editor__heading" }, t('Lcz_PointsOfInterest', { fallback: 'POI' }), h(CountBadge, { key: '0b4be52e1e57bfa035de82cffa7d61088b558579', count: this.draft.pois.length })), h("ir-city-pois-table", { key: '08acd344fcf2b085525323e592f8b851657984cd', pois: this.draft.pois, onCreatePoi: () => (this.editedPoi = createBlankPoi(nextDraftId(this.draft.pois))), onEditPoi: e => (this.editedPoi = e.detail), onPoiChange: e => this.updateDraft({ pois: upsertById(this.draft.pois, e.detail) }), onRemovePoi: e => this.askToRemovePoi(e.detail) }))))), h("div", { key: '6ad0f9a9c05fbc7ed0166a3673624058a1f3c278', slot: "footer", class: "editor__footer" }, h("ir-custom-button", { key: 'dfb9cf5dab862f68aa706dd0bb9b2879443c75dc', size: "m", "data-drawer": "close", appearance: "filled", variant: "neutral" }, t('Lcz_Cancel', { fallback: 'Cancel' })), h("ir-custom-button", { key: '7c4722de04dcb3e2a9eab7171fee595f040e9465', size: "m", type: "submit", form: this.formId, appearance: "accent", variant: "brand" }, t('Lcz_Done', { fallback: 'Done' })))), h("ir-poi-editor-dialog", { key: '53b469ae4c259a6547a1af13c132e56d8c107d50', poi: this.editedPoi, isNew: !this.draft?.pois.some(poi => poi.id === this.editedPoi?.id), onPoiDone: e => {
                this.updateDraft({ pois: upsertById(this.draft.pois, e.detail) });
                this.editedPoi = null;
            }, onPoiEditorClose: () => (this.editedPoi = null) }), h("ir-removal-dialog", { key: '3f83a836fa48abce064f16dc987eee2318720d11', removal: this.removal, onRemovalDialogClose: e => {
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
