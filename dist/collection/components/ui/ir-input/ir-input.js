import { Host, h } from "@stencil/core";
import { masks, withLatinDigits } from "./masks";
import IMask from "imask";
import { normalizeNumericInput } from "../../../utils/number";
export class IrInput {
    internals;
    el;
    /** Reflected: a form-associated element is submitted under its `name` *attribute*. */
    name;
    /** The value of the input. */
    value = '';
    /**
     * The type of input. Works the same as a native `<input>` element, but only a subset of types are supported. Defaults
     * to `text`.
     */
    type = 'text';
    /** The default value of the form control. Primarily used for resetting the form control. */
    defaultValue;
    /** The input's size. */
    size = 's';
    /** The input's visual appearance. */
    appearance;
    /** Draws a pill-style input with rounded edges. */
    pill;
    returnMaskedValue = false;
    /** The input's label. If you need to display HTML, use the `label` slot instead. */
    label;
    /** The input's hint. If you need to display HTML, use the `hint` slot instead. */
    hint;
    /** Adds a clear button when the input is not empty. */
    withClear;
    /** Placeholder text to show as a hint when the input is empty. */
    placeholder;
    /** Makes the input readonly. */
    readonly;
    /** Adds a button to toggle the password's visibility. Only applies to password types. */
    passwordToggle;
    /** Determines whether or not the password is currently visible. Only applies to password input types. */
    passwordVisible;
    /** Hides the browser's built-in increment/decrement spin buttons for number inputs. */
    withoutSpinButtons;
    /**
     * By default, form controls are associated with the nearest containing `<form>` element. This attribute allows you
     * to place the form control outside of a form and associate it with the form that has this `id`. The form must be in
     * the same document or shadow root for this to work.
     */
    form;
    /** Makes the input a required field. */
    required;
    /** A regular expression pattern to validate input against. */
    pattern;
    /** The minimum length of input that will be considered valid. */
    minlength;
    /** The maximum length of input that will be considered valid. */
    maxlength;
    /** The input's minimum value. Only applies to date and number input types. */
    min;
    /** The input's maximum value. Only applies to date and number input types. */
    max;
    /**
     * Specifies the granularity that the value must adhere to, or the special value `any` which means no stepping is
     * implied, allowing any numeric value. Only applies to date and number input types.
     */
    step;
    /** Controls whether and how text input is automatically capitalized as it is entered by the user. */
    autocapitalize;
    /** Indicates whether the browser's autocorrect feature is on or off. */
    autocorrect;
    /**
     * Specifies what permission the browser has to provide assistance in filling out form field values. Refer to
     * [this page on MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete) for available values.
     */
    autocomplete = 'off';
    /** Indicates that the input should receive focus on page load. */
    autofocus;
    /** Used to customize the label or icon of the Enter key on virtual keyboards. */
    enterkeyhint;
    /** Enables spell checking on the input. */
    spellcheck;
    /**
     * Tells the browser what type of data will be entered by the user, allowing it to display the appropriate virtual
     * keyboard on supportive devices.
     */
    inputmode;
    /**
     * Used for SSR. Will determine if the SSRed component will have the label slot rendered on initial paint.
     */
    withLabel;
    /**
     * Used for SSR. Will determine if the SSRed component will have the hint slot rendered on initial paint.
     */
    withHint;
    /** Mask for the input field (optional) */
    mask;
    /** Disables the input. */
    disabled;
    /**
     * Custom CSS classes applied to the inner `<wa-input>` element.
     *
     * You can also target the exposed parts `::part(input)` and `::part(base)`
     * for deeper styling of the native input and container.
     */
    inputClass;
    textChange;
    inputBlur;
    inputFocus;
    inputCleared;
    isValid = true;
    slotState = new Map();
    _mask;
    /** Settles once the mask, if any, is attached. */
    maskReady;
    inputRef;
    animationFrame;
    slotObserver;
    SLOT_NAMES = ['label', 'start', 'end', 'clear-icon', 'hide-password-icon', 'show-password-icon', 'hint'];
    componentWillLoad() {
        if (this.mask === 'price' && typeof this.mask === 'string') {
            this.returnMaskedValue = true;
        }
        this.updateSlotState();
    }
    componentDidLoad() {
        if (this.disabled) {
            this.inputRef.disabled = this.disabled;
        }
        // Report the initial value too, so a prefilled field is posted without being typed into.
        this.syncFormValue(this.value);
        // track slotted prefix to compute width
        this.maskReady = this.initializeMask();
        this.setupSlotListeners();
    }
    disconnectedCallback() {
        this.destroyMask();
        this.removeSlotListeners();
    }
    handleDisabledChange(newValue, oldValue) {
        if (newValue !== oldValue) {
            this.inputRef.disabled = newValue;
        }
    }
    handleMaskPropsChange() {
        if (!this.inputRef)
            return;
        const hasMask = Boolean(this.resolveMask());
        if (!hasMask) {
            this.destroyMask();
            return;
        }
        this.rebuildMask();
    }
    handleAriaInvalidChange(e) {
        this.isValid = !JSON.parse(e);
    }
    handleValueChange(newValue, oldValue) {
        if (newValue !== oldValue) {
            this.syncFormValue(newValue);
            const text = newValue?.toString() ?? '';
            // Parents hand back the plain value they were given ("1234", shown as "1,234"). Setting it again would
            // reformat the text to "1,234.00" in the middle of typing, and lose the decimals that follow.
            if (this._mask && this.returnMaskedValue && this._mask.unmaskedValue !== text) {
                this._mask.value = text;
                this._mask.updateValue();
            }
        }
    }
    handleInput = (nextValue) => {
        if (!this.mask && this.isNumericField()) {
            const normalized = normalizeNumericInput(nextValue);
            if (normalized !== nextValue && this.inputRef) {
                // Rewrite the field directly: if the Latin value equals the current one, no re-render would fix the display.
                this.inputRef.value = normalized;
            }
            nextValue = normalized;
        }
        if (nextValue === this.value) {
            return;
        }
        if (!this.mask) {
            this.value = nextValue ?? '';
        }
        this.syncFormValue(nextValue);
        this.textChange.emit(nextValue ?? '');
    };
    /** Keeps the value submitted with the owning `<form>` in step with what the field holds. */
    syncFormValue(value) {
        this.internals?.setFormValue?.(value ?? '');
    }
    /** Unmasked phone/number fields get Latin digits too; free-text fields are left as typed. */
    isNumericField() {
        return ['tel', 'number'].includes(this.type) || ['tel', 'numeric', 'decimal'].includes(this.inputmode);
    }
    async initializeMask() {
        if (!this.inputRef)
            return;
        const maskOpts = this.buildMaskOptions();
        if (!maskOpts)
            return;
        await customElements.whenDefined('wa-input'); // optional, but explicit
        await this.inputRef.updateComplete;
        const nativeInput = this.inputRef.input;
        if (!nativeInput)
            return;
        this._mask = IMask(nativeInput, maskOpts);
        if (this.value) {
            if (this.returnMaskedValue) {
                this._mask.unmaskedValue = this.value;
            }
            else {
                this._mask.value = this.value;
            }
        }
        this._mask.on('accept', () => {
            const isEmpty = this.inputRef.value.trim() === '' || this._mask.unmaskedValue === '';
            const value = isEmpty ? '' : this.returnMaskedValue ? this._mask.unmaskedValue : this._mask.value;
            // wa-input read the field before the mask corrected it, and would put that text back on its next render.
            this.inputRef.value = nativeInput.value;
            this.handleInput(value);
        });
    }
    setupSlotListeners() {
        // Listen to slotchange events on the host element
        this.el.addEventListener('slotchange', this.handleSlotChange);
        // Also use MutationObserver as a fallback for browsers that don't fire slotchange reliably
        this.slotObserver = new MutationObserver(this.handleSlotChange);
        this.slotObserver.observe(this.el, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['slot'],
        });
    }
    removeSlotListeners() {
        this.el.removeEventListener('slotchange', this.handleSlotChange);
        this.slotObserver?.disconnect();
    }
    handleSlotChange = () => {
        this.updateSlotState();
    };
    updateSlotState() {
        const newState = new Map();
        this.SLOT_NAMES.forEach(name => {
            newState.set(name, this.hasSlot(name));
        });
        this.slotState = newState;
    }
    rebuildMask() {
        this.destroyMask();
        this.maskReady = this.initializeMask();
    }
    destroyMask() {
        this._mask?.destroy();
        this._mask = undefined;
        this.clearAnimationFrame();
    }
    clearAnimationFrame() {
        if (this.animationFrame) {
            cancelAnimationFrame(this.animationFrame);
            this.animationFrame = undefined;
        }
    }
    buildMaskOptions() {
        const resolvedMask = this.resolveMask();
        if (!resolvedMask)
            return;
        const maskOpts = typeof resolvedMask === 'object' && resolvedMask !== null && !Array.isArray(resolvedMask) ? { ...resolvedMask } : { mask: resolvedMask };
        if (this.min !== undefined) {
            maskOpts.min = this.min;
        }
        if (this.max !== undefined) {
            maskOpts.max = this.max;
        }
        return withLatinDigits(maskOpts);
    }
    resolveMask() {
        if (!this.mask)
            return;
        if (typeof this.mask === 'string') {
            return masks[this.mask];
        }
        return this.mask;
    }
    handleChange = (e) => {
        e.stopImmediatePropagation();
        e.stopPropagation();
        if (!this.mask)
            this.handleInput(e.target.value);
    };
    handleClear = (e) => {
        e.stopImmediatePropagation();
        e.stopPropagation();
        this.inputCleared.emit();
        if (this._mask) {
            this._mask.value = '';
        }
        this.handleInput('');
    };
    handleBlur = (e) => {
        e.stopImmediatePropagation();
        e.stopPropagation();
        this.inputBlur.emit();
    };
    handleFocus = (e) => {
        e.stopImmediatePropagation();
        e.stopPropagation();
        this.inputFocus.emit();
    };
    hasSlot(name) {
        return !!this.el.querySelector(`[slot="${name}"]`);
    }
    async focusInput() {
        this.inputRef?.focus();
    }
    async blurInput() {
        this.inputRef?.blur();
    }
    /**
     * Returns the native `<input>` element nested inside `wa-input`.
     * Needed by composite controls (e.g. `ir-autocomplete`) to wire ARIA
     * combobox attributes and element reflection onto the real input.
     */
    async getNativeInput() {
        if (!this.inputRef)
            return undefined;
        await this.inputRef.updateComplete;
        await this.maskReady;
        return this.inputRef.input;
    }
    render() {
        let displayValue = this.value;
        if (this._mask && this.returnMaskedValue) {
            // IMask holds the formatted string (e.g., "1,000.00")
            // this.value holds the raw number (e.g., "1000")
            // We must pass "1,000.00" to wa-input to avoid the overwrite warning
            displayValue = this._mask.value;
        }
        return (h(Host, { key: '69bf191a8c4fb727e9d8b601fe920f1b4a1c4d0a' }, h("wa-input", { key: 'e2330415b1a688b4d16dd994ff9ab2d34ebf664a', part: "wa-input", type: this.type, name: this.name, value: displayValue, ref: el => (this.inputRef = el), defaultValue: this.defaultValue, size: this.size, appearance: this.appearance, pill: this.pill, "aria-invalid": String(!this.isValid), label: this.label, hint: this.hint, withClear: this.withClear, placeholder: this.placeholder, readonly: this.readonly, passwordToggle: this.passwordToggle, passwordVisible: this.passwordVisible, withoutSpinButtons: this.withoutSpinButtons, form: this.form, required: this.required, pattern: this.pattern, minlength: this.minlength, maxlength: this.maxlength, min: this.min, max: this.max, step: this.step, class: this.inputClass, autocapitalize: this.autocapitalize, autocorrect: this.autocorrect, autocomplete: this.autocomplete, autofocus: this.autofocus, enterkeyhint: this.enterkeyhint, spellcheck: this.spellcheck, inputmode: this.inputmode, withLabel: this.withLabel, withHint: this.withHint, oninput: this.handleChange, "onwa-clear": this.handleClear, onblur: this.handleBlur, onfocus: this.handleFocus, exportparts: "base, hint, label, input, start, end, clear-button, password-toggle-button" }, this.slotState.get('label') && h("slot", { key: '3c4a75cbccb5d27700cd0a02a76ffebc8389536c', name: "label", slot: "label" }), this.slotState.get('start') && h("slot", { key: '09c4bcbcb776a44337a7f12bc296738ef8c16e5c', name: "start", slot: "start" }), this.slotState.get('end') && h("slot", { key: '611621572502d021fc1f449c1e96be0a92e96435', name: "end", slot: "end" }), this.slotState.get('clear-icon') && h("slot", { key: '19b87df9d7fdc869355773b6d2a23caabbabfa0b', name: "clear-icon", slot: "clear-icon" }), this.slotState.get('hide-password-icon') && h("slot", { key: '2de53b4fa9df91814d873e84847f760d4ebc7deb', name: "hide-password-icon", slot: "hide-password-icon" }), this.slotState.get('show-password-icon') && h("slot", { key: 'ac50cd00db52f631f7a1d57cb4b55ed88eb133ae', name: "show-password-icon", slot: "show-password-icon" }), this.slotState.get('hint') && h("slot", { key: 'c07c09db4d2a080ca76e2a4aa9f779a10719617d', name: "hint", slot: "hint" }))));
    }
    static get is() { return "ir-input"; }
    static get encapsulation() { return "shadow"; }
    static get formAssociated() { return true; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-input.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-input.css"]
        };
    }
    static get properties() {
        return {
            "name": {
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
                    "text": "Reflected: a form-associated element is submitted under its `name` *attribute*."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "name"
            },
            "value": {
                "type": "string",
                "mutable": true,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The value of the input."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "value",
                "defaultValue": "''"
            },
            "type": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "NativeWaInput['type']",
                    "resolved": "\"date\" | \"datetime-local\" | \"email\" | \"number\" | \"password\" | \"search\" | \"tel\" | \"text\" | \"time\" | \"url\"",
                    "references": {
                        "NativeWaInput": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-input/ir-input.tsx",
                            "id": "src/components/ui/ir-input/ir-input.tsx::NativeWaInput"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The type of input. Works the same as a native `<input>` element, but only a subset of types are supported. Defaults\nto `text`."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "type",
                "defaultValue": "'text'"
            },
            "defaultValue": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "NativeWaInput['defaultValue']",
                    "resolved": "string",
                    "references": {
                        "NativeWaInput": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-input/ir-input.tsx",
                            "id": "src/components/ui/ir-input/ir-input.tsx::NativeWaInput"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The default value of the form control. Primarily used for resetting the form control."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "default-value"
            },
            "size": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "NativeWaInput['size']",
                    "resolved": "\"l\" | \"large\" | \"m\" | \"medium\" | \"s\" | \"small\" | \"xl\" | \"xs\"",
                    "references": {
                        "NativeWaInput": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-input/ir-input.tsx",
                            "id": "src/components/ui/ir-input/ir-input.tsx::NativeWaInput"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The input's size."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "size",
                "defaultValue": "'s'"
            },
            "appearance": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "NativeWaInput['appearance']",
                    "resolved": "\"filled\" | \"filled-outlined\" | \"outlined\"",
                    "references": {
                        "NativeWaInput": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-input/ir-input.tsx",
                            "id": "src/components/ui/ir-input/ir-input.tsx::NativeWaInput"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The input's visual appearance."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "appearance"
            },
            "pill": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "NativeWaInput['pill']",
                    "resolved": "boolean",
                    "references": {
                        "NativeWaInput": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-input/ir-input.tsx",
                            "id": "src/components/ui/ir-input/ir-input.tsx::NativeWaInput"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Draws a pill-style input with rounded edges."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "pill"
            },
            "returnMaskedValue": {
                "type": "boolean",
                "mutable": true,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "return-masked-value",
                "defaultValue": "false"
            },
            "label": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "NativeWaInput['label']",
                    "resolved": "string",
                    "references": {
                        "NativeWaInput": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-input/ir-input.tsx",
                            "id": "src/components/ui/ir-input/ir-input.tsx::NativeWaInput"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The input's label. If you need to display HTML, use the `label` slot instead."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "label"
            },
            "hint": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "NativeWaInput['hint']",
                    "resolved": "string",
                    "references": {
                        "NativeWaInput": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-input/ir-input.tsx",
                            "id": "src/components/ui/ir-input/ir-input.tsx::NativeWaInput"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The input's hint. If you need to display HTML, use the `hint` slot instead."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "hint"
            },
            "withClear": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "NativeWaInput['withClear']",
                    "resolved": "boolean",
                    "references": {
                        "NativeWaInput": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-input/ir-input.tsx",
                            "id": "src/components/ui/ir-input/ir-input.tsx::NativeWaInput"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Adds a clear button when the input is not empty."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "with-clear"
            },
            "placeholder": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "NativeWaInput['placeholder']",
                    "resolved": "string",
                    "references": {
                        "NativeWaInput": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-input/ir-input.tsx",
                            "id": "src/components/ui/ir-input/ir-input.tsx::NativeWaInput"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Placeholder text to show as a hint when the input is empty."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "placeholder"
            },
            "readonly": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "NativeWaInput['readonly']",
                    "resolved": "boolean",
                    "references": {
                        "NativeWaInput": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-input/ir-input.tsx",
                            "id": "src/components/ui/ir-input/ir-input.tsx::NativeWaInput"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Makes the input readonly."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "readonly"
            },
            "passwordToggle": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "NativeWaInput['passwordToggle']",
                    "resolved": "boolean",
                    "references": {
                        "NativeWaInput": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-input/ir-input.tsx",
                            "id": "src/components/ui/ir-input/ir-input.tsx::NativeWaInput"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Adds a button to toggle the password's visibility. Only applies to password types."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "password-toggle"
            },
            "passwordVisible": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "NativeWaInput['passwordVisible']",
                    "resolved": "boolean",
                    "references": {
                        "NativeWaInput": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-input/ir-input.tsx",
                            "id": "src/components/ui/ir-input/ir-input.tsx::NativeWaInput"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Determines whether or not the password is currently visible. Only applies to password input types."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "password-visible"
            },
            "withoutSpinButtons": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "NativeWaInput['withoutSpinButtons']",
                    "resolved": "boolean",
                    "references": {
                        "NativeWaInput": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-input/ir-input.tsx",
                            "id": "src/components/ui/ir-input/ir-input.tsx::NativeWaInput"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Hides the browser's built-in increment/decrement spin buttons for number inputs."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "without-spin-buttons"
            },
            "form": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "NativeWaInput['form']",
                    "resolved": "HTMLFormElement",
                    "references": {
                        "NativeWaInput": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-input/ir-input.tsx",
                            "id": "src/components/ui/ir-input/ir-input.tsx::NativeWaInput"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "By default, form controls are associated with the nearest containing `<form>` element. This attribute allows you\nto place the form control outside of a form and associate it with the form that has this `id`. The form must be in\nthe same document or shadow root for this to work."
                },
                "getter": false,
                "setter": false
            },
            "required": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "NativeWaInput['required']",
                    "resolved": "boolean",
                    "references": {
                        "NativeWaInput": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-input/ir-input.tsx",
                            "id": "src/components/ui/ir-input/ir-input.tsx::NativeWaInput"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Makes the input a required field."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "required"
            },
            "pattern": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "NativeWaInput['pattern']",
                    "resolved": "string",
                    "references": {
                        "NativeWaInput": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-input/ir-input.tsx",
                            "id": "src/components/ui/ir-input/ir-input.tsx::NativeWaInput"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "A regular expression pattern to validate input against."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "pattern"
            },
            "minlength": {
                "type": "number",
                "mutable": false,
                "complexType": {
                    "original": "NativeWaInput['minlength']",
                    "resolved": "number",
                    "references": {
                        "NativeWaInput": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-input/ir-input.tsx",
                            "id": "src/components/ui/ir-input/ir-input.tsx::NativeWaInput"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The minimum length of input that will be considered valid."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "minlength"
            },
            "maxlength": {
                "type": "number",
                "mutable": false,
                "complexType": {
                    "original": "NativeWaInput['maxlength']",
                    "resolved": "number",
                    "references": {
                        "NativeWaInput": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-input/ir-input.tsx",
                            "id": "src/components/ui/ir-input/ir-input.tsx::NativeWaInput"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The maximum length of input that will be considered valid."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "maxlength"
            },
            "min": {
                "type": "any",
                "mutable": false,
                "complexType": {
                    "original": "NativeWaInput['min']",
                    "resolved": "number | string",
                    "references": {
                        "NativeWaInput": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-input/ir-input.tsx",
                            "id": "src/components/ui/ir-input/ir-input.tsx::NativeWaInput"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The input's minimum value. Only applies to date and number input types."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "min"
            },
            "max": {
                "type": "any",
                "mutable": false,
                "complexType": {
                    "original": "NativeWaInput['max']",
                    "resolved": "number | string",
                    "references": {
                        "NativeWaInput": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-input/ir-input.tsx",
                            "id": "src/components/ui/ir-input/ir-input.tsx::NativeWaInput"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The input's maximum value. Only applies to date and number input types."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "max"
            },
            "step": {
                "type": "any",
                "mutable": false,
                "complexType": {
                    "original": "NativeWaInput['step']",
                    "resolved": "\"any\" | number",
                    "references": {
                        "NativeWaInput": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-input/ir-input.tsx",
                            "id": "src/components/ui/ir-input/ir-input.tsx::NativeWaInput"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Specifies the granularity that the value must adhere to, or the special value `any` which means no stepping is\nimplied, allowing any numeric value. Only applies to date and number input types."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "step"
            },
            "autocapitalize": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "NativeWaInput['autocapitalize']",
                    "resolved": "\"characters\" | \"none\" | \"off\" | \"on\" | \"sentences\" | \"words\"",
                    "references": {
                        "NativeWaInput": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-input/ir-input.tsx",
                            "id": "src/components/ui/ir-input/ir-input.tsx::NativeWaInput"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Controls whether and how text input is automatically capitalized as it is entered by the user."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "autocapitalize"
            },
            "autocorrect": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "NativeWaInput['autocorrect']",
                    "resolved": "boolean",
                    "references": {
                        "NativeWaInput": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-input/ir-input.tsx",
                            "id": "src/components/ui/ir-input/ir-input.tsx::NativeWaInput"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Indicates whether the browser's autocorrect feature is on or off."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "autocorrect"
            },
            "autocomplete": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "NativeWaInput['autocomplete']",
                    "resolved": "string",
                    "references": {
                        "NativeWaInput": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-input/ir-input.tsx",
                            "id": "src/components/ui/ir-input/ir-input.tsx::NativeWaInput"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Specifies what permission the browser has to provide assistance in filling out form field values. Refer to\n[this page on MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete) for available values."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "autocomplete",
                "defaultValue": "'off'"
            },
            "autofocus": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "NativeWaInput['autofocus']",
                    "resolved": "boolean",
                    "references": {
                        "NativeWaInput": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-input/ir-input.tsx",
                            "id": "src/components/ui/ir-input/ir-input.tsx::NativeWaInput"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Indicates that the input should receive focus on page load."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "autofocus"
            },
            "enterkeyhint": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "NativeWaInput['enterkeyhint']",
                    "resolved": "\"done\" | \"enter\" | \"go\" | \"next\" | \"previous\" | \"search\" | \"send\"",
                    "references": {
                        "NativeWaInput": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-input/ir-input.tsx",
                            "id": "src/components/ui/ir-input/ir-input.tsx::NativeWaInput"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Used to customize the label or icon of the Enter key on virtual keyboards."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "enterkeyhint"
            },
            "spellcheck": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "NativeWaInput['spellcheck']",
                    "resolved": "boolean",
                    "references": {
                        "NativeWaInput": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-input/ir-input.tsx",
                            "id": "src/components/ui/ir-input/ir-input.tsx::NativeWaInput"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Enables spell checking on the input."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "spellcheck"
            },
            "inputmode": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "NativeWaInput['inputmode']",
                    "resolved": "\"decimal\" | \"email\" | \"none\" | \"numeric\" | \"search\" | \"tel\" | \"text\" | \"url\"",
                    "references": {
                        "NativeWaInput": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-input/ir-input.tsx",
                            "id": "src/components/ui/ir-input/ir-input.tsx::NativeWaInput"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Tells the browser what type of data will be entered by the user, allowing it to display the appropriate virtual\nkeyboard on supportive devices."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "inputmode"
            },
            "withLabel": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "NativeWaInput['withLabel']",
                    "resolved": "boolean",
                    "references": {
                        "NativeWaInput": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-input/ir-input.tsx",
                            "id": "src/components/ui/ir-input/ir-input.tsx::NativeWaInput"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Used for SSR. Will determine if the SSRed component will have the label slot rendered on initial paint."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "with-label"
            },
            "withHint": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "NativeWaInput['withHint']",
                    "resolved": "boolean",
                    "references": {
                        "NativeWaInput": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-input/ir-input.tsx",
                            "id": "src/components/ui/ir-input/ir-input.tsx::NativeWaInput"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Used for SSR. Will determine if the SSRed component will have the hint slot rendered on initial paint."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "with-hint"
            },
            "mask": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "MaskProp",
                    "resolved": "\"autofix\" | \"blocks\" | \"commit\" | \"definitions\" | \"dispatch\" | \"displayChar\" | \"eager\" | \"format\" | \"lazy\" | \"mapToRadix\" | \"mask\" | \"max\" | \"min\" | \"normalizeZeros\" | \"overwrite\" | \"padFractionalZeros\" | \"parent\" | \"parse\" | \"placeholderChar\" | \"prepare\" | \"prepareChar\" | \"radix\" | \"scale\" | \"skipInvalid\" | \"thousandsSeparator\" | \"validate\" | ((value: string, masked: Masked<any>) => boolean) | ArrayConstructor | DateConstructor | ExtendFactoryArgOptions<{ expose?: boolean; }>[] | Masked<any> | MaskedDynamic<any> | MaskedFunction<any> | MaskedNumber | MaskedPattern<string> | MaskedRegExp | NumberConstructor | Omit<MaskedDateOptions, \"mask\"> & { mask: DateConstructor; } | RegExp | string | { mask: Masked<any>; } & Omit<Partial<Pick<Masked<any>, \"mask\" | \"format\" | \"parent\" | \"prepare\" | \"prepareChar\" | \"validate\" | \"commit\" | \"parse\" | \"overwrite\" | \"eager\" | \"skipInvalid\" | \"autofix\">>, \"mask\"> | { mask: MaskedDate; } & Omit<MaskedDateFactoryOptions, \"mask\"> | { mask: MaskedDynamic<any>; } & Omit<Partial<Pick<MaskedDynamic<any>, \"mask\" | \"format\" | \"parent\" | \"prepare\" | \"prepareChar\" | \"validate\" | \"commit\" | \"parse\" | \"overwrite\" | \"eager\" | \"skipInvalid\" | \"autofix\" | \"dispatch\">>, \"mask\"> | { mask: MaskedEnum; } & Omit<MaskedEnumOptions, \"mask\"> | { mask: MaskedFunction<any>; } & Omit<Partial<Pick<MaskedFunction<any>, \"mask\" | \"format\" | \"parent\" | \"prepare\" | \"prepareChar\" | \"validate\" | \"commit\" | \"parse\" | \"overwrite\" | \"eager\" | \"skipInvalid\" | \"autofix\">>, \"mask\"> | { mask: MaskedNumber; } & Omit<Partial<Pick<MaskedNumber, \"mask\" | \"format\" | \"min\" | \"max\" | \"parent\" | \"prepare\" | \"prepareChar\" | \"validate\" | \"commit\" | \"parse\" | \"overwrite\" | \"eager\" | \"skipInvalid\" | \"autofix\" | \"radix\" | \"thousandsSeparator\" | \"mapToRadix\" | \"scale\" | \"normalizeZeros\" | \"padFractionalZeros\">>, \"mask\"> | { mask: MaskedPattern<string>; } & Omit<Partial<Pick<MaskedPattern<string>, \"mask\" | \"format\" | \"parent\" | \"prepare\" | \"prepareChar\" | \"validate\" | \"commit\" | \"parse\" | \"overwrite\" | \"eager\" | \"skipInvalid\" | \"autofix\" | \"definitions\" | \"blocks\" | \"placeholderChar\" | \"displayChar\" | \"lazy\">>, \"mask\"> | { mask: MaskedRange; } & Omit<MaskedRangeOptions, \"mask\"> | { mask: MaskedRegExp; } & Omit<Partial<Pick<MaskedRegExp, \"mask\" | \"format\" | \"parent\" | \"prepare\" | \"prepareChar\" | \"validate\" | \"commit\" | \"parse\" | \"overwrite\" | \"eager\" | \"skipInvalid\" | \"autofix\">>, \"mask\"> | { mask: typeof Masked; } & Omit<Partial<Pick<Masked<any>, \"mask\" | \"format\" | \"parent\" | \"prepare\" | \"prepareChar\" | \"validate\" | \"commit\" | \"parse\" | \"overwrite\" | \"eager\" | \"skipInvalid\" | \"autofix\">>, \"mask\"> | { mask: typeof MaskedDate; } & Omit<MaskedDateFactoryOptions, \"mask\"> | { mask: typeof MaskedDynamic; } & Omit<Partial<Pick<MaskedDynamic<any>, \"mask\" | \"format\" | \"parent\" | \"prepare\" | \"prepareChar\" | \"validate\" | \"commit\" | \"parse\" | \"overwrite\" | \"eager\" | \"skipInvalid\" | \"autofix\" | \"dispatch\">>, \"mask\"> | { mask: typeof MaskedEnum; } & Omit<MaskedEnumOptions, \"mask\"> | { mask: typeof MaskedFunction; } & Omit<Partial<Pick<MaskedFunction<any>, \"mask\" | \"format\" | \"parent\" | \"prepare\" | \"prepareChar\" | \"validate\" | \"commit\" | \"parse\" | \"overwrite\" | \"eager\" | \"skipInvalid\" | \"autofix\">>, \"mask\"> | { mask: typeof MaskedNumber; } & Omit<Partial<Pick<MaskedNumber, \"mask\" | \"format\" | \"min\" | \"max\" | \"parent\" | \"prepare\" | \"prepareChar\" | \"validate\" | \"commit\" | \"parse\" | \"overwrite\" | \"eager\" | \"skipInvalid\" | \"autofix\" | \"radix\" | \"thousandsSeparator\" | \"mapToRadix\" | \"scale\" | \"normalizeZeros\" | \"padFractionalZeros\">>, \"mask\"> | { mask: typeof MaskedPattern; } & Omit<Partial<Pick<MaskedPattern<string>, \"mask\" | \"format\" | \"parent\" | \"prepare\" | \"prepareChar\" | \"validate\" | \"commit\" | \"parse\" | \"overwrite\" | \"eager\" | \"skipInvalid\" | \"autofix\" | \"definitions\" | \"blocks\" | \"placeholderChar\" | \"displayChar\" | \"lazy\">>, \"mask\"> | { mask: typeof MaskedRange; } & Omit<MaskedRangeOptions, \"mask\"> | { mask: typeof MaskedRegExp; } & Omit<Partial<Pick<MaskedRegExp, \"mask\" | \"format\" | \"parent\" | \"prepare\" | \"prepareChar\" | \"validate\" | \"commit\" | \"parse\" | \"overwrite\" | \"eager\" | \"skipInvalid\" | \"autofix\">>, \"mask\"> | { readonly mask: \"HH:mm\"; readonly blocks: { readonly HH: { readonly mask: typeof MaskedRange; readonly from: 0; readonly to: 23; readonly placeholderChar: \"H\"; }; readonly mm: { readonly mask: typeof MaskedRange; readonly from: 0; readonly to: 59; readonly placeholderChar: \"m\"; }; }; readonly lazy: true; readonly placeholderChar: \"_\"; } | ({ readonly mask: DateConstructor; readonly pattern: \"DD/MM/YYYY\"; readonly lazy: false; readonly min: Date; readonly max: Date; readonly format: (date: any) => string; readonly parse: (str: any) => Date; readonly autofix: true; readonly placeholderChar: \"_\"; readonly blocks: { readonly YYYY: { readonly mask: typeof MaskedRange; readonly from: 1900; readonly to: string; readonly placeholderChar: \"Y\"; }; readonly MM: { readonly mask: typeof MaskedRange; readonly from: 1; readonly to: 12; readonly placeholderChar: \"M\"; }; readonly DD: { readonly mask: typeof MaskedRange; readonly from: 1; readonly to: 31; readonly placeholderChar: \"D\"; }; }; }) | { readonly mask: NumberConstructor; readonly scale: 2; readonly radix: \".\"; readonly mapToRadix: readonly [\",\"]; readonly normalizeZeros: true; readonly min: 0; readonly max: 99; } | { readonly mask: NumberConstructor; readonly scale: 2; readonly radix: \".\"; readonly mapToRadix: readonly [\",\"]; readonly normalizeZeros: true; readonly padFractionalZeros: true; readonly thousandsSeparator: \",\"; } | ({ readonly mask: RegExp; readonly overwrite: false; readonly prepare: (appended: any) => any; readonly commit: (value: any, masked: any) => void; }) | ({ readonly mask: RegExp; readonly overwrite: false; readonly prepare: (value: string) => string; readonly validate: (value: string) => boolean; }) | ({ readonly mask: RegExp; readonly prepare: (chars: string, masked: Masked<any>, flags?: { tail?: boolean; }) => string; readonly commit: (value: string, masked: Masked<any>) => void; })",
                    "references": {
                        "MaskProp": {
                            "location": "local",
                            "path": "/Users/davidchowaifaty/code/igloorooms-apps/modified-ir-webcmp/src/components/ui/ir-input/ir-input.tsx",
                            "id": "src/components/ui/ir-input/ir-input.tsx::MaskProp"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Mask for the input field (optional)"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "mask"
            },
            "disabled": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Disables the input."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "disabled"
            },
            "inputClass": {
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
                    "text": "Custom CSS classes applied to the inner `<wa-input>` element.\n\nYou can also target the exposed parts `::part(input)` and `::part(base)`\nfor deeper styling of the native input and container."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "input-class"
            }
        };
    }
    static get states() {
        return {
            "isValid": {},
            "slotState": {}
        };
    }
    static get events() {
        return [{
                "method": "textChange",
                "name": "text-change",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                }
            }, {
                "method": "inputBlur",
                "name": "input-blur",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "complexType": {
                    "original": "void",
                    "resolved": "void",
                    "references": {}
                }
            }, {
                "method": "inputFocus",
                "name": "inputFocus",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "complexType": {
                    "original": "void",
                    "resolved": "void",
                    "references": {}
                }
            }, {
                "method": "inputCleared",
                "name": "inputCleared",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "complexType": {
                    "original": "void",
                    "resolved": "void",
                    "references": {}
                }
            }];
    }
    static get methods() {
        return {
            "focusInput": {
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
                    "text": "",
                    "tags": []
                }
            },
            "blurInput": {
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
                    "text": "",
                    "tags": []
                }
            },
            "getNativeInput": {
                "complexType": {
                    "signature": "() => Promise<HTMLInputElement | undefined>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        },
                        "HTMLInputElement": {
                            "location": "global",
                            "id": "global::HTMLInputElement"
                        },
                        "WaInput": {
                            "location": "global",
                            "id": "global::WaInput"
                        }
                    },
                    "return": "Promise<HTMLInputElement>"
                },
                "docs": {
                    "text": "Returns the native `<input>` element nested inside `wa-input`.\nNeeded by composite controls (e.g. `ir-autocomplete`) to wire ARIA\ncombobox attributes and element reflection onto the real input.",
                    "tags": []
                }
            }
        };
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "disabled",
                "methodName": "handleDisabledChange"
            }, {
                "propName": "mask",
                "methodName": "handleMaskPropsChange"
            }, {
                "propName": "min",
                "methodName": "handleMaskPropsChange"
            }, {
                "propName": "max",
                "methodName": "handleMaskPropsChange"
            }, {
                "propName": "aria-invalid",
                "methodName": "handleAriaInvalidChange"
            }, {
                "propName": "value",
                "methodName": "handleValueChange"
            }];
    }
    static get attachInternalsMemberName() { return "internals"; }
}
