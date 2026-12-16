import { FunctionalComponent } from '../../stencil-public-runtime';
type ChannelLabelProps = {
    /** Unique DOM id, used to anchor the tooltip to the icon. */
    logoId: string;
    name: string;
    icon?: string | null;
};
/** A channel's logo with its name as a tooltip, or the name itself when it has no logo of its own. */
export declare const ChannelLabel: FunctionalComponent<ChannelLabelProps>;
export {};
