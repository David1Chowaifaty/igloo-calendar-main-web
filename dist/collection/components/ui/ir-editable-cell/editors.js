import { h } from "@stencil/core";
/** A text field. Takes the props of `ir-input`, such as `inputmode`, `mask` or `maxlength`. */
export const inputEditor = (props = {}) => ({
    isText: true,
    render: cell => (h("ir-input", { part: "control", exportparts: "base:control-base, input:control-input", ...props, label: cell.label, value: cell.value, "aria-invalid": String(cell.isInvalid), "onText-change": (event) => cell.change(event.detail) })),
    getTarget: (control) => control.getNativeInput(),
    start(input, cell) {
        if (cell.typed) {
            input.value = cell.draft;
            input.dispatchEvent(new InputEvent('input', { bubbles: true, composed: true }));
        }
        input.focus();
        if (cell.typed || cell.caret === 'end')
            input.setSelectionRange(input.value.length, input.value.length);
        else
            input.select();
    },
});
/** A list that opens with the cell, and saves on picking. Typing over the cell goes to the option that starts with it. */
export const selectEditor = ({ options }) => ({
    getText: value => options.find(option => option.value === value)?.label ?? '',
    // Enter picks the highlighted option.
    keepsKey: event => event.key === 'Enter',
    render: cell => (h("wa-select", { part: "control", exportparts: "combobox:control-base, display-input:control-input, listbox:control-popup", size: "s", label: cell.label, value: cell.value, defaultValue: cell.value, onchange: event => cell.commit(event.target.value), "onwa-after-hide": () => cell.cancel() }, options.map(option => (h("wa-option", { part: "option", key: option.value, value: option.value }, option.label))))),
    getTarget: control => control.updateComplete.then(() => control),
    start(control, { typed }) {
        // The select only listens to the keyboard once this event is over.
        const typeIntoList = () => queueMicrotask(() => [...typed].forEach(key => control.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, composed: true }))));
        if (typed)
            control.addEventListener('wa-show', typeIntoList, { once: true });
        control.focus();
        control.show();
    },
});
/** A calendar that opens with the cell, and saves on picking. The value is a YYYY-MM-DD date. Takes the props of `ir-date-select`. */
export const dateEditor = (props = {}) => ({
    // Enter and Tab are for the calendar.
    keepsKey: event => event.key !== 'Escape',
    render: cell => (h("ir-date-select", { part: "control", exportparts: "body:control-popup", ...props, "aria-invalid": String(cell.isInvalid), date: cell.value || null, onDateChanged: (event) => cell.commit(event.detail.start?.format('YYYY-MM-DD') ?? '') })),
    async getTarget(control) {
        await control.show();
        return control.shadowRoot.querySelector('[role="combobox"]');
    },
});
