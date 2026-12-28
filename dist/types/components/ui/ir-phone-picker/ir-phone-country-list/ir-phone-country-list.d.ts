import { EventEmitter } from '../../../../stencil-public-runtime';
import type { ICountry } from "../../../../models/IBooking";
/**
 * The searchable list `ir-phone-picker` opens. It is only in the page while open, so a closed picker
 * costs no rows, and typing a phone number never renders this list again.
 */
export declare class IrPhoneCountryList {
    /** The countries to choose from. */
    countries: ICountry[];
    /** The country the number belongs to now. */
    selected?: ICountry;
    private results;
    private activeIndex;
    /** Fires with the country the user picked. */
    countryPick: EventEmitter<ICountry>;
    /** Fires when the user gives up with Escape. */
    countryCancel: EventEmitter<void>;
    private search;
    private searchField?;
    private combobox?;
    private listbox?;
    componentWillLoad(): void;
    componentDidLoad(): Promise<void>;
    componentDidRender(): void;
    protected handleCountriesChange(): void;
    private searchLabel;
    private handleSearch;
    private handleKeyDown;
    private handleClick;
    /** Points assistive tech at the active option, and scrolls the list (never the page) to it. */
    private showActiveOption;
    /** Opens with the neighbours of the current country in view on both sides. */
    private centerActiveOption;
    render(): any;
}
