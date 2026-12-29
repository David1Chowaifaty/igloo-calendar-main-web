import { Host, h } from "@stencil/core";
import { createColumnHelper } from "@tanstack/table-core";
import { PoiBaseSchema } from "../../../../../services/countries/index";
import { inputEditor, selectEditor } from "../../../../ui/ir-editable-cell/editors";
import { t } from "../../../../../services/locale/t";
import { parseCoordinateCell } from "../../../coordinate";
import { AddAction, MapAction, RowAction } from "../../../row-action";
import { ACTIONS_COLUMN, INITIAL_TABLE_VIEW, SearchableTable, sortByNumber } from "../../../searchable-table";
/** Every way to type a point of interest. Having none is not one of them. */
const TYPE_CHOICES = {
    pickup: { is_pickup_location: true, is_area: false },
    area: { is_pickup_location: false, is_area: true },
    both: { is_pickup_location: true, is_area: true },
};
export class IrCityPoisTable {
    pois = [];
    view = INITIAL_TABLE_VIEW;
    createPoi;
    editPoi;
    removePoi;
    /** A point of interest edited in the table itself, with the change applied. */
    poiChange;
    columnHelper = createColumnHelper();
    getTypes(poi) {
        return [poi.is_pickup_location && t('Lcz_PickupLocation', { fallback: 'Pick-up location' }), poi.is_area && t('Lcz_Area', { fallback: 'Area' })].filter(Boolean);
    }
    getTypeChoice(poi) {
        return Object.keys(TYPE_CHOICES).find(key => TYPE_CHOICES[key].is_pickup_location === poi.is_pickup_location && TYPE_CHOICES[key].is_area === poi.is_area);
    }
    coordinateColumn(field, label) {
        return this.columnHelper.accessor(field, {
            header: label,
            sortingFn: sortByNumber(poi => poi[field]),
            cell: info => (h("ir-editable-cell", { label: label, value: String(info.getValue()), editor: inputEditor({ inputmode: 'decimal' }), validate: text => parseCoordinateCell(field, text) !== null, onCellCommit: e => this.poiChange.emit({ ...info.row.original, ...parseCoordinateCell(field, e.detail) }) }, info.getValue())),
        });
    }
    /** Built on render so the headers follow a language switch. */
    get columns() {
        const typeOptions = Object.entries(TYPE_CHOICES).map(([value, types]) => ({ value, label: this.getTypes(types).join(', ') }));
        return [
            this.columnHelper.accessor('name', {
                header: t('Lcz_Name', { fallback: 'Name' }),
                cell: info => (h("ir-editable-cell", { label: t('Lcz_Name', { fallback: 'Name' }), value: info.getValue(), validate: text => PoiBaseSchema.shape.name.safeParse(text).success, onCellCommit: e => this.poiChange.emit({ ...info.row.original, name: e.detail }) }, info.getValue())),
            }),
            this.coordinateColumn('latitude', t('Lcz_Latitude', { fallback: 'Latitude' })),
            this.coordinateColumn('longitude', t('Lcz_Longitude', { fallback: 'Longitude' })),
            this.columnHelper.accessor(poi => this.getTypes(poi).join(', '), {
                id: 'type',
                header: t('Lcz_Type', { fallback: 'Type' }),
                cell: info => (h("ir-editable-cell", { class: "poi__type-cell", label: t('Lcz_Type', { fallback: 'Type' }), value: this.getTypeChoice(info.row.original), editor: selectEditor({ options: typeOptions }), onCellCommit: e => this.poiChange.emit({ ...info.row.original, ...TYPE_CHOICES[e.detail] }) }, h("span", { class: "poi__types" }, this.getTypes(info.row.original).map(type => (h("wa-tag", { key: type, size: "s", variant: "neutral", appearance: "outlined" }, type)))))),
            }),
            this.columnHelper.display({
                id: ACTIONS_COLUMN,
                header: '',
                cell: info => {
                    const poi = info.row.original;
                    return (h("div", { class: "row-actions" }, h(MapAction, { place: poi }), h(RowAction, { icon: "edit", label: t('Lcz_EditFieldAriaLabel', { fallback: 'Edit %1', params: [poi.name] }), onAction: () => this.editPoi.emit(poi) }), h(RowAction, { icon: "trash-can", label: t('Lcz_RemoveFile', { fallback: 'Remove %1', params: [poi.name] }), onAction: () => this.removePoi.emit(poi) })));
                },
            }),
        ];
    }
    render() {
        return (h(Host, { key: '6769583d9e888fa3988c762342c8b5da5975cfeb' }, h(SearchableTable, { key: '63bf9c21550b5ce275590f651d640a59d7263825', rows: this.pois, columns: this.columns, view: this.view, onViewChange: view => (this.view = view), searchLabel: t('Lcz_SearchPointsOfInterest', { fallback: 'Search POIs' }), recordLabel: t('Lcz_PointsOfInterestRecordLabel', { fallback: 'POIs' }), emptyIcon: "location-dot", emptyMessage: t('Lcz_NoPointsOfInterestYet', { fallback: 'No POIs yet' }), action: h(AddAction, { label: t('Lcz_NewPointOfInterest', { fallback: 'New POI' }), onAction: () => this.createPoi.emit() }) })));
    }
    static get is() { return "ir-city-pois-table"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-city-pois-table.css", "../../../searchable-table.css", "../../../../../common/table.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-city-pois-table.css", "../../../searchable-table.css", "../../../../../common/table.css"]
        };
    }
    static get properties() {
        return {
            "pois": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "Poi[]",
                    "resolved": "{ name?: string; id?: number; latitude?: number; longitude?: number; is_pickup_location?: boolean; is_area?: boolean; }[]",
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
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "defaultValue": "[]"
            }
        };
    }
    static get states() {
        return {
            "view": {}
        };
    }
    static get events() {
        return [{
                "method": "createPoi",
                "name": "createPoi",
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
            }, {
                "method": "editPoi",
                "name": "editPoi",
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
                "method": "removePoi",
                "name": "removePoi",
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
                "method": "poiChange",
                "name": "poiChange",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "A point of interest edited in the table itself, with the change applied."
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
            }];
    }
}
