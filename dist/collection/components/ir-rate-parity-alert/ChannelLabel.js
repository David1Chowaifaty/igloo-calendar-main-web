import { h } from "@stencil/core";
import { t } from "../../services/locale/t";
/** The API sends this shared placeholder for every channel it has no logo for. */
const GENERIC_ICON = /\/other\.png$/i;
/** Only complete http(s) addresses: anything else would open a broken page, or run as a script. */
function isWebUrl(value) {
    try {
        return ['http:', 'https:'].includes(new URL(value).protocol);
    }
    catch {
        return false;
    }
}
/** A channel's logo with its name as a tooltip (or the name itself when it has no logo of its own), followed by a button that opens its offer. */
export const ChannelLabel = ({ logoId, name, icon, offerUrl }) => {
    const hasLogo = icon && !GENERIC_ICON.test(icon);
    const hasOffer = isWebUrl(offerUrl);
    const offerId = `${logoId}-offer`;
    const offerLabel = t('Lcz_ViewOffer', { fallback: 'View offer' });
    return [
        hasLogo && h("wa-tooltip", { for: logoId }, name),
        hasLogo ? h("img", { id: logoId, class: "booked-by-source__logo", src: icon, alt: name }) : h("span", null, name),
        hasOffer && h("wa-tooltip", { for: offerId }, offerLabel),
        hasOffer && (h("ir-custom-button", { id: offerId, class: "channel-offer-btn", iconBtn: true, variant: "neutral", appearance: "plain", href: offerUrl, target: "_blank", rel: "noopener noreferrer", "data-testid": "rate-parity-offer" }, h("wa-icon", { name: "arrow-up-right-from-square", label: offerLabel }))),
    ];
};
