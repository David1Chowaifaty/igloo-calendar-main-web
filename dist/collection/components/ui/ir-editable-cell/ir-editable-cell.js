import { h } from "@stencil/core";
import { inputEditor } from "./editors";
import { focusStop, getCellBelow, getCellBeside, isPrintable } from "./grid-navigation";
import { REFUSED_EDIT } from "./refused-edit";
const TEXT_EDITOR = inputEditor();
/** Events of the controls that a table, drawer or dialog around the cell would take for its own. */
const PRIVATE_EVENTS = ['input', 'change', 'text-change', 'input-blur', 'wa-show', 'wa-after-show', 'wa-hide', 'wa-after-hide', 'wa-clear', 'dateChanged'];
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
export class IrEditableCell {
    el;
    internals;
    /** Name of the field, usually the column header. */
    label;
    /** The value to edit, as text. */
    value = '';
    /** The control the cell turns into: `inputEditor()`, `selectEditor()`, `dateEditor()` or your own. A text field by default. */
    editor = TEXT_EDITOR;
    /** Whether a value can be committed. One that cannot stays open and is marked invalid. */
    validate;
    isEditing = false;
    isInvalid = false;
    /** Until the control has the focus, the cell keeps it, along with what is typed. */
    isEditorFocused = false;
    /** The new value, trimmed. Not emitted when nothing changed. */
    cellCommit;
    draft = '';
    typed = '';
    caret = 'all';
    displayRef;
    editorRef;
    /** What takes focus after the next render. */
    pendingFocus = null;
    /** Opens the cell, or returns to it if its value was refused. */
    async edit() {
        if (this.isEditing)
            this.focusEditor();
        else
            this.open('all');
    }
    /** Tables hand over a new `validate` and `editor` on every render. A closed cell shows neither. */
    componentShouldUpdate(next, previous, prop) {
        if (prop === 'validate')
            return false;
        if (prop === 'editor' && !this.isEditing)
            return this.getText(next) !== this.getText(previous);
        return true;
    }
    componentDidRender() {
        this.setState('editing', this.isEditing);
        this.setState('invalid', this.isInvalid);
        this.setState('blank', !this.value);
        const target = this.pendingFocus;
        this.pendingFocus = null;
        if (target === 'display')
            this.displayRef.focus();
        if (target === 'editor')
            this.focusEditor();
    }
    change(value) {
        this.draft = value;
        this.setInvalid(false);
    }
    commit(value) {
        this.draft = value;
        this.save(true);
    }
    cancel() {
        // When a click elsewhere closed the control, the focus belongs there now.
        if (this.isEditing)
            this.close(this.el.matches(':focus-within'));
    }
    /** Listens around the open control. */
    handleEvent(event) {
        switch (event.type) {
            case 'keydown':
                if (!this.editor.keepsKey?.(event))
                    this.handleEditKey(event);
                return;
            case 'focusout':
                if (!this.editorRef.contains(event.relatedTarget))
                    this.save(false);
                return;
            default:
                event.stopPropagation();
        }
    }
    listenAround(editorRef) {
        if (!editorRef || editorRef === this.editorRef)
            return;
        this.editorRef = editorRef;
        // Captured on the way in: some controls keep the keys pressed in them to themselves.
        editorRef.addEventListener('keydown', this, { capture: true });
        editorRef.addEventListener('focusout', this);
        PRIVATE_EVENTS.forEach(type => editorRef.addEventListener(type, this));
    }
    async focusEditor() {
        const { editor } = this;
        const control = this.editorRef.firstElementChild;
        const target = editor.getTarget ? await editor.getTarget(control) : control;
        // A fast Tab may have moved on already.
        if (!target || !this.isEditing || !control.isConnected)
            return;
        if (editor.start)
            editor.start(target, this);
        else
            target.focus();
        this.typed = '';
        this.isEditorFocused = true;
    }
    getText({ getText }) {
        return getText ? getText(this.value) : this.value;
    }
    /** For styling only: a no-op where custom states are not supported. */
    setState(name, isOn) {
        const states = this.internals?.states;
        if (isOn)
            states?.add(name);
        else
            states?.delete(name);
    }
    setInvalid(isInvalid) {
        this.isInvalid = isInvalid;
        // Not left to the render: the click on Save that blurred the cell asks for it before that.
        this.el.toggleAttribute(REFUSED_EDIT, isInvalid);
    }
    setEditing(isEditing) {
        this.isEditing = isEditing;
        // For the grid, which leaves the keys of an open cell alone.
        this.el.toggleAttribute('data-editing', isEditing);
        this.setInvalid(false);
    }
    open(caret) {
        if (this.isEditing)
            return;
        this.draft = this.value ?? '';
        this.typed = '';
        this.caret = caret;
        this.pendingFocus = 'editor';
        this.isEditorFocused = false;
        this.setEditing(true);
    }
    close(returnFocus) {
        this.setEditing(false);
        this.pendingFocus = returnFocus ? 'display' : null;
    }
    /** Closes the cell, committing what changed. Returns false when the value is refused: the cell then stays open. */
    save(returnFocus) {
        // Closing removes the control, which blurs it: that must not commit a second time.
        if (!this.isEditing)
            return true;
        const value = this.draft.trim();
        const isChanged = value !== (this.value ?? '');
        if (isChanged && this.validate && !this.validate(value)) {
            this.setInvalid(true);
            return false;
        }
        this.close(returnFocus);
        if (isChanged)
            this.cellCommit.emit(value);
        return true;
    }
    /** Commits, then opens the next cell. Past either end of the table, the focus stays on this one. */
    saveAndMove(next) {
        if (!this.save(!next) || !next)
            return;
        // Focused right away, so the keys typed before its control is ready are not lost.
        focusStop(next);
        next.edit();
    }
    /** Handles the keys that end an edit. Returns whether this was one of them. */
    handleEditKey(event) {
        // Enter also accepts the word suggested by an input method, such as Japanese.
        if (!['Enter', 'Tab', 'Escape'].includes(event.key) || event.isComposing)
            return false;
        // Outside a table, Tab simply goes on to the next field, and leaving commits.
        if (event.key === 'Tab' && !this.el.closest('table'))
            return false;
        event.preventDefault();
        // Escape would also close the drawer around the table.
        event.stopPropagation();
        const step = event.shiftKey ? -1 : 1;
        if (event.key === 'Escape')
            this.close(true);
        else
            this.saveAndMove(event.key === 'Tab' ? getCellBeside(this.el, step) : getCellBelow(this.el, step));
        return true;
    }
    /** A character typed over the cell. The first one replaces the text, as it would with the text selected. */
    type(character) {
        this.typed += character;
        if (this.editor.isText)
            this.draft = this.caret === 'all' ? this.typed : this.value + this.typed;
    }
    handleDisplayKeyDown(event) {
        if (this.isEditing) {
            // The control is not ready yet, but these keys are meant for it.
            event.stopPropagation();
            if (this.editor.keepsKey?.(event))
                event.preventDefault();
            else if (!this.handleEditKey(event) && isPrintable(event)) {
                event.preventDefault();
                this.type(event.key);
            }
            return;
        }
        if (['Enter', 'F2', ' '].includes(event.key)) {
            event.preventDefault();
            this.open('all');
        }
        else if (isPrintable(event)) {
            event.preventDefault();
            this.open('all');
            this.type(event.key);
        }
    }
    render() {
        return [
            h("button", { key: '91b63973542442bea1226cf76e0b02669c266f80', type: "button", part: "display", class: {
                    'display': true,
                    'display--text': this.editor.isText,
                    'display--covered': this.isEditing && this.isEditorFocused,
                }, "aria-label": `${this.label}: ${this.getText(this.editor) ?? ''}`, ref: el => (this.displayRef = el), onClick: () => this.open('end'), onKeyDown: event => this.handleDisplayKeyDown(event) }, h("slot", { key: '9905b1f00d14fedec3d242e60379c70da4bcdd93' })),
            this.isEditing && (
            // Focusable by click: otherwise clicking a plain part of the control, like a day in a calendar, would count as leaving it.
            h("div", { key: 'e61928b37c5c765f92dc112713999b04d0a82d15', part: "editor", class: "editor", tabindex: "-1", ref: el => this.listenAround(el) }, this.editor.render(this))),
        ];
    }
    static get is() { return "ir-editable-cell"; }
    static get encapsulation() { return "shadow"; }
    static get delegatesFocus() { return true; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-editable-cell.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-editable-cell.css"]
        };
    }
    static get properties() {
        return {
            "label": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": true,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Name of the field, usually the column header."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "label"
            },
            "value": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The value to edit, as text."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "value",
                "defaultValue": "''"
            },
            "editor": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "CellEditor",
                    "resolved": "CellEditor<HTMLElement>",
                    "references": {
                        "CellEditor": {
                            "location": "import",
                            "path": "./cell-editor",
                            "id": "src/components/ui/ir-editable-cell/cell-editor.ts::CellEditor",
                            "referenceLocation": "CellEditor"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The control the cell turns into: `inputEditor()`, `selectEditor()`, `dateEditor()` or your own. A text field by default."
                },
                "getter": false,
                "setter": false,
                "defaultValue": "TEXT_EDITOR"
            },
            "validate": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "(value: string) => boolean",
                    "resolved": "(value: string) => boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Whether a value can be committed. One that cannot stays open and is marked invalid."
                },
                "getter": false,
                "setter": false
            }
        };
    }
    static get states() {
        return {
            "isEditing": {},
            "isInvalid": {},
            "isEditorFocused": {}
        };
    }
    static get events() {
        return [{
                "method": "cellCommit",
                "name": "cellCommit",
                "bubbles": false,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "The new value, trimmed. Not emitted when nothing changed."
                },
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                }
            }];
    }
    static get methods() {
        return {
            "edit": {
                "complexType": {
                    "signature": "() => Promise<void>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Opens the cell, or returns to it if its value was refused.",
                    "tags": []
                }
            }
        };
    }
    static get elementRef() { return "el"; }
    static get attachInternalsMemberName() { return "internals"; }
}
