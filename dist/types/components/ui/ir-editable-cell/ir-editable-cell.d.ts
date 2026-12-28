import { EventEmitter } from '../../../stencil-public-runtime';
import type { CellEdit, CellEditor } from './cell-editor';
/**
 * A table cell that turns into a control once clicked: a text field, a list, a calendar, or your own `editor`.
 * Enter, F2, Space, or simply typing over it, open it too, as in a spreadsheet.
 *
 * Leaving the cell commits. Enter also opens the cell below, Tab the next one, and Shift goes the other way.
 * Escape drops the edit. `grid-navigation.ts` adds the arrow keys to a table.
 *
 * @slot - What the cell shows while it is closed.
 * @part display - The closed cell.
 * @part editor - The box around the control.
 * @part control - The control itself.
 * @part control-base - The frame of a text field or a list.
 * @part control-input - The text in a text field or a list.
 * @part control-popup - What a list or a calendar opens.
 * @part option - An option of a list.
 *
 * @cssstate editing - The cell is open.
 * @cssstate invalid - The cell holds a value that was refused.
 * @cssstate blank - The cell has no value.
 */
export declare class IrEditableCell implements CellEdit, EventListenerObject {
    el: HTMLIrEditableCellElement;
    internals: ElementInternals;
    /** Name of the field, usually the column header. */
    label: string;
    /** The value to edit, as text. */
    value: string;
    /** The control the cell turns into: `inputEditor()`, `selectEditor()`, `dateEditor()` or your own. A text field by default. */
    editor: CellEditor;
    /** Whether a value can be committed. One that cannot stays open and is marked invalid. */
    validate?: (value: string) => boolean;
    isEditing: boolean;
    isInvalid: boolean;
    /** Until the control has the focus, the cell keeps it, along with what is typed. */
    isEditorFocused: boolean;
    /** The new value, trimmed. Not emitted when nothing changed. */
    cellCommit: EventEmitter<string>;
    draft: string;
    typed: string;
    caret: 'all' | 'end';
    private displayRef;
    private editorRef;
    /** What takes focus after the next render. */
    private pendingFocus;
    /** Opens the cell, or returns to it if its value was refused. */
    edit(): Promise<void>;
    /** Tables hand over a new `validate` and `editor` on every render. A closed cell shows neither. */
    componentShouldUpdate(next: unknown, previous: unknown, prop: string): boolean;
    componentDidRender(): void;
    change(value: string): void;
    commit(value: string): void;
    cancel(): void;
    /** Listens around the open control. */
    handleEvent(event: Event): void;
    private listenAround;
    private focusEditor;
    private getText;
    /** For styling only: a no-op where custom states are not supported. */
    private setState;
    private setInvalid;
    private setEditing;
    private open;
    private close;
    /** Closes the cell, committing what changed. Returns false when the value is refused: the cell then stays open. */
    private save;
    /** Commits, then opens the next cell. Past either end of the table, the focus stays on this one. */
    private saveAndMove;
    /** Handles the keys that end an edit. Returns whether this was one of them. */
    private handleEditKey;
    /** A character typed over the cell. The first one replaces the text, as it would with the text selected. */
    private type;
    private handleDisplayKeyDown;
    render(): any[];
}
