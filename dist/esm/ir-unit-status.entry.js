import { r as registerInstance, c as createEvent, h, H as Host } from './index-CvsvRSZX.js';
import { H as HouseKeepingService, h as housekeeping_store } from './index-BAsJBWQA.js';
import { t } from './t-ubyOkpZ0.js';
import './index-DeW5X45W.js';
import './locales.store-DmT3qA3j.js';
import './axios-B50ozOIF.js';
import './_commonjsHelpers-BFTU3MAI.js';
import './commonSchemas-D8h4CN7r.js';
import './locale.controller-BZDK3XAs.js';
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
        return (h(Host, { key: '69cee9be55b939862d4d6a5278d44fa57f5747d2', class: "card p-1" }, h("ir-title", { key: '3ede48deb912d91d3d3b7167f3b4bce93c1b7868', label: t('Lcz_RoomOrUnitStatus', { fallback: 'Room or Unit Status' }) }), h("div", { key: 'de39dc6e1dba9334ce8f80d843fb65d2d3a837bb', class: "table-container" }, h("table", { key: '52292f0509f2823a3df00d1bcc1c90e28f952212' }, h("thead", { key: '322fb9fd1ab6a49a5a48ca14a6c2324206086c95' }, h("tr", { key: '75fa4e7ac1a4b9f7569976fff7db75c83a485d8a' }, h("th", { key: '5062091fcc7586e8a3929e1f79d081efb850962c' }, t('Lcz_Status', { fallback: 'Status' })), h("th", { key: 'b77592087db2e461f1a734028c673679f02e2bb8', class: 'text-center' }, t('Lcz_Code', { fallback: 'Code' })), h("th", { key: '255cb274073e62a790b703890f8f9989f64ca8d2' }, t('Lcz_Action', { fallback: 'Action' })))), h("tbody", { key: '895a6f98365db57010b58e5add9d3387571aeb8d' }, housekeeping_store.hk_criteria.statuses?.map(status => (h("tr", { key: status.code }, h("td", null, h("div", { class: "status-container" }, h("span", { class: `circle ${status.style.shape} ${status.style.color}` }), h("p", null, status.description))), h("td", null, status.code), h("td", null, h("div", { class: "action-container" }, h("p", { class: 'm-0' }, status.action), status.code === 'VAC' && (h("div", null, h("ir-select", { selectedValue: status.inspection_mode.is_active ? status.inspection_mode?.window.toString() : '', firstOption: t('Lcz_No', { fallback: 'No' }), onSelectChange: this.handleSelectChange.bind(this), data: Array.from(Array(7 + 1), (_, i) => i).map(i => {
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
