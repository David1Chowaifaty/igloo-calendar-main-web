import { EventEmitter } from '../../stencil-public-runtime';
declare const ENABLED_KEY = "SMART_PARITY_ENABLED";
declare const PERCENTAGE_KEY = "SMART_PARITY_UNDERCUT_PCT";
/** The settings by the key they are stored under. */
type Settings = {
    [ENABLED_KEY]: '0' | '1';
    [PERCENTAGE_KEY]: string;
};
/**
 * Smart discount settings of a property: whether its direct price follows the lowest OTA price, and by how many percent
 * it stays under it. It has no button of its own: call `save()`, or submit the form it is in or that `form` names.
 *
 * @part card - The card around the settings: plain, without side padding.
 * @part card-body - The inside of the card. Set `padding` on it to give the settings room.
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
    /** The settings as shown; null until they have loaded. */
    settings: Settings | null;
    isLoading: boolean;
    /** Set by the first save, so an empty percentage isn't marked before the user is done. */
    showsErrors: boolean;
    /** Emitted with `true` once the settings have loaded and can be saved, and with `false` when others start loading. */
    smartDiscountReadyChange: EventEmitter<boolean>;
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
    private pendingSave;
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
    render(): any;
}
export {};
