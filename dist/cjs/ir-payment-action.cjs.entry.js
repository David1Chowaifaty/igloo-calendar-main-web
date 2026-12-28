'use strict';

var index = require('./index-DHtMR1k2.js');
var moment = require('./moment-CdViwxPQ.js');
require('./calendar-data-CSznH-WR.js');
require('./booking.dto-CoE7ybFw.js');
var irDate = require('./ir-date-DcgU6GRB.js');
var t = require('./t-DoQbzPaU.js');
var number = require('./number-CWfTdHj1.js');
require('./locales.store-CDGGdQYn.js');
require('./index-CLqkDPTC.js');
require('./type-CGs9vIqN.js');
require('./language-observer-DKp37LIu.js');
require('./_commonjsHelpers-BJu3ubxk.js');

const irPaymentActionCss = () => `.sc-ir-payment-action-h{display:block;--label-col:6rem;--amount-col:1ch;--payment-action-bg:rgba(255, 73, 97, 10%);--payment-action-border:rgba(255, 73, 97, 40%)}.action-container.overdue.sc-ir-payment-action{--payment-action-bg:rgba(255, 73, 97, 5%);--payment-action-border:rgba(255, 73, 97, 40%)}.action-container.future.sc-ir-payment-action{--payment-action-bg:rgb(30, 159, 242, 5%);--payment-action-border:rgba(30, 159, 242, 40%)}.action-container.overdue.sc-ir-payment-action:hover{--payment-action-bg:rgba(255, 73, 97, 10%);--payment-action-border:rgba(255, 73, 97, 50%)}.action-container.future.sc-ir-payment-action:hover{--payment-action-bg:rgb(30, 159, 242, 10%);--payment-action-border:rgba(30, 159, 242, 50%)}.action-container.sc-ir-payment-action{display:flex;align-items:center;gap:1rem;background:var(--payment-action-bg);padding:0.5rem 1rem;box-sizing:border-box;border:1px solid var(--payment-action-border);border-radius:0.25rem;transition:all 0.3s ease-in-out}.overdue_action.sc-ir-payment-action,.future_action.sc-ir-payment-action{display:inline-flex;align-items:center;gap:0.5rem;border-radius:0.25rem;min-width:0}.action-container.overdue.sc-ir-payment-action .overdue_action.sc-ir-payment-action{color:#ff4961}.future_action.sc-ir-payment-action{color:#1e9ff2}.payment-meta.sc-ir-payment-action{display:flex;align-items:center;gap:1rem}.alert-message.sc-ir-payment-action{display:none}.action-container.overdue.sc-ir-payment-action .alert-message.sc-ir-payment-action{text-transform:capitalize}.amount_action.sc-ir-payment-action{font-weight:600;font-variant-numeric:tabular-nums;text-align:end;justify-self:end;white-space:nowrap}.meta-grid.sc-ir-payment-action{display:flex;flex-direction:column;flex:1 1 0%}.payment-reason.sc-ir-payment-action{font-size:12px;color:hsl(230, 10%, 46%, 80%)}.date_action.sc-ir-payment-action{font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.action-container.sc-ir-payment-action p.sc-ir-payment-action{margin:0;padding:0}.action-row.sc-ir-payment-action{display:contents}@media (min-width: 640px){.sc-ir-payment-action-h{--amount-col:8ch}.alert-message.sc-ir-payment-action{display:inline-flex}.amount_action.sc-ir-payment-action{justify-self:auto}.action-container.sc-ir-payment-action{display:grid;grid-template-columns:var(--label-col) 1fr auto;align-items:center}.payment-meta.sc-ir-payment-action{display:grid;grid-template-columns:var(--amount-col) 1fr;align-items:center;column-gap:1rem;min-width:0}}`;

