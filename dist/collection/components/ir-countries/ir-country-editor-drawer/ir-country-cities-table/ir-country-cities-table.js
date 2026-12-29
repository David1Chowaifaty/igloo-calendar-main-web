import { Host, h } from "@stencil/core";
import { createColumnHelper } from "@tanstack/table-core";
import { CitySchema } from "../../../../services/countries/index";
import { inputEditor, selectEditor } from "../../../ui/ir-editable-cell/editors";
import { t } from "../../../../services/locale/t";
import { toPermalink } from "../../../ui/ir-input/masks";
import { parseCoordinateCell } from "../../coordinate";
import { COUNTRY_DEFAULT_OFFSET, formatGmtOffset, getCityOffsetOptions } from "../../gmt-offset";
import { AddAction, MapAction, RowAction } from "../../row-action";
import { ACTIONS_COLUMN, INITIAL_TABLE_VIEW, SearchableTable, sortByNumber } from "../../searchable-table";
export class IrCountryCitiesTable {
    cities = [];
    /** Shown for the cities that follow their country's offset. */
    countryGmtOffset;
    /** The offsets a city can have of its own. */
    gmtOffsets = [];
    view = INITIAL_TABLE_VIEW;
    createCity;
    editCity;
    removeCity;
    /** A city edited in the table itself, with the change applied. */
    cityChange;
    columnHelper = createColumnHelper();
    /** The city's own offset, else its country's. Undefined while the country has none yet. */
    getOffset = (city) => city.gmt_offset ?? this.countryGmtOffset ?? undefined;
    renderNameCell(city, label) {
        return (h("ir-editable-cell", { label: label, value: city.name, validate: text => CitySchema.shape.name.safeParse(text).success, onCellCommit: e => this.cityChange.emit({ ...city, name: e.detail }) }, city.name));
    }
    renderPermalinkCell(city, label) {
        return (h("ir-editable-cell", { label: label, value: city.permalink, editor: inputEditor({ mask: 'permalink' }), validate: text => CitySchema.shape.permalink.safeParse(toPermalink(text)).success,
            // Enter commits before the mask has tidied the text.
            onCellCommit: e => this.cityChange.emit({ ...city, permalink: toPermalink(e.detail) }) }, city.permalink));
    }
    renderCoordinateCell(city, field, label) {
        return (h("ir-editable-cell", { label: label, value: city[field]?.toString() ?? '', editor: inputEditor({ inputmode: 'decimal' }), validate: text => parseCoordinateCell(field, text) !== null, onCellCommit: e => this.cityChange.emit({ ...city, ...parseCoordinateCell(field, e.detail) }) }, city[field]));
    }
    /** Built on render so the headers follow a language switch. */
    get columns() {
        const labels = {
            name: t('Lcz_Name', { fallback: 'Name' }),
            gmt_offset: t('Lcz_GmtOffset', { fallback: 'GMT offset' }),
            latitude: t('Lcz_Latitude', { fallback: 'Latitude' }),
            longitude: t('Lcz_Longitude', { fallback: 'Longitude' }),
            permalink: t('Lcz_Permalink', { fallback: 'Permalink' }),
        };
        const offsetOptions = getCityOffsetOptions(this.countryGmtOffset, this.gmtOffsets);
        return [
            this.columnHelper.accessor('name', { header: labels.name, cell: info => this.renderNameCell(info.row.original, labels.name) }),
            this.columnHelper.accessor(city => {
                const offset = this.getOffset(city);
                return offset === undefined ? undefined : formatGmtOffset(offset);
            }, {
                id: 'gmt_offset',
                header: labels.gmt_offset,
                sortingFn: sortByNumber(this.getOffset),
                cell: info => {
                    const city = info.row.original;
                    return (h("ir-editable-cell", { label: labels.gmt_offset, value: city.gmt_offset?.toString() ?? COUNTRY_DEFAULT_OFFSET, editor: selectEditor({ options: offsetOptions }), onCellCommit: e => this.cityChange.emit({ ...city, gmt_offset: e.detail === COUNTRY_DEFAULT_OFFSET ? null : Number(e.detail) }) }, info.getValue()));
                },
            }),
            this.columnHelper.accessor('latitude', {
                header: labels.latitude,
                sortingFn: sortByNumber(city => city.latitude),
                cell: info => this.renderCoordinateCell(info.row.original, 'latitude', labels.latitude),
            }),
            this.columnHelper.accessor('longitude', {
                header: labels.longitude,
                sortingFn: sortByNumber(city => city.longitude),
                cell: info => this.renderCoordinateCell(info.row.original, 'longitude', labels.longitude),
            }),
            this.columnHelper.accessor('permalink', { header: labels.permalink, cell: info => this.renderPermalinkCell(info.row.original, labels.permalink) }),
            this.columnHelper.accessor(city => city.pois.length, {
                id: 'pois',
                header: t('Lcz_PointsOfInterest', { fallback: 'POI' }),
                sortingFn: sortByNumber(city => city.pois.length),
                // A count is not something to search for: "1" would match nearly every city.
                enableGlobalFilter: false,
            }),
            this.columnHelper.display({
                id: ACTIONS_COLUMN,
                header: '',
                cell: info => {
                    const city = info.row.original;
                    return (h("div", { class: "row-actions" }, h(MapAction, { place: city }), h(RowAction, { icon: "edit", label: t('Lcz_EditFieldAriaLabel', { fallback: 'Edit %1', params: [city.name] }), onAction: () => this.editCity.emit(city) }), h(RowAction, { icon: "trash-can", label: t('Lcz_RemoveFile', { fallback: 'Remove %1', params: [city.name] }), onAction: () => this.removeCity.emit(city) })));
                },
            }),
        ];
    }
    render() {
        return (h(Host, { key: '3380be0afad9025abde091e8d81c26b64e739d39' }, h(SearchableTable, { key: 'ad5e553e94d754c2e5e67829b3becaef992f2e39', rows: this.cities, columns: this.columns, view: this.view, onViewChange: view => (this.view = view), searchLabel: t('Lcz_SearchCities', { fallback: 'Search cities' }), recordLabel: t('Lcz_CitiesRecordLabel', { fallback: 'cities' }), emptyIcon: "city", action: h(AddAction, { label: t('Lcz_NewCity', { fallback: 'New city' }), onAction: () => this.createCity.emit() }), emptyMessage: t('Lcz_NoCitiesYet', { fallback: 'No cities yet' }) })));
    }
    static get is() { return "ir-country-cities-table"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-country-cities-table.css", "../../searchable-table.css", "../../../../common/table.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-country-cities-table.css", "../../searchable-table.css", "../../../../common/table.css"]
        };
    }
    static get properties() {
        return {
            "cities": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "City[]",
                    "resolved": "{ name?: string; id?: number; permalink?: string; latitude?: number; longitude?: number; gmt_offset?: number; pois?: { name?: string; id?: number; latitude?: number; longitude?: number; is_pickup_location?: boolean; is_area?: boolean; }[]; }[]",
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
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "defaultValue": "[]"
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
                    "text": "Shown for the cities that follow their country's offset."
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
            "view": {}
        };
    }
    static get events() {
        return [{
                "method": "createCity",
                "name": "createCity",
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
                "method": "editCity",
                "name": "editCity",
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
                "method": "removeCity",
                "name": "removeCity",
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
                "method": "cityChange",
                "name": "cityChange",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "A city edited in the table itself, with the change applied."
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
            }];
    }
}
