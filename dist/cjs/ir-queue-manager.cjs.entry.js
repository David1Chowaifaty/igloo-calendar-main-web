'use strict';

var index = require('./index-CHsnZg7P.js');
var ApiClient = require('./ApiClient-C1DB9gUb.js');
var irInterceptor_store = require('./ir-interceptor.store-BSKJsViZ.js');
var axios = require('./axios-EresIryl.js');
var locale_controller = require('./locale.controller-Cohk9iE0.js');
var t = require('./t-BjwWTtFs.js');
require('./language-injector-BAyhgjk2.js');
require('./locales.store-B2fFyTsA.js');
require('./_commonjsHelpers-BJu3ubxk.js');
require('./language-observer-DKp37LIu.js');
require('./index-CLqkDPTC.js');

const irQueueManagerCss = () => `.sc-ir-queue-manager-h{display:flex;flex-direction:column;height:100%}.queue-page.sc-ir-queue-manager{display:flex;flex-direction:column;gap:1rem}.queue-grid.sc-ir-queue-manager{display:flex;flex-direction:column;gap:1rem}.queue-grid.sc-ir-queue-manager wa-card.sc-ir-queue-manager{width:100%}.queue-item.sc-ir-queue-manager{display:grid;align-items:center;gap:0.75rem;margin-bottom:0.5rem}.queue-page__header.sc-ir-queue-manager{display:flex;align-items:center;gap:1rem;margin-bottom:1rem}.page-title.sc-ir-queue-manager{margin-bottom:0}.queue-item__property.sc-ir-queue-manager{font-size:0.9rem;line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.queue-item__status.sc-ir-queue-manager{display:grid;grid-template-columns:repeat(4, 1fr);align-items:center}.queue-item__progress.sc-ir-queue-manager{grid-column:span 3}.queue-item__count.sc-ir-queue-manager{text-align:end;font-size:0.85rem}@media (min-width: 768px){.queue-grid.sc-ir-queue-manager{display:grid;grid-template-columns:repeat(2, 1fr)}}@media (min-width: 1024px){.queue-item.sc-ir-queue-manager{grid-template-columns:300px 1fr}}`;

const IrQueueManager = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    get el() { return index.getElement(this); }
    ticket = '';
    language = 'en';
    isLoading = true;
    apiClientService = new ApiClient.ApiClient();
    data;
    componentWillLoad() {
        if (this.ticket) {
            this.apiClientService.setApiClient(this.ticket);
            this.init();
        }
    }
    handleTicketChange(newValue, oldValue) {
        if (newValue !== oldValue && newValue) {
            this.apiClientService.setApiClient(this.ticket);
            this.init();
        }
    }
    async init() {
        await Promise.all([this.fetchData(), locale_controller.LocaleController.load({ language: this.language, tables: locale_controller.SCREEN_TABLES.queueManager })]);
        this.isLoading = false;
    }
    async fetchData() {
        const { data } = await axios.axios.post('/Get_Q_Summary', {});
        if (data.ExceptionMsg) {
            return;
        }
        this.data = data.My_Result.map(r => {
            const { pendingRequests, properties } = this.formatResults(r.properties);
            return {
                pendingRequests,
                properties,
                q_name: r.q_name,
                total_pending: r.total_pending,
            };
        });
    }
    formatResults(data) {
        if (!data) {
            return { properties: [], pendingRequests: [] };
        }
        const parsed = data
            .split(',')
            .map(item => {
            const [property, pending] = item.split('|').map(v => v.trim());
            const pendingNumber = Number(pending);
            if (!property || Number.isNaN(pendingNumber)) {
                return null;
            }
            return {
                property,
                pending: pendingNumber,
            };
        })
            .filter((v) => v !== null);
        // 🔽 Sort by pending requests (highest first)
        parsed.sort((a, b) => b.pending - a.pending);
        return {
            properties: parsed.map(p => p.property),
            pendingRequests: parsed.map(p => p.pending),
        };
    }
    render() {
        if (this.isLoading) {
            return index.h("ir-loading-screen", null);
        }
        return (index.h(index.Host, null, index.h("ir-interceptor", null), index.h("ir-toast", null), index.h("div", { class: "ir-page__container" }, index.h("div", { class: "queue-page__header" }, index.h("h3", { class: "page-title" }, t.t('Lcz_PendingQueues', { fallback: 'Pending Queues' })), index.h("ir-custom-button", { onClickHandler: () => {
                this.fetchData();
            }, appearance: "filled", loading: irInterceptor_store.isRequestPending('/Get_Q_Summary') }, index.h("wa-icon", { name: "refresh" }))), this.data.length === 0 && index.h("ir-empty-state", { style: { marginTop: '20vh' } }), index.h("div", { class: "queue-grid" }, this.data.map(d => (index.h("wa-details", { open: false }, index.h("p", { slot: "summary" }, d.q_name, " (", d.total_pending, " ", t.t('Lcz_TotalPending', { fallback: 'total pending' }), ")"), d.properties.map((property, index$1) => {
            const pending = d.pendingRequests[index$1];
            const percentage = d.total_pending > 0 ? (pending / d.total_pending) * 100 : 0;
            return (index.h("div", { class: "queue-item" }, index.h("span", { class: "queue-item__property" }, property), index.h("div", { class: "queue-item__status" }, index.h("wa-progress-bar", { class: "queue-item__progress", value: percentage }), index.h("span", { class: "queue-item__count" }, pending, " (", percentage.toFixed(2), "%)"))));
        }))))))));
    }
    static get watchers() { return {
        "ticket": [{
                "handleTicketChange": 0
            }]
    }; }
};
IrQueueManager.style = irQueueManagerCss();

exports.ir_queue_manager = IrQueueManager;
