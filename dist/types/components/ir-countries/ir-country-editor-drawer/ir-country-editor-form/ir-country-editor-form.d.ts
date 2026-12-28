import { EventEmitter } from '../../../../stencil-public-runtime';
import { type Country } from "../../../../services/countries/index";
import type { CountrySetup } from '../../types';
/** The country's own fields. Controlled: the drawer owns the draft and handles the submit. */
export declare class IrCountryEditorForm {
    formId: string;
    country: Country;
    setup: CountrySetup;
    countryFieldChange: EventEmitter<Partial<Country>>;
    countryFormSubmit: EventEmitter<void>;
    private renderTextField;
    render(): any;
}
