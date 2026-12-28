import { Host, h } from "@stencil/core";
import { createColumnHelper } from "@tanstack/table-core";
import { MarketplaceSchema } from "../../../../services/countries/index";
import { t } from "../../../../services/locale/t";
import { AddAction, RowAction } from "../../row-action";
import { ACTIONS_COLUMN, INITIAL_TABLE_VIEW, SearchableTable } from "../../searchable-table";
export class IrCountryMarketplacesTable {
    marketplaces = [];
    /** Every saved marketplace, linked or not. Their names cannot be given to another one. */
    savedMarketplaces = [];
    view = INITIAL_TABLE_VIEW;
    linkMarketplace;
    unlinkMarketplace;
    /** A marketplace renamed in the table itself. */
    marketplaceChange;
    columnHelper = createColumnHelper();
    canRename(marketplace, name) {
        const result = MarketplaceSchema.shape.name.safeParse(name);
        if (!result.success)
            return false;
        const others = [...this.savedMarketplaces, ...this.marketplaces].filter(({ id }) => id !== marketplace.id);
        return !others.some(other => other.name.toLowerCase() === result.data.toLowerCase());
    }
    /** Built on render so the headers follow a language switch. */
    get columns() {
        return [
            this.columnHelper.accessor('name', {
                header: t('Lcz_Name', { fallback: 'Name' }),
                cell: info => {
                    const { id, name } = info.row.original;
                    return (h("ir-editable-cell", { label: t('Lcz_Name', { fallback: 'Name' }), value: name, validate: text => this.canRename(info.row.original, text), onCellCommit: e => this.marketplaceChange.emit({ id, name: e.detail }) }, name));
                },
            }),
            this.columnHelper.accessor(marketplace => marketplace.countryNames.join(', '), {
                id: 'countries',
                header: t('Lcz_LinkedCountries', { fallback: 'Linked countries' }),
                cell: info => h("span", { class: "marketplace__countries" }, info.getValue()),
            }),
            this.columnHelper.display({
                id: ACTIONS_COLUMN,
                header: '',
                cell: info => (h("div", { class: "row-actions" }, h(RowAction, { icon: "trash-can", label: t('Lcz_UnlinkMarketplace', { fallback: 'Unlink %1', params: [info.row.original.name] }), onAction: () => this.unlinkMarketplace.emit(info.row.original) }))),
            }),
        ];
    }
    render() {
        return (h(Host, { key: 'b58f0a192581240cb44d07d9dd0d7730165cade8' }, h(SearchableTable, { key: '8474724c864f47ec317b709fa772ff1d0913e528', rows: this.marketplaces, columns: this.columns, view: this.view, onViewChange: view => (this.view = view), searchLabel: t('Lcz_SearchMarketplaces', { fallback: 'Search marketplaces' }), recordLabel: t('Lcz_MarketplacesRecordLabel', { fallback: 'marketplaces' }), emptyIcon: "store", emptyMessage: t('Lcz_NoMarketplacesYet', { fallback: 'No marketplaces yet' }), action: h(AddAction, { label: t('Lcz_LinkMarketplace', { fallback: 'Link marketplace' }), onAction: () => this.linkMarketplace.emit() }) })));
    }
    static get is() { return "ir-country-marketplaces-table"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-country-marketplaces-table.css", "../../searchable-table.css", "../../../../common/table.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-country-marketplaces-table.css", "../../searchable-table.css", "../../../../common/table.css"]
        };
    }
    static get properties() {
        return {
            "marketplaces": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "LinkedMarketplace[]",
                    "resolved": "LinkedMarketplace[]",
                    "references": {
                        "LinkedMarketplace": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ir-countries/ir-country-editor-drawer/ir-country-marketplaces-table/ir-country-marketplaces-table.tsx",
                            "id": "src/components/ir-countries/ir-country-editor-drawer/ir-country-marketplaces-table/ir-country-marketplaces-table.tsx::LinkedMarketplace"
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
            "savedMarketplaces": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "Marketplace[]",
                    "resolved": "{ name?: string; id?: number; }[]",
                    "references": {
                        "Marketplace": {
                            "location": "import",
                            "path": "@/services/countries",
                            "id": "src/services/countries/index.ts::Marketplace",
                            "referenceLocation": "Marketplace"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Every saved marketplace, linked or not. Their names cannot be given to another one."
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
                "method": "linkMarketplace",
                "name": "linkMarketplace",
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
                "method": "unlinkMarketplace",
                "name": "unlinkMarketplace",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "complexType": {
                    "original": "Marketplace",
                    "resolved": "{ name?: string; id?: number; }",
                    "references": {
                        "Marketplace": {
                            "location": "import",
                            "path": "@/services/countries",
                            "id": "src/services/countries/index.ts::Marketplace",
                            "referenceLocation": "Marketplace"
                        }
                    }
                }
            }, {
                "method": "marketplaceChange",
                "name": "marketplaceChange",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "A marketplace renamed in the table itself."
                },
                "complexType": {
                    "original": "Marketplace",
                    "resolved": "{ name?: string; id?: number; }",
                    "references": {
                        "Marketplace": {
                            "location": "import",
                            "path": "@/services/countries",
                            "id": "src/services/countries/index.ts::Marketplace",
                            "referenceLocation": "Marketplace"
                        }
                    }
                }
            }];
    }
}
