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
        return (h("wa-card", { key: '48d14af9afec24bb2d923373ac77b52b60d49929', class: expanded ? '' : 'filters__card__collapsed' }, h("div", { key: '7af4ed7afd3de2e3b50124deb91b7bdc8d7d6e53', part: "header", class: "filters__header", slot: "header" }, h("div", { key: '7bb9804f9df2a8d3c8ba5338b4b8254e465121a9', class: "filters__title-group" }, h("wa-icon", { key: '99810d323852d3bd37d52cd258efc9e5099bdf5b', name: "filter", style: { fontSize: '1rem' } }), h("h4", { key: '1e62fba58d875678304c2a22e32d2d630830bf2e', class: "filters__title" }, t('Lcz_Filter', { fallback: 'Filter' }))), !this.isDesktop && (h("ir-custom-button", { key: 'b1f96e1522832384d9be4d097e0c0ccec2332e85', appearance: "plain", class: "filters__collapse-btn", variant: "neutral", id: "drawer-icon", "aria-expanded": expanded ? 'true' : 'false', "aria-controls": "hkTasksFiltersCollapse", onClickHandler: () => (this.collapsed = !this.collapsed) }, h("wa-icon", { key: 'b5b6d4f35929be13c84661088e072103d7a8ca6c', style: { fontSize: '1rem' }, name: expanded ? 'eye-slash' : 'eye' })))), h("div", { key: '955b72ce6af41eeb32936f002f59a1f3f7217890', part: "filter-body", class: 'filters__body' }, h("slot", { key: '3cf7afb0a35bbcc2180a3ce1242e6b39114264a4' })), h("div", { key: '2cd63d191cf5c2ad8a17af1f3e13f3fe9f7467f6', part: "footer", class: 'filters__actions' }, h("slot", { key: '91478caeb142302fba190c9c57fae9305d78f66e', name: "footer" }))));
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
