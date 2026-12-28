type Step = 1 | -1;
/** A key that types a character, rather than being a command. */
export declare const isPrintable: (event: KeyboardEvent) => boolean;
/** Makes the table a single tab stop, walked with the arrow keys. Safe to call on every render. */
export declare function observeGrid(table: HTMLTableElement | null): void;
/** Whatever takes the focus, by click or by key, becomes the tab stop. */
export declare function handleGridFocus(event: FocusEvent): void;
export declare function focusStop(stop: HTMLElement): void;
export declare function handleGridKeyDown(event: KeyboardEvent): void;
/** The next editable cell down (1) or up (-1) in the same column, if any. */
export declare function getCellBelow(cell: HTMLIrEditableCellElement, step: Step): HTMLIrEditableCellElement | undefined;
/** The next (1) or previous (-1) editable cell in reading order, going on to the neighbouring rows. */
export declare function getCellBeside(cell: HTMLIrEditableCellElement, step: Step): HTMLIrEditableCellElement | undefined;
export {};
