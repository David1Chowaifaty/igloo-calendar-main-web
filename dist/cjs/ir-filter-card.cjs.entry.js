'use strict';

var index = require('./index-IDeZZwEK.js');
var t = require('./t-Bzpk4HGQ.js');
require('./locale-scope-Cch-vf1R.js');

const irFilterCardCss = () => `:host{box-sizing:border-box !important}:host *,:host *::before,:host *::after{box-sizing:inherit !important;padding:0;margin:0}[hidden]{display:none !important}:host{display:block;min-width:20vw;height:100%;flex:1}.filters__header{display:flex;align-items:center;justify-content:space-between}.filters__title-group{display:flex;align-items:center;gap:0.5rem}.filters__icon{width:1.125rem;height:1.125rem;flex-shrink:0;color:var(--wa-color-text-quiet)}.filters__title{margin:0;font-size:var(--wa-font-size-m);font-weight:var(--wa-font-weight-heading);color:var(--wa-color-text-normal)}.filters__body{display:flex;flex-direction:column;gap:var(--wa-space-m, 1rem)}.filters__card__collapsed::part(body){display:none}.filters__actions{display:flex;align-items:center;justify-content:flex-end;gap:1rem;padding-top:1rem}::slotted([slot='footer']){margin-top:1rem;display:flex;align-items:center;gap:1rem}`;

const IrFilterCard = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    /** Viewport at/above which the filter body is always shown and the toggle is hidden. */
    static DESKTOP_QUERY = '(min-width: 1024px)';
    collapsed = true;
    isDesktop = false;
    mediaQuery;
    componentWillLoad() {
        this.mediaQuery = window.matchMedia(IrFilterCard.DESKTOP_QUERY);
        this.isDesktop = this.mediaQuery.matches;
        this.mediaQuery.addEventListener('change', this.handleViewportChange);
    }
    disconnectedCallback() {
        this.mediaQuery?.removeEventListener('change', this.handleViewportChange);
    }
    handleViewportChange = (e) => {
        this.isDesktop = e.matches;
    };
    render() {
        // On desktop the body is always expanded; the collapse state only applies below the breakpoint.
        const expanded = this.isDesktop || !this.collapsed;
        return (index.h("wa-card", { key: '80be77f8e9e15899f6ed07aed0d08fdcc736dd1e', class: expanded ? '' : 'filters__card__collapsed' }, index.h("div", { key: 'b41e2f713a4d9b09bcc34eb32e5e22c651aa7c36', part: "header", class: "filters__header", slot: "header" }, index.h("div", { key: '4c56ed1a97f29b474fc2a158a02cc8425f444880', class: "filters__title-group" }, index.h("wa-icon", { key: '9f87e54b5bd49f99d3a0e833a64428bd07c41076', name: "filter", style: { fontSize: '1rem' } }), index.h("h4", { key: 'c095cc55eef7dbdbd4c2b19882895dd4f5161a29', class: "filters__title" }, t.t('Lcz_Filter', { fallback: 'Filter' }))), !this.isDesktop && (index.h("ir-custom-button", { key: 'edec5ea32467c8d14b9c172b05797013e4cd1a39', appearance: "plain", class: "filters__collapse-btn", variant: "neutral", id: "drawer-icon", "aria-expanded": expanded ? 'true' : 'false', "aria-controls": "hkTasksFiltersCollapse", onClickHandler: () => (this.collapsed = !this.collapsed) }, index.h("wa-icon", { key: 'd899d5b643c950565a5e8f2200491fd5ce1c4082', style: { fontSize: '1rem' }, name: expanded ? 'eye-slash' : 'eye' })))), index.h("div", { key: 'd32f34a1e426d8dad8d998374473f4321dbe14e4', part: "filter-body", class: 'filters__body' }, index.h("slot", { key: 'eb7d1d205efe356d143da9d91bb0b6ec0dc105d5' })), index.h("div", { key: 'f630e9bb13e98661553b69895acc5420c3922aa0', part: "footer", class: 'filters__actions' }, index.h("slot", { key: '5ab761caf4020d16bf3cdf870e53ab606320a32b', name: "footer" }))));
    }
};
IrFilterCard.style = irFilterCardCss();

exports.ir_filter_card = IrFilterCard;
