import { r as registerInstance, c as createEvent, h, H as Host } from './index-Bo8aZu4-.js';
import { H as HouseKeepingService, h as housekeeping_store } from './index-DOpSNCPq.js';
import { t } from './t-Dmc_XSjd.js';
import './index-DeW5X45W.js';
import './locales.store-dGO-4cZS.js';
import './axios-B50ozOIF.js';
import './_commonjsHelpers-BFTU3MAI.js';
import './commonSchemas-w7ahfEkC.js';
import './locale.controller-BKrvgDmB.js';
import './language-injector-CNdaG-6c.js';
import './language-observer-CHgzsZkY.js';

const irUnitStatusCss = () => `.sc-ir-unit-status-h{display:block}.circle.sc-ir-unit-status{display:inline-flex;border-radius:50%}.green.sc-ir-unit-status{background:#57f707}.red.sc-ir-unit-status{background:rgb(199, 139, 36)}.orange.sc-ir-unit-status{background:#ff9149}.table-container.sc-ir-unit-status{width:100%;overflow-x:auto}.black.sc-ir-unit-status{background:#ff4961}table.sc-ir-unit-status{width:max-content}td.sc-ir-unit-status{min-width:140px;text-align:center;height:2rem}.smallcircle.sc-ir-unit-status{height:7px;width:7px}.bigcircle.sc-ir-unit-status{height:7px;width:7px}.status-container.sc-ir-unit-status,.action-container.sc-ir-unit-status{display:flex;align-items:center;gap:8px}.status-container.sc-ir-unit-status p.sc-ir-unit-status{margin:0}`;

const IrUnitStatus = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
        this.resetData = createEvent(this, "resetData", 7);
    }
    housekeepingService = new HouseKeepingService();
    resetData;
    async handleSelectChange(e) {
        try {
            e.stopPropagation();
            e.stopImmediatePropagation();
            const window = e.detail;
            let mode;
            if (window === '') {
                mode = {
                    is_active: false,
                    window: -1,
                };
            }
            else {
                mode = {
                    is_active: true,
                    window: +window,
                };
            }
            await this.housekeepingService.setExposedInspectionMode(housekeeping_store.default_properties.property_id, mode);
            this.resetData.emit(null);
        }
        catch (error) {
            console.error(error);
        }
    }
    render() {
        return (h(Host, { key: '06cd5fd6a850a6255e2505c9b743113732c1b273', class: "card p-1" }, h("ir-title", { key: '03f3a8c64d454687ae18b3380ba963af0ecffb4f', label: t('Lcz_RoomOrUnitStatus', { fallback: 'Room or Unit Status' }) }), h("div", { key: '039c99a50d86cf592eef80c6d203f377299776c3', class: "table-container" }, h("table", { key: '3ad615faf0ab1c8293c4d474cddeeb1e35ac04c0' }, h("thead", { key: '0ea679e97207369b037cbb780f9db78bb56f6ee5' }, h("tr", { key: 'f73f55462f69b671bef2e3112972cda8f9859a17' }, h("th", { key: '225304ffa57f4fd2efac06addc0f1210654de3f3' }, t('Lcz_Status', { fallback: 'Status' })), h("th", { key: '1f1b2c06082cabcb2ebc43f4c09e723d28ff4a7f', class: 'text-center' }, t('Lcz_Code', { fallback: 'Code' })), h("th", { key: '6dcc0d2369a92c1340480edde744033c5243b14b' }, t('Lcz_Action', { fallback: 'Action' })))), h("tbody", { key: '0e7c93b88c5371a6c9296ecf93d2e683c7a51b4b' }, housekeeping_store.hk_criteria.statuses?.map(status => (h("tr", { key: status.code }, h("td", null, h("div", { class: "status-container" }, h("span", { class: `circle ${status.style.shape} ${status.style.color}` }), h("p", null, status.description))), h("td", null, status.code), h("td", null, h("div", { class: "action-container" }, h("p", { class: 'm-0' }, status.action), status.code === 'VAC' && (h("div", null, h("ir-select", { selectedValue: status.inspection_mode.is_active ? status.inspection_mode?.window.toString() : '', firstOption: t('Lcz_No', { fallback: 'No' }), onSelectChange: this.handleSelectChange.bind(this), data: Array.from(Array(7 + 1), (_, i) => i).map(i => {
                const text = i === 0
                    ? t('Lcz_YesOnTheSameDay', { fallback: 'Yes on the same day' })
                    : i === 1
                        ? t('Lcz_DayPrior', { params: [i.toString()] })
                        : t('Lcz_DaysPrior', { params: [i.toString()] });
                return {
                    text,
                    value: i.toString(),
                };
            }) })))))))))))));
    }
};
IrUnitStatus.style = irUnitStatusCss();

export { IrUnitStatus as ir_unit_status };
