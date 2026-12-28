/** Set by `ir-editable-cell` on itself while it holds a value that cannot be committed. */
export declare const REFUSED_EDIT = "data-refused-edit";
/**
 * Takes the user back to a table cell whose text was refused, in another tab if need be.
 * Returns whether there was one: saving would then drop the text without a word.
 */
export declare function returnToRefusedEdit(container: HTMLElement): boolean;
