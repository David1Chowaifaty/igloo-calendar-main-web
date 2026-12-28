import { EventEmitter } from '../../../../../stencil-public-runtime';
import { type Poi } from "../../../../../services/countries/index";
/** Edits one point of interest of the city draft. */
export declare class IrPoiEditorDialog {
    /** The point of interest to edit. The dialog is open while this is set. */
    poi: Poi | null;
    isNew: boolean;
    draft: Poi | null;
    poiDone: EventEmitter<Poi>;
    poiEditorClose: EventEmitter<void>;
    private formId;
    /** Validates whether a type is ticked. The message is read on failure, so it follows the language. */
    private typeSchema;
    handlePoiChange(poi: Poi | null): void;
    private updateDraft;
    private submit;
    private renderType;
    private renderForm;
    render(): any;
}
