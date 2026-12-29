import type WaCard from '@awesome.me/webawesome/dist/components/card/card';
declare const ENABLED_KEY = "SMART_PARITY_ENABLED";
declare const PERCENTAGE_KEY = "SMART_PARITY_UNDERCUT_PCT";
/** The settings by the key they are stored under. */
type Settings = {
    [ENABLED_KEY]: '0' | '1';
    [PERCENTAGE_KEY]: string;
};
/**
 * Smart discount settings of a property, which hotels know as the Direct Rate Optimizer: whether its direct price follows
 * the lowest OTA price, and whether it matches it or by how many percent it stays under it. Its
 * Save button stores them, and so does calling `save()` or submitting the form it is in or that `form` names.
 *
 * @part card - The card around the settings. Set `--spacing` on it to change the space inside.
 * @part card-header - The top of the card.
 * @part card-header-content - Inside `card-header`: the row with the title and the switch.
 * @part card-heading - The title and its description.
 * @part card-title - The title, when `label` sets one.
 * @part card-title-heading - The `h4` around the title. Style `card-title` instead for the text, whose color can't be changed here.
 * @part card-description - The sentence under the title.
 * @part card-description-name - The feature's name in that sentence.
 * @part card-body - The inside of the card, under its header.
 * @part card-body-content - Inside `card-body`: holds the content, and the loader over it.
 * @part content - The dropdown, the note and the Save button. Set `max-inline-size` on it to change how wide they get.
 * @part loader - Covers the content while the settings load.
 * @part loader-spinner - The spinner in the loader.
 * @part loader-spinner-base - The spinner's drawing.
 * @part switch - The switch with its On or Off label.
 * @part switch-base - The wrapper inside the switch.
 * @part switch-control - The track of the switch.
 * @part switch-thumb - The knob of the switch.
 * @part switch-label - The label of the switch.
 * @part switch-name - What the switch turns on, only there for screen readers.
 * @part switch-state - The word On or Off.
 * @part switch-state-on - The same word, only while on.
 * @part select - The dropdown.
 * @part select-form-control - The wrapper inside the dropdown.
 * @part select-label - The dropdown's label, only there for screen readers.
 * @part select-input - The wrapper around the dropdown's box and its list.
 * @part select-combobox - The dropdown's box.
 * @part select-display-input - The chosen option's text.
 * @part select-expand-icon - The dropdown's arrow.
 * @part select-listbox - The list of options.
 * @part option - An option.
 * @part option-label - The text of an option.
 * @part option-checked-icon - The check mark of the chosen option.
 * @part callout - The note about the next update.
 * @part callout-icon - The wrapper around the note's icon.
 * @part callout-symbol - The note's icon.
 * @part callout-symbol-svg - The drawing of the note's icon.
 * @part callout-message - The text of the note.
 * @part save-button - The Save button's place in the content. Its look is on the parts below, named by `ir-custom-button`.
 * @part base - The Save button itself.
 * @part label - The Save button's text.
 * @part spinner - The Save button's spinner while saving.
 */
export declare class IrSmartDiscount {
    el: HTMLIrSmartDiscountElement;
    /** Authentication token issued by the PMS backend. Leave it out inside a component that already set one. */
    ticket: string;
    /** ID of the property (hotel) the settings belong to. */
    propertyid: number;
    /** Two-letter language code used for translations and API locale. */
    language: string;
    /** API base URL override. */
    baseurl: string;
    /** Id of the form whose submission saves the settings. Without it, the form around the component does, if there is one. */
    form: string;
    /** Title of the card. Without it, the card has none. */
    label: string;
    /** The card's look, as on `wa-card`. The default has no visible border, background or shadow. */
    appearance: WaCard['appearance'];
    /** Leaves the switch out: saving then always turns the discount on. */
    hideSwitch: boolean;
    /** The settings as shown; null until they have loaded. */
    settings: Settings | null;
    /** Also until there is a property and a ticket to load with. */
    isLoading: boolean;
    /** Set by the first save, so an empty percentage isn't marked before the user is done. */
    showsErrors: boolean;
    private apiClient;
    private roomService;
    private propertyService;
    /** Only passes `language` on, to switch the strings: the settings don't depend on the language. */
    private languageSync;
    /** The settings as stored, so only what changed is saved. */
    private stored;
    /** Drops a response that lands after a newer load started. */
    private loadSeq;
    /** The save on its way, which a second call joins. */
    pendingSave: Promise<boolean> | null;
    private formEl;
    connectedCallback(): void;
    componentWillLoad(): void;
    disconnectedCallback(): void;
    attachForm(): void;
    private detachForm;
    /** The browser would leave the page, and drop the requests with it. */
    private handleFormSubmit;
    handlePropertyChange(): void;
    languageChanged(next: string, previous: string): void;
    private load;
    private readSettings;
    /** Turning the discount on takes a percentage. */
    private get lacksPercentage();
    /**
     * Stores the settings that changed, each with its own request, and tells the user. Resolves to whether they are all
     * stored: false when the percentage is missing, a request failed, or there is nothing to save yet.
     */
    save(): Promise<boolean>;
    private saveChanges;
    private update;
    private describe;
    private renderSwitch;
    render(): any;
}
export {};
