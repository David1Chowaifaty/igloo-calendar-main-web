import type WaCallout from '@awesome.me/webawesome/dist/components/callout/callout';
import { EventEmitter } from '../../stencil-public-runtime';
import type { RateParityAlertItem } from "../../services/system/types";
export type NativeCallout = WaCallout;
/**
 * Warns a hotel that an OTA undercuts its direct rate, according to the latest Google Hotels rate parity run. It loads
 * the run itself and shows nothing at all until then, when the run fails to load, or when it doesn't list the property.
 * It keeps the property's rates in session storage for `cacheDays` days, or until the next Thursday run if that comes
 * first (see rate-parity-storage.ts).
 *
 * Clicking the alert opens ir-rate-parity-drawer. Its X asks whether to hide it until the page reloads or, through a
 * cookie, until the next Thursday run (see rate-parity-dismissal.ts).
 *
 * It can sit alone on a page or inside another component: it brings an ir-toast and an ir-interceptor only while nothing
 * else on the page provides them (see page-services.store.ts).
 *
 * @part banner - The alert's box. Set `border-radius: 0` on it for square corners. Not `base`, which its buttons already export.
 * @part icon - The wrapper around the warning icon.
 * @part message - The wrapper around the title and the buttons.
 * @part title - The alert's sentence, with the arrow at its end.
 * @part arrow - The arrow icon that ends the sentence. Set `font-size` on it to resize it; it follows the sentence's size otherwise.
 * @part actions - The wrapper around the X.
 * @part dismiss-icon - The X icon. Set `font-size` on it to resize it.
 */
export declare class IrRateParityBanner {
    el: HTMLIrRateParityBannerElement;
    /** Authentication token issued by the PMS backend. */
    ticket: string;
    /** ID of the property (hotel) to check. */
    propertyid: number;
    /** Two-letter language code used for translations and API locale. */
    language: string;
    /** API base URL override. */
    baseurl: string;
    /** How many days the property's rates stay in session storage once stored. The next Thursday run ends them sooner. */
    cacheDays: number;
    /** The alert's size: its text, padding, icons and buttons. */
    size: NativeCallout['size'];
    /** The property's row in the latest rate parity run, when an OTA undercuts its direct rate; null otherwise. */
    item: RateParityAlertItem | null;
    /** When that run checked the rates (`run_datetime_utc`); the drawer shows it with the next check. */
    checkedAt: string | null;
    isDrawerOpen: boolean;
    isDismissOpen: boolean;
    /** Hidden "for now": until the page reloads. */
    isHiddenForNow: boolean;
    /** Emitted with `true` when the alert appears and `false` when it goes away, so the host page can make room for it. */
    rateParityBannerVisibilityChange: EventEmitter<boolean>;
    private apiClient;
    private systemService;
    /** Only passes `language` on, to switch the strings. The rates don't depend on the language, so it isn't connected to reload them. */
    private languageSync;
    /** Drops a response that lands after a newer load started. */
    private loadSeq;
    private wasVisible;
    /** Set once rendered: the interceptor must be on the page before the first request, and props set earlier are read then. */
    private isReady;
    connectedCallback(): void;
    componentWillLoad(): void;
    componentDidLoad(): void;
    componentDidRender(): void;
    disconnectedCallback(): void;
    ticketChanged(next: string, previous: string): void;
    propertyChanged(next: number, previous: number): void;
    languageChanged(next: string, previous: string): void;
    /** Finds the property in the latest rate parity run; the run only lists properties an OTA undercuts. Shows nothing until it lands, or if it fails. */
    private load;
    /** The property's rates from the server, joining a request already on its way with the same ticket. */
    private fetchRates;
    /** Asks the server for the property's rates in the latest run, and keeps them for the next visits in this tab. */
    private requestRates;
    /** Wraps the first `figure` in a translated sentence in a highlight; the sentence as is when the translation leaves it out. */
    private emphasize;
    /** Whether the alert shows: the latest run lists the property and the hotel hasn't hidden it. */
    private get isVisible();
    /** Hides the alert on this page; `untilNextRun` also keeps it hidden on later visits until the next Thursday run. */
    private hide;
    /**
     * A click anywhere on the alert does what its arrow does. Clicks on the arrow or the X are left to those buttons, so
     * the arrow doesn't act twice and hiding the alert doesn't also open it.
     */
    private handleBannerClick;
    private renderBanner;
    /** Asks whether to hide the alert until the page reloads or until the next Thursday run. */
    private renderDismissDialog;
    render(): any;
}
