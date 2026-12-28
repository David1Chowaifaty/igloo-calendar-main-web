import type { JSX } from "../../../components";
import type { CellEditor } from './cell-editor';
/** The cell sets these itself. */
type OwnProps = 'label' | 'value' | 'defaultValue' | 'date';
/** A text field. Takes the props of `ir-input`, such as `inputmode`, `mask` or `maxlength`. */
export declare const inputEditor: (props?: Omit<JSX.IrInput, OwnProps | "autocorrect">) => CellEditor<HTMLInputElement>;
export interface EditableCellOption {
    value: string;
    label: string;
}
/** A list that opens with the cell, and saves on picking. Typing over the cell goes to the option that starts with it. */
export declare const selectEditor: ({ options }: {
    options: EditableCellOption[];
}) => CellEditor<HTMLElement>;
/** A calendar that opens with the cell, and saves on picking. The value is a YYYY-MM-DD date. Takes the props of `ir-date-select`. */
export declare const dateEditor: (props?: Omit<JSX.IrDateSelect, OwnProps | "range" | "dates" | "multipleDates" | "timepicker">) => CellEditor<HTMLElement>;
export {};
