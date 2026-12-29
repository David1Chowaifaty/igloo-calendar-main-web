import { EventEmitter } from '../../../../stencil-public-runtime';
import { type City, type Poi } from "../../../../services/countries/index";
import type { Removal } from '../../ir-removal-dialog/ir-removal-dialog';
/** Edits one city of the country draft. Hands the result back on Done; the country's Save persists it. */
export declare class IrCityEditorDrawer {
    el: HTMLIrCityEditorDrawerElement;
    /** The city to edit. The drawer is open while this is set. */
    city: City | null;
    isNew: boolean;
    countryGmtOffset: number | null;
    /** The offsets a city can have of its own. */
    gmtOffsets: number[];
    draft: City | null;
    /** The point of interest open in its dialog. */
    editedPoi: Poi | null;
    /** The removal waiting for the user's confirmation. */
    removal: Removal | null;
    cityDone: EventEmitter<City>;
    cityEditorClose: EventEmitter<void>;
    private formId;
    handleCityChange(city: City | null): void;
    private updateDraft;
    private askToRemovePoi;
    private submit;
    private renderForm;
    render(): any;
}
