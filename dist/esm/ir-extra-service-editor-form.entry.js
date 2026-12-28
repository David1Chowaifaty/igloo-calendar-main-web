import { r as registerInstance, c as createEvent, h } from './index-CvsvRSZX.js';
import { E as ExtraServicesService } from './index-Cwrfpwat.js';
import { A as AccommodationExtraCode, E as ExtraServiceSection, a as ExtraServiceDefinitionSchema, d as defaultDayUseConfig } from './types-FaKFQ_Mj.js';
import { V as VatIncludedCodes } from './enums-BPejnXUt.js';
import { j as showToast } from './utils-BiLUlVzO.js';
import { t } from './t-ubyOkpZ0.js';
import './axios-B50ozOIF.js';
import './_commonjsHelpers-BFTU3MAI.js';
import './index-DeW5X45W.js';
import './moment-Mki5YqAR.js';
import './calendar-data-C3JhmtqZ.js';
import './locales.store-DmT3qA3j.js';
import './booking.dto-Ck0tMxK6.js';
import './type-B558UoTO.js';
import './ir-date-BOThxy6T.js';
import './language-observer-CHgzsZkY.js';
import './calendar-dates-D3hVfsrC.js';

const irExtraServiceEditorFormCss = () => `.extra-service-form.sc-ir-extra-service-editor-form{display:flex;flex-direction:column;gap:1rem}.extra-service-form__field.sc-ir-extra-service-editor-form{display:flex;flex-direction:column;gap:0.375rem}.extra-service-form__label.sc-ir-extra-service-editor-form{font-size:0.8125rem;font-weight:600;margin:0}.extra-service-form__day-use.sc-ir-extra-service-editor-form{display:flex;flex-direction:column;gap:1rem;padding:1rem;border:1px solid var(--wa-color-neutral-border-quiet, #abaeb9);border-radius:0.5rem}.extra-service-form__day-use-times.sc-ir-extra-service-editor-form{display:flex;flex-wrap:wrap;gap:1rem}.extra-service-form__day-use-times.sc-ir-extra-service-editor-form>*.sc-ir-extra-service-editor-form{flex:1 1 10rem}`;

