import { r as registerInstance, h, H as Host } from './index-Bo8aZu4-.js';
import { t } from './t-Dmc_XSjd.js';
import './locales.store-dGO-4cZS.js';

const irNewBadgeCss = () => `:host{display:inline-flex}.new-badge{font-weight:400;text-align:center;vertical-align:middle !important;text-transform:uppercase;letter-spacing:0.02em;line-height:1;display:inline-flex;align-items:center;justify-content:center;width:fit-content;white-space:nowrap;background:#ff4961;color:white;padding:0.2rem 0.3rem;font-size:0.75rem !important;border-radius:4px}`;

const IrNewBadge = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, { key: '04a37ae7d96edd136c3304c7c08f9d09c879fb3a' }, h("span", { key: '02d35e56c09577baae010a10032fe6a8d8e1c6e4', class: "new-badge" }, t('Lcz_New', { fallback: 'new' }))));
    }
};
IrNewBadge.style = irNewBadgeCss();

export { IrNewBadge as ir_new_badge };
