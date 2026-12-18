'use strict';

var index = require('./index-IDeZZwEK.js');

/** The API sends this shared placeholder for every channel it has no logo for. */
const GENERIC_ICON = /\/other\.png$/i;
/** A channel's logo with its name as a tooltip, or the name itself when it has no logo of its own. */
const ChannelLabel = ({ logoId, name, icon }) => {
    const hasLogo = icon && !GENERIC_ICON.test(icon);
    return [hasLogo && index.h("wa-tooltip", { for: logoId }, name), hasLogo ? index.h("img", { id: logoId, class: "booked-by-source__logo", src: icon, alt: name }) : index.h("span", null, name)];
};

exports.ChannelLabel = ChannelLabel;