const IrExtraServiceEditorForm = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
        this.upsertExtraService = createEvent(this, "upsertExtraService", 7);
        this.closeDrawer = createEvent(this, "closeDrawer", 7);
        this.loadingChanged = createEvent(this, "loadingChanged", 7);
    }
    service;
    formId;
    upsertExtraService;
    closeDrawer;
    loadingChanged;
    extraServicesService = new ExtraServicesService();
    updateField(value) {
        this.service = { ...this.service, ...value };
    }
    isDayUse() {
        return this.service?.code === AccommodationExtraCode.DayUse;
    }
    isAccommodation() {
        return this.service?.section === ExtraServiceSection.Accommodation;
    }
    async handleSubmit(e) {
        e.preventDefault();
        try {
            this.loadingChanged.emit(true);
            const parsed = ExtraServiceDefinitionSchema.parse(this.service);
            const saved = await this.extraServicesService.handleExposedExtraService({ extra_service: parsed });
            this.upsertExtraService.emit(saved);
            showToast({ title: t('Lcz_SavedSuccessfully', { fallback: 'Saved Successfully' }), type: 'success' });
            this.closeDrawer.emit();
        }
        catch (error) {
            console.error(error);
            showToast({ title: t('Lcz_SomethingWentWrong', { fallback: 'Something went wrong' }), type: 'error' });
        }
        finally {
            this.loadingChanged.emit(false);
        }
    }
    render() {
        const service = this.service;
        const dayUseConfig = service?.day_use_config ?? defaultDayUseConfig();
        return (h("form", { key: 'bf271aeb47bf59b3ee8ce017e72383464d3a78db', id: this.formId, onSubmit: e => this.handleSubmit(e), class: "extra-service-form" }, h("ir-validator", { key: 'f9c0b9426affe60162a5eaba6a9b11e414dd03fd', schema: ExtraServiceDefinitionSchema.shape.name, value: service?.name, valueEvent: "text-change input input-change", showErrorMessage: true }, h("ir-input", { key: 'ce24f5d45cfda9b1ec25fb59c93630eefe747b56', label: t('Lcz_Name', { fallback: 'Name' }), placeholder: t('Lcz_ServiceNamePlaceholder', { fallback: 'Service name' }), value: service?.name, readonly: this.isAccommodation(), "onText-change": (e) => this.updateField({ name: e.detail }) })), h("ir-validator", { key: 'af79d85bc0430ce1738bcbd620e90c069017eb35', schema: ExtraServiceDefinitionSchema.shape.default_price, value: service?.default_price, valueEvent: "text-change input input-change", showErrorMessage: true }, h("ir-input", { key: 'f9bc541fcd2a311d1adb62529f8b4648e3137566', label: t('Lcz_DefaultPriceUsd', { fallback: 'Default Price (USD)' }), mask: 'price', value: service?.default_price?.toString(), "onText-change": (e) => this.updateField({ default_price: Number(e.detail) }) }, h("span", { key: '78c79f69b361efd74b8d67e9acc529e160d40fa9', slot: "start" }, "$"))), h("div", { key: 'c0e20de761087899ca50c600dc74b14418fba275', class: "extra-service-form__field" }, h("p", { key: '6fff311bfbf8892340ac46f67818b4a1e623a657', class: "extra-service-form__label" }, t('Lcz_Vat', { fallback: 'VAT' })), h("wa-radio-group", { key: 'ce7ad5cbacd59aa93b1e9f6dd730f949ac9d0e1c', size: "s", orientation: "horizontal", value: service?.vat_mode, "onwa-change": (e) => this.updateField({ vat_mode: e.detail.value }) }, h("wa-radio", { key: '78adc5ab5e0b6d7ce7e37aba4c5c0e09b8a2b42a', appearance: "button", value: VatIncludedCodes.Inclusive }, t('Lcz_Inclusive', { fallback: 'Inclusive' })), h("wa-radio", { key: '7d2491262bfe3c62a02b998df8d2d1dc26ddbae6', appearance: "button", value: VatIncludedCodes.Exclusive }, t('Lcz_Exclusive', { fallback: 'Exclusive' })))), h("wa-switch", { key: '17e619a059f1833aaa971ae25a440746ad165e13', checked: service?.allow_price_override, defaultChecked: service?.allow_price_override, onchange: e => this.updateField({ allow_price_override: e.target.checked }) }, t('Lcz_AllowPriceOverride', { fallback: 'Allow price override' })), h("wa-switch", { key: 'b9a07fcaf1a214974e56ceeee9cde709ccd64652', checked: service?.is_active, defaultChecked: service?.is_active, onchange: e => this.updateField({ is_active: e.target.checked }) }, t('Lcz_Active', { fallback: 'Active' })), this.isDayUse() && (h("div", { key: '3cbc2d8ed4f893510fe18c7ff024a81912d2c9b1', class: "extra-service-form__day-use" }, h("wa-switch", { key: '43a4a136fc2a4494e9866dd5666d0ff2e09a5f8a', checked: dayUseConfig.block_night, defaultChecked: dayUseConfig.block_night, onchange: e => this.updateField({ day_use_config: { ...dayUseConfig, block_night: e.target.checked } }) }, t('Lcz_BlockNightSwitch', { fallback: 'Block Night' })), dayUseConfig.block_night && (h("div", { key: '93efd7880d858f4402588a0fe14d5fd06029e34c', class: "extra-service-form__day-use-times" }, h("wa-time-input", { key: '18f68f7911563b20f0a43c66dd00a437f8054be7', size: "s", "hour-format": "24", dir: "ltr", label: t('Lcz_DefaultStartTime', { fallback: 'Default Start Time' }), value: dayUseConfig.default_start_time, oninput: e => this.updateField({ day_use_config: { ...dayUseConfig, default_start_time: e.target.value } }) }), h("wa-time-input", { key: '04cd56efe1e9eac1fa981968c7c1d49c14108543', size: "s", "hour-format": "24", dir: "ltr", label: t('Lcz_DefaultEndTime', { fallback: 'Default End Time' }), value: dayUseConfig.default_end_time, oninput: e => this.updateField({ day_use_config: { ...dayUseConfig, default_end_time: e.target.value } }) })))))));
    }
};
IrExtraServiceEditorForm.style = irExtraServiceEditorFormCss();

export { IrExtraServiceEditorForm as ir_extra_service_editor_form };