const IrPaymentAction = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.generatePayment = index.createEvent(this, "generatePayment", 7);
    }
    paymentAction;
    generatePayment;
    render() {
        const paymentActionType = this.paymentAction.type.toLowerCase();
        const isFutureAction = paymentActionType === 'future';
        return (index.h("div", { key: 'b377d0d5769b1cc74f695310042085a836e9f3a3', class: `action-container ${isFutureAction ? 'future' : 'overdue'}` }, index.h("div", { key: '1631a9bad3cc6e45935540bc4c195ff18c79b8df', class: 'action-row' }, !isFutureAction && (index.h("div", { key: 'fb7942eacadcd9549d38f5f161be7aaaa83d5708', class: 'overdue_action' }, index.h("svg", { key: '69188fe738740c909e1acd767d21d79a315ca725', height: 16, width: 16, xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 512 512" }, index.h("path", { key: '50a3c9e25ef2a0d99c3cb8c18c35800555ee44bb', fill: "currentColor", d: "M256 32c14.2 0 27.3 7.5 34.5 19.8l216 368c7.3 12.4 7.3 27.7 .2 40.1S486.3 480 472 480L40 480c-14.3 0-27.6-7.7-34.7-20.1s-7-27.8 .2-40.1l216-368C228.7 39.5 241.8 32 256 32zm0 128c-13.3 0-24 10.7-24 24l0 112c0 13.3 10.7 24 24 24s24-10.7 24-24l0-112c0-13.3-10.7-24-24-24zm32 224a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z" })), index.h("span", { key: '280dbd8fbe7804229c21c9286aa5c22599c63f22', class: "alert-message" }, paymentActionType))), paymentActionType === 'future' && this.paymentAction.amount > 0 && (index.h("div", { key: 'bc7da85b29a52389a1028126bd6dfb1e203de9fc', class: 'future_action ' }, index.h("svg", { key: '585bd701b2e460a111c83685b6d66e7de22e6313', xmlns: "http://www.w3.org/2000/svg", height: 16, width: 16, viewBox: "0 0 512 512" }, index.h("path", { key: '6c64aef1ff68f0a8f47b7f4b36610694b236a20c', fill: "currentColor", d: "M256 0a256 256 0 1 1 0 512A256 256 0 1 1 256 0zM232 120l0 136c0 8 4 15.5 10.7 20l96 64c11 7.4 25.9 4.4 33.3-6.7s4.4-25.9-6.7-33.3L280 243.2 280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24z" })), index.h("span", { key: '452bf665c80adba9d36c4b9c82ff25ce960c8587', class: "alert-message" }, moment.hooks(new Date(this.paymentAction.due_on)).isSame(new Date()) ? t.t('Lcz_Today', { fallback: 'Today' }) : t.t('Lcz_FutureLabel', { fallback: 'Future' })))), index.h("div", { key: '9c48771cac313545138f98395e2430bf8dfd7a55', class: "meta-grid" }, index.h("div", { key: '22bae9663736aa8efa310af7dd87b8fd58253c53', class: "payment-meta" }, index.h("p", { key: 'bb817e9caa9c96d77bc8774e478219cef61b6528', class: "amount_action" }, number.formatAmount(this.paymentAction.currency.symbol, this.paymentAction.amount)), index.h("p", { key: '9332774786e78d8c3d980ef4adaf702cbbde4183', class: "date_action" }, irDate.formatDate(new Date(this.paymentAction.due_on), 'ddd, MMM DD YYYY'))))), index.h("div", { key: 'ef782aedc53a515366922b0fbf43897587efad74', style: { width: 'fit-content' } }, index.h("ir-button", { key: '34743d3b251782510e4e15e2c895c0284b75b81e', btn_color: "dark", text: t.t('Lcz_Pay', { fallback: 'Pay' }), size: "sm", onClickHandler: () => this.generatePayment.emit(this.paymentAction) }))));
    }
};
IrPaymentAction.style = irPaymentActionCss();

exports.ir_payment_action = IrPaymentAction;
