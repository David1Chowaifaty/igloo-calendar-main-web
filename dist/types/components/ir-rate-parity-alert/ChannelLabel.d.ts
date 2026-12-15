import { FunctionalComponent } from '../../stencil-public-runtime';
type ChannelLabelProps = {
    /** Unique DOM id, used to anchor the tooltips to the icon and the offer button. */
    logoId: string;
    name: string;
    icon?: string | null;
    /** The channel's own page for this stay. Without a valid web address there is no offer button. */
    offerUrl?: string | null;
};
/** A channel's logo with its name as a tooltip (or the name itself when it has no logo of its own), followed by a button that opens its offer. */
export declare const ChannelLabel: FunctionalComponent<ChannelLabelProps>;
export {};
