import { Host, h } from "@stencil/core";
import { createColumnHelper } from "@tanstack/table-core";
import { CountrySchema } from "../../../services/countries/index";
import { t } from "../../../services/locale/t";
import { GMT_OFFSETS, formatGmtOffset } from "../gmt-offset";
import { inputEditor, selectEditor } from "../../ui/ir-editable-cell/editors";
import { RowAction } from "../row-action";
import { ACTIONS_COLUMN, INITIAL_TABLE_VIEW, SearchableTable, sortByNumber } from "../searchable-table";
/** Option for a country without a level 2 naming. */
const NO_NAMING = 'none';
export class IrCountriesTable {
    countries = [];
    /** The lists the currency and naming columns pick from. */
    setup;
    view = INITIAL_TABLE_VIEW;
    editCountry;
    countryChange;
    columnHelper = createColumnHelper();
    textColumn(field, header) {
        return this.columnHelper.accessor(field, {
            header,
            cell: info => (h("ir-editable-cell", { label: header, value: info.getValue(), editor: inputEditor({ inputmode: field === 'phone_prefix' ? 'tel' : 'text' }), validate: text => CountrySchema.shape[field].safeParse(text).success, onCellCommit: e => this.countryChange.emit({ id: info.row.original.id, changes: { [field]: e.detail } }) }, field === 'phone_prefix' ? h("bdi", { dir: "ltr" }, info.getValue()) : info.getValue())),
        });
    }
    renderSelectCell(country, label, text, value, options, toChanges) {
        return (h("ir-editable-cell", { label: label, value: value, editor: selectEditor({ options }), onCellCommit: e => this.countryChange.emit({ id: country.id, changes: toChanges(e.detail) }) }, text));
    }
    /** Built on render so the headers follow a language switch. */
    get columns() {
        const { currencies, levelTwoNamings } = this.setup;
        const offsetLabel = t('Lcz_GmtOffset', { fallback: 'GMT offset' });
        const currencyLabel = t('Lcz_BaseCurrency', { fallback: 'Base currency' });
        const namingLabel = t('Lcz_LevelTwoNaming', { fallback: 'Level 2 naming' });
        const noNamingLabel = t('Lcz_None', { fallback: 'None' });
        const offsetOptions = GMT_OFFSETS.map(offset => ({ value: offset.toString(), label: formatGmtOffset(offset) }));
        const currencyOptions = currencies.map(currency => ({ value: currency.id.toString(), label: currency.code }));
        const namingOptions = [{ value: NO_NAMING, label: noNamingLabel }, ...levelTwoNamings.map(naming => ({ value: naming.code, label: naming.description }))];
        return [
            this.textColumn('ref', t('Lcz_Reference', { fallback: 'Reference' })),
            this.textColumn('english_name', t('Lcz_EnglishName', { fallback: 'English name' })),
            this.textColumn('abbreviation', t('Lcz_Abbreviation', { fallback: 'Abbreviation' })),
            this.columnHelper.accessor(country => formatGmtOffset(country.gmt_offset), {
                id: 'gmt_offset',
                header: offsetLabel,
                sortingFn: sortByNumber(country => country.gmt_offset),
                cell: ({ row, getValue }) => this.renderSelectCell(row.original, offsetLabel, getValue(), row.original.gmt_offset.toString(), offsetOptions, value => ({ gmt_offset: Number(value) })),
            }),
            this.columnHelper.accessor(country => country.currency.code, {
                id: 'currency',
                header: currencyLabel,
                cell: ({ row, getValue }) => this.renderSelectCell(row.original, currencyLabel, getValue(), row.original.currency.id.toString(), currencyOptions, value => ({
                    currency: currencies.find(currency => currency.id.toString() === value),
                })),
            }),
            this.textColumn('phone_prefix', t('Lcz_DialCode', { fallback: 'Dial code' })),
            this.columnHelper.accessor(country => country.level_two_naming?.description ?? noNamingLabel, {
                id: 'level_two_naming',
                header: namingLabel,
                cell: ({ row, getValue }) => this.renderSelectCell(row.original, namingLabel, getValue(), row.original.level_two_naming?.code ?? NO_NAMING, namingOptions, value => ({
                    level_two_naming: levelTwoNamings.find(naming => naming.code === value) ?? null,
                })),
            }),
            this.columnHelper.display({
                id: ACTIONS_COLUMN,
                header: '',
                cell: info => (h("div", { class: "row-actions" }, h(RowAction, { icon: "edit", label: t('Lcz_EditFieldAriaLabel', { fallback: 'Edit %1', params: [info.row.original.english_name] }), onAction: () => this.editCountry.emit(info.row.original) }))),
            }),
        ];
    }
    render() {
        return (h(Host, { key: '80190535702c35462b2b1645d3a83c0e9c887f42' }, h(SearchableTable, { key: 'a7144b5bab4aba3d5a6bb690d04a68399f3b559b', fill: true, rows: this.countries, columns: this.columns, view: this.view, onViewChange: view => (this.view = view), searchLabel: t('Lcz_SearchCountries', { fallback: 'Search countries' }), recordLabel: t('Lcz_CountriesRecordLabel', { fallback: 'countries' }) })));
    }
    static get is() { return "ir-countries-table"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-countries-table.css", "../searchable-table.css", "../../../common/table.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-countries-table.css", "../searchable-table.css", "../../../common/table.css"]
        };
    }
    static get properties() {
        return {
            "countries": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "Country[]",
                    "resolved": "{ id?: number; currency?: { code?: string; id?: number; }; phone_prefix?: string; ref?: string; gmt_offset?: number; english_name?: string; abbreviation?: string; level_two_naming?: { code?: string; description?: string; }; cities?: { name?: string; id?: number; permalink?: string; latitude?: number; longitude?: number; gmt_offset?: number; pois?: { name?: string; id?: number; latitude?: number; longitude?: number; is_pickup_location?: boolean; is_area?: boolean; }[]; }[]; marketplaces?: { name?: string; id?: number; }[]; }[]",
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
                "setter": false,
                "defaultValue": "[]"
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
                            "path": "../types",
                            "id": "src/components/ir-countries/types.ts::CountrySetup",
                            "referenceLocation": "CountrySetup"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The lists the currency and naming columns pick from."
                },
                "getter": false,
                "setter": false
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
                "method": "editCountry",
                "name": "editCountry",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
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
                }
            }, {
                "method": "countryChange",
                "name": "countryChange",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "complexType": {
                    "original": "CountryChange",
                    "resolved": "CountryChange",
                    "references": {
                        "CountryChange": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ir-countries/ir-countries-table/ir-countries-table.tsx",
                            "id": "src/components/ir-countries/ir-countries-table/ir-countries-table.tsx::CountryChange"
                        }
                    }
                }
            }];
    }
}
