import { h } from "@stencil/core";
import { t } from "../../services/locale/t";
export class IrFilterCard {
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
        return (h("wa-card", { key: 'c0647db92dfa849fefb70fbcf4fdf6bca1091d5c', class: expanded ? '' : 'filters__card__collapsed' }, h("div", { key: 'd7f97253fe87f8f375a252ec54f238043b4f3d53', part: "header", class: "filters__header", slot: "header" }, h("div", { key: '8373683740c3dc05fdb27f65c8a732a00f543d2e', class: "filters__title-group" }, h("wa-icon", { key: '544129ed8351dfee17020d8d1ad735416ded317a', name: "filter", style: { fontSize: '1rem' } }), h("h4", { key: '0d20b4908106d9a0118e98a417b299fead67cdbb', class: "filters__title" }, t('Lcz_Filter', { fallback: 'Filter' }))), !this.isDesktop && (h("ir-custom-button", { key: 'f993ad0892fa82962cba0a3164ba5d2b4e7ebc62', appearance: "plain", class: "filters__collapse-btn", variant: "neutral", id: "drawer-icon", "aria-expanded": expanded ? 'true' : 'false', "aria-controls": "hkTasksFiltersCollapse", onClickHandler: () => (this.collapsed = !this.collapsed) }, h("wa-icon", { key: 'fc81999ccdafe8b25bd22d90cf8aeebade421b49', style: { fontSize: '1rem' }, name: expanded ? 'eye-slash' : 'eye' })))), h("div", { key: '771e4e162e40137cb439d0bed647da10241f6e59', part: "filter-body", class: 'filters__body' }, h("slot", { key: '72b1b129447498e29c48cce51a06cf24f68a6db9' })), h("div", { key: 'fe9257cba321d3f5b2d8beaf3ae5bbf8cb9d22e8', part: "footer", class: 'filters__actions' }, h("slot", { key: '6090d279000f0a11787fccf98e19c538404430c9', name: "footer" }))));
    }
    static get is() { return "ir-filter-card"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-filter-card.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-filter-card.css"]
        };
    }
    static get states() {
        return {
            "collapsed": {},
            "isDesktop": {}
        };
    }
}
