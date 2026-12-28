import { r as registerInstance, h, H as Host } from './index-CvsvRSZX.js';
import { t } from './t-ubyOkpZ0.js';
import './locales.store-DmT3qA3j.js';

const irNewBadgeCss = () => `:host{display:inline-flex}.new-badge{font-weight:400;text-align:center;vertical-align:middle !important;text-transform:uppercase;letter-spacing:0.02em;line-height:1;display:inline-flex;align-items:center;justify-content:center;width:fit-content;white-space:nowrap;background:#ff4961;color:white;padding:0.2rem 0.3rem;font-size:0.75rem !important;border-radius:4px}`;

const IrNewBadge = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '72805ec08784bd0ae75463e26cbeff5a58b83f42' }, h("span", { key: '10872bea9f80af7d5f37cbb1ef4637e666f8546f', class: "new-badge" }, t('Lcz_New', { fallback: 'new' }))));
    }
};
IrNewBadge.style = irNewBadgeCss();

export { IrNewBadge as ir_new_badge };
