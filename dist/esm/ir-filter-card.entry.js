import { r as registerInstance, h } from './index-DKZeCK8T.js';
import { t } from './t-kZ3CEDjP.js';
import './locale-scope-Jre4lb6k.js';

const irFilterCardCss = () => `:host{box-sizing:border-box !important}:host *,:host *::before,:host *::after{box-sizing:inherit !important;padding:0;margin:0}[hidden]{display:none !important}:host{display:block;min-width:20vw;height:100%;flex:1}.filters__header{display:flex;align-items:center;justify-content:space-between}.filters__title-group{display:flex;align-items:center;gap:0.5rem}.filters__icon{width:1.125rem;height:1.125rem;flex-shrink:0;color:var(--wa-color-text-quiet)}.filters__title{margin:0;font-size:var(--wa-font-size-m);font-weight:var(--wa-font-weight-heading);color:var(--wa-color-text-normal)}.filters__body{display:flex;flex-direction:column;gap:var(--wa-space-m, 1rem)}.filters__card__collapsed::part(body){display:none}.filters__actions{display:flex;align-items:center;justify-content:flex-end;gap:1rem;padding-top:1rem}::slotted([slot='footer']){margin-top:1rem;display:flex;align-items:center;gap:1rem}`;

const IrFilterCard = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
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
        return (h("wa-card", { key: '176a4d024cf9143718bcd3fcae4b8d0e55914908', class: expanded ? '' : 'filters__card__collapsed' }, h("div", { key: '9b684d5cf559266af3a77dfafa0192d66e97663a', part: "header", class: "filters__header", slot: "header" }, h("div", { key: 'c18a96939f841f685bfa40d5d391cf2910a03ec1', class: "filters__title-group" }, h("wa-icon", { key: '047e008c36e92d28a360e9ef1a56744d6efc9c3c', name: "filter", style: { fontSize: '1rem' } }), h("h4", { key: '762569e06f43c001cedfebf8a42e6776be04863f', class: "filters__title" }, t('Lcz_Filter', { fallback: 'Filter' }))), !this.isDesktop && (h("ir-custom-button", { key: '2b05c5bd9bf4530794637fbe90871b66ffe6d662', appearance: "plain", class: "filters__collapse-btn", variant: "neutral", id: "drawer-icon", "aria-expanded": expanded ? 'true' : 'false', "aria-controls": "hkTasksFiltersCollapse", onClickHandler: () => (this.collapsed = !this.collapsed) }, h("wa-icon", { key: '9c9e3bdf693d731c490796f4110be8b8cc41b866', style: { fontSize: '1rem' }, name: expanded ? 'eye-slash' : 'eye' })))), h("div", { key: 'eafb9b3658eb8b016cadc0db8e2ee010f0dbfd38', part: "filter-body", class: 'filters__body' }, h("slot", { key: '1d0f6fd1a8d0e05ecbb3809d7eb81fd407c3254f' })), h("div", { key: '9cfa5d8b1799801f37f421d6f33b8443baa66490', part: "footer", class: 'filters__actions' }, h("slot", { key: '406f6ee40391b952c8f179d8bf10bd513bd66855', name: "footer" }))));
    }
};
IrFilterCard.style = irFilterCardCss();

export { IrFilterCard as ir_filter_card };
