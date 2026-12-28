import { r as registerInstance, h } from './index-CvsvRSZX.js';
import { t } from './t-ubyOkpZ0.js';
import { b as formatCount, c as formatNumber } from './number-Dit07nwU.js';
import './locales.store-DmT3qA3j.js';
import './ir-date-BOThxy6T.js';
import './language-observer-CHgzsZkY.js';
import './moment-Mki5YqAR.js';
import './_commonjsHelpers-BFTU3MAI.js';

const irOtaServiceCss = () => `.sc-ir-ota-service-h{display:block}.extra-channel-service-container.sc-ir-ota-service{display:flex;align-items:center;justify-content:space-between;gap:0.5rem}.extra-channel-service-container.sc-ir-ota-service *.sc-ir-ota-service{padding:0;margin:0;box-sizing:border-box}.extra-channel-service-actions.sc-ir-ota-service{display:flex;align-items:center;gap:0.5rem}.extra-channel-service-conditional-date.sc-ir-ota-service{margin-top:0.5rem}`;

const IrOtaService = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    service;
    render() {
        return (h("div", { key: 'e7df4a2ef97348d00e2fc335ee5216c5143db35f', class: "p-1" }, h("div", { key: '448bf8d0df27845b5dcbf7bf3cbe2da127febc16', class: "m-0 p-0 d-flex align-items-center justify-content-between" }, h("p", { key: '8af2e40741ca23e2028ee8535023b34c24c6aa48', class: "m-0 d-flex align-items-center", style: { gap: '0.5rem' } }, h("b", { key: '7424d8f29ba4398a7756412f90b7cada434405a8' }, this.service.name), h("span", { key: '42670fe4fbb44110b9878d833f45dffeb9dfd697', class: "p-0 m-0" }, formatCount(this.service?.persons), " ", this.service.persons > 1 ? t('Lcz_PersonPlural', { fallback: 'persons' }) : t('Lcz_PersonSingular', { fallback: 'person' })), h("span", { key: '25d89c6502c6241816abdc34f20360a6729f1081', class: "p-0 m-0" }, formatCount(this.service?.nights), " ", this.service.nights > 1 ? t('Lcz_Nights', { fallback: 'nights' }) : t('Lcz_Night', { fallback: 'night' }))), h("b", { key: '92adef311601d4b36f9748add9523360261f10cd' }, formatNumber(this.service.total_price, { minimumFractionDigits: 2, maximumFractionDigits: 2 }))), h("div", { key: 'b3305f00f19414f5f27f7e732bbf6a28820891f8' }, h("ir-label", { key: '85e9bce26d7d9368b751fff068a9a835bf408eb2', containerStyle: { margin: '0', padding: '0' }, content: this.service?.price_mode, labelText: t('Lcz_PriceMode', { fallback: 'Price mode:' }) }), h("ir-label", { key: 'fa6b2117658345d5949d4d9b45dcc44067fcaf0f', containerStyle: { margin: '0', padding: '0' }, class: "m-0 p-0", content: this.service?.price_per_unit?.toString(), labelText: t('Lcz_PricePerUnit', { fallback: 'Price per unit:' }) }))));
    }
};
IrOtaService.style = irOtaServiceCss();

export { IrOtaService as ir_ota_service };
