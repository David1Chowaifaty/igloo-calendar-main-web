/**
 * Focuses the `autofocus` field of a dialog or drawer that has just opened. `wa-dialog` and `wa-drawer` do this for
 * their own children, but through our wrappers they only see `<slot>` elements and focus the dialog box instead.
 *
 * Call it once, when the opening animation is over. It does nothing if the focus has already moved to a field.
 *
 * @param host the wrapper that holds the slotted content
 * @param overlay the `wa-dialog` or `wa-drawer` it renders
 */
export declare function focusAutofocusField(host: HTMLElement, overlay?: HTMLElement): void;
