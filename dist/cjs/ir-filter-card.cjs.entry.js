'use strict';

var index = require('./index-DHtMR1k2.js');
var t = require('./t-DoQbzPaU.js');
require('./locales.store-CDGGdQYn.js');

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
        return (index.h("wa-card", { key: 'b078f3584a1623ffa2f491b9e4973f4eb2d47295', class: expanded ? '' : 'filters__card__collapsed' }, index.h("div", { key: '069012a573986316a8606f00171ee2b49f7563a0', part: "header", class: "filters__header", slot: "header" }, index.h("div", { key: '6fdca24a032c843800f8734714dad5905e62b071', class: "filters__title-group" }, index.h("wa-icon", { key: 'c24d59b59ecd8e619994538825daa73d6e332a7b', name: "filter", style: { fontSize: '1rem' } }), index.h("h4", { key: 'ee423e922826c4279dd5f25ad0853e81f32189ed', class: "filters__title" }, t.t('Lcz_Filter', { fallback: 'Filter' }))), !this.isDesktop && (index.h("ir-custom-button", { key: '314254752ac73220fffd7d7eb716c675ea064fbe', appearance: "plain", class: "filters__collapse-btn", variant: "neutral", id: "drawer-icon", "aria-expanded": expanded ? 'true' : 'false', "aria-controls": "hkTasksFiltersCollapse", onClickHandler: () => (this.collapsed = !this.collapsed) }, index.h("wa-icon", { key: '40411d042a0f1628faa8c10efb95dfc7c0f18da8', style: { fontSize: '1rem' }, name: expanded ? 'eye-slash' : 'eye' })))), index.h("div", { key: 'c02e30af3d3c780d07f37f8c41685472ee4f5ad6', part: "filter-body", class: 'filters__body' }, index.h("slot", { key: '042d86c64c2b6a0be37f81f24f62619aae818d55' })), index.h("div", { key: '54988b09276ba2c5d2a2e090d82f499d0b841667', part: "footer", class: 'filters__actions' }, index.h("slot", { key: '4d66ed48772cc77d02cab516dfbcdd732baff922', name: "footer" }))));
    }
};
IrFilterCard.style = irFilterCardCss();

exports.ir_filter_card = IrFilterCard;
