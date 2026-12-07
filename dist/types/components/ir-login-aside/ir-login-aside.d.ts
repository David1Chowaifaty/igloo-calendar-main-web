import type { TLocaleEntries } from "../../stores/locales.store";
export type LoginAsideView = 'image' | 'calendar' | 'dynamic-pricing' | 'showcase';
export declare class IrLoginAside {
    /** Which aside content to render. */
    view: LoginAsideView;
    /** Image URL, used when `view` is `image`. */
    imageSrc: string;
    /** Alternative text for the image. Empty means decorative. */
    imageAlt: string;
    /**
     * Host-provided `Lcz_*` translations, passed through to every view that shows copy. Each label
     * comes from the `locales` store when it has the key, then from these entries, then English.
     */
    localeEntries: TLocaleEntries | null;
    render(): any;
}
