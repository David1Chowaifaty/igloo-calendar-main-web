'use strict';

var index = require('./index-IDeZZwEK.js');
var t = require('./t-Bzpk4HGQ.js');
require('./locale-scope-Cch-vf1R.js');

const irEmptyStateCss = () => `:host{box-sizing:border-box !important}:host *,:host *::before,:host *::after{box-sizing:inherit !important;padding:0;margin:0}[hidden]{display:none !important}:host{display:flex;flex-direction:column;gap:var(--wa-space-m);align-items:center}::slotted([slot='icon']){font-size:2rem}.icon_container{display:flex;align-items:center;justify-content:center;width:3.5rem;height:3.5rem;border-radius:0.875rem;background:var(--wa-color-brand-fill-quiet, #eff6ff);color:var(--wa-color-brand-fill-loud, #2563eb);font-size:1.5rem;margin-bottom:0.5rem}.message{margin:0;font-size:1rem;font-weight:600;color:var(--wa-color-text-normal, #111827)}.message.--secondary{font-weight:400;color:var(--wa-color-neutral-400, #a1a1aa)}`;

const IrEmptyState = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    message;
    showIcon = true;
    render() {
        return (index.h(index.Host, { key: 'd4b8660d14f6654a40828f3f6fe36905ce5440fa' }, index.h("slot", { key: 'b34245c7d0d9a27cec24de97a2dde524373f1a6d', name: "icon" }, this.showIcon && (index.h("div", { key: '2c38eaf54aa2135ff558bbd089003b586746da2c', class: 'icon_container' }, index.h("wa-icon", { key: '2c5c553bc455b59b169dad2204d17c558d14500d', name: "ban", style: { transform: 'rotate(90deg)' } })))), index.h("p", { key: '69f11e0c499a706743da19766dee6ea00761848a', part: "message", class: `message ${this.showIcon ? '' : '--secondary'}` }, this.message || t.t('Lcz_NoRecordsFound', { fallback: 'No records found' })), index.h("slot", { key: 'd008e68923b783bec3f6ae5410ad505f0270c1d3' })));
    }
};
IrEmptyState.style = irEmptyStateCss();

exports.ir_empty_state = IrEmptyState;
