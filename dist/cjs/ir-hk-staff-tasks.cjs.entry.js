'use strict';

var index = require('./index-CHsnZg7P.js');
var ApiClient = require('./ApiClient-C1DB9gUb.js');
var index$1 = require('./index-DRqn3a4-.js');
var moment = require('./moment-CdViwxPQ.js');
var irDate = require('./ir-date-C4wcNX1u.js');
var direction = require('./direction-DS7HCnfI.js');
var realtime_service = require('./realtime.service-DI4fhdsC.js');
var t = require('./t-BjwWTtFs.js');
var number = require('./number-BMeGhS9u.js');
var locale_controller = require('./locale.controller-Cohk9iE0.js');
var v4 = require('./v4-_2BfiRUa.js');
require('./axios-EresIryl.js');
require('./_commonjsHelpers-BJu3ubxk.js');
require('./language-injector-BAyhgjk2.js');
require('./index-CLqkDPTC.js');
require('./locales.store-B2fFyTsA.js');
require('./commonSchemas-BgpGBqQN.js');
require('./language-observer-DKp37LIu.js');

const irHkStaffTasksCss = () => `.sc-ir-hk-staff-tasks-h{display:block;background:white;height:100%;min-height:100vh}.tasks__container.sc-ir-hk-staff-tasks{display:flex;flex-direction:column;gap:0.75rem;padding:1rem !important}.tasks__section.sc-ir-hk-staff-tasks{display:flex;flex-direction:column;gap:0.375rem}.tasks__section--future.sc-ir-hk-staff-tasks{opacity:0.4;filter:grayscale(0.3)}.tasks-grid.sc-ir-hk-staff-tasks{display:grid;gap:1rem}.tasks__count.sc-ir-hk-staff-tasks{font-size:var(--wa-font-size-s);color:var(--wa-color-text-quiet)}.tasks__header.sc-ir-hk-staff-tasks{display:flex;align-items:end;padding:0.25rem 0;gap:1rem}.tasks__section.sc-ir-hk-staff-tasks:not(:first-of-type){padding-top:0.875rem}.tasks__date.sc-ir-hk-staff-tasks{font-family:var(--wa-font-family-heading);font-weight:var(--wa-font-weight-heading);line-height:var(--wa-line-height-condensed);text-wrap:balance;font-size:var(--wa-font-size-l);margin:0;padding:0}@media (min-width: 640px){.tasks-grid.sc-ir-hk-staff-tasks{grid-template-columns:repeat(2, minmax(0, 1fr))}}@media (min-width: 1024px){.tasks__container.sc-ir-hk-staff-tasks{padding:1rem 2rem !important}.tasks-grid.sc-ir-hk-staff-tasks{grid-template-columns:repeat(3, minmax(0, 1fr))}}.tasks__empty.sc-ir-hk-staff-tasks{color:var(--wa-color-text-quiet);padding:0.375rem 0;margin:0}.hk-staff-tasks__dialog.sc-ir-hk-staff-tasks::part(title),.hk-staff-tasks__dialog.sc-ir-hk-staff-tasks [part~="title"]{text-align:start}`;

const LANGUAGE_KEY = 'ir_language';
/**
 * Fallbacks for `t()`. This page is opened by housekeeping staff on their own devices, in
 * their own language, so it cannot wait for Setup's `_HOUSEKEEPING` table to be translated —
 * the strings a translated table would carry are inlined here until it is.
 */
const INLINE_LABELS = {
    en: {
        noTasks: 'No tasks for this day.',
        markAsCleaned: 'Mark as Cleaned',
        confirm: 'Confirm',
        anythingToReport: 'Anything to report?',
        cancel: 'Cancel',
    },
    ar: {
        noTasks: 'لا توجد مهام لهذا اليوم.',
        markAsCleaned: 'تعليم كمنظّف',
        confirm: 'تأكيد',
        anythingToReport: 'هل هناك ما تريد الإبلاغ عنه؟',
        cancel: 'إلغاء',
    },
    el: {
        noTasks: 'Δεν υπάρχουν εργασίες για αυτή την ημέρα.',
        markAsCleaned: 'Σήμανση ως καθαρισμένο',
        confirm: 'Επιβεβαίωση',
        anythingToReport: 'Κάτι να αναφέρετε;',
        cancel: 'Ακύρωση',
    },
};
function inlineLabels(lang) {
    return INLINE_LABELS[lang?.toLowerCase()] ?? INLINE_LABELS.en;
}
const IrHkStaffTasks = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    ticket;
    baseurl;
    language = 'en';
    apiClientService = new ApiClient.ApiClient();
    houseKeepingService = new index$1.HouseKeepingService();
    // Always use English locale for date keys to avoid Arabic-Indic numerals
    fromDate = moment.hooks().locale('en').format('YYYY-MM-DD');
    toDate = moment.hooks().add(3, 'days').locale('en').format('YYYY-MM-DD');
    confirmDialog;
    unsubscribeRealtime = null;
    hkOverrideTimer = null;
    /** Resolved language: localStorage → language prop → 'en'. @State so render updates on change. */
    activeLanguage = 'en';
    selectedTask = null;
    connectedHk;
    isLoading = true;
    isConfirmLoading = false;
    tasksByDate = [];
    anythingToReportString = null;
    componentWillLoad() {
        // Language resolution: stored preference wins, then prop, then default 'en'
        this.activeLanguage = localStorage.getItem(LANGUAGE_KEY) || this.language;
        this.publishLanguage(this.activeLanguage);
        if (this.baseurl) {
            this.apiClientService.setBaseUrl(this.baseurl);
        }
        if (this.ticket) {
            this.apiClientService.setApiClient(this.ticket);
            this.loadLocale(this.activeLanguage);
            this.loadTasks();
        }
    }
    handleLanguageChange(newLang) {
        this.applyLanguage(newLang);
    }
    applyLanguage(lang) {
        if (lang === this.activeLanguage) {
            return;
        }
        this.activeLanguage = lang;
        localStorage.setItem(LANGUAGE_KEY, lang);
        this.publishLanguage(lang);
        if (this.ticket) {
            this.loadLocale(lang, true);
        }
        this.tasksByDate = this.tasksByDate.map(group => ({
            ...group,
            formattedDate: irDate.formatDate(group.date, 'ddd, DD MMM'),
        }));
    }
    /**
     * Standalone page, so it fetches its own strings — after `setApiClient`, since the request
     * needs the ticket. Nothing awaits this: `t()` renders the inline fallback until the store
     * fills, then the component re-renders through the store.
     */
    loadLocale(language, force = false) {
        locale_controller.LocaleController.load({ language, tables: locale_controller.SCREEN_TABLES.hkStaffTasks, force }).catch(() => { });
    }
    /**
     * This component is mounted standalone (staff open it directly), so nothing else has run
     * `fetchLanguage` to publish the active language. Setting `<html lang>` is what routes it to
     * the date layer — see `resolveLocale` in `src/utils/date/ir-date.ts`. Deliberately no
     * `moment.locale()` call: that is a global mutation that would change date output for every
     * other component on the page.
     */
    publishLanguage(lang) {
        const normalized = (lang ?? 'en').toLowerCase();
        document.documentElement.lang = normalized;
        // Direction is a document-level concern - dialogs, drawers and toasts render outside
        // this element's subtree and would keep the page default if `dir` only went on the host.
        document.documentElement.setAttribute('dir', direction.isRtlLanguage(normalized) ? 'rtl' : 'ltr');
    }
    async handleTicketChange(newValue, oldValue) {
        if (newValue === oldValue) {
            return;
        }
        if (this.ticket) {
            this.apiClientService.setApiClient(this.ticket);
            this.loadLocale(this.activeLanguage);
            this.loadTasks();
        }
    }
    groupTasks(tasks) {
        const groups = new Map();
        for (const task of tasks) {
            const key = `${task.date}__${task.unit.id}`;
            if (!groups.has(key)) {
                groups.set(key, []);
            }
            groups.get(key).push(task);
        }
        const result = [];
        for (const group of groups.values()) {
            const cln = group.find(t => t.task_type?.code === 'CLN');
            const t1 = group.find(t => t.task_type?.code === 'T1');
            const t2 = group.find(t => t.task_type?.code === 'T2');
            if (cln) {
                const extra = [];
                if (t1)
                    extra.push(t1);
                if (t2)
                    extra.push(t2);
                result.push({ ...cln, extra_task: extra.length > 0 ? extra : null });
            }
            else if (t1) {
                result.push({ ...t1, extra_task: t2 ? [t2] : null });
            }
            else if (t2) {
                result.push({ ...t2, extra_task: null });
            }
        }
        return result;
    }
    groupByDate(tasks) {
        // Always use 'en' locale for date keys/comparisons — Arabic locale formats
        // dates with Arabic-Indic numerals which breaks string matching against API dates.
        const today = moment.hooks().locale('en').format('YYYY-MM-DD');
        const dateMap = new Map();
        const cursor = moment.hooks(this.fromDate);
        const end = moment.hooks(this.toDate);
        while (cursor.isSameOrBefore(end, 'day')) {
            const dateStr = cursor.clone().locale('en').format('YYYY-MM-DD');
            dateMap.set(dateStr, {
                date: dateStr,
                formattedDate: irDate.formatDate(dateStr, 'ddd, DD MMM'),
                isFuture: dateStr > today,
                tasks: [],
            });
            cursor.add(1, 'day');
        }
        // Fill in actual tasks
        for (const task of tasks) {
            if (dateMap.has(task.date)) {
                dateMap.get(task.date).tasks.push(task);
            }
        }
        return Array.from(dateMap.values());
    }
    /** Fetches HK data and populates tasksByDate. Does NOT touch isLoading. */
    async loadTasks() {
        try {
            this.isLoading = true;
            this.connectedHk = await this.houseKeepingService.getConnectedHk();
            const { tasks } = await this.houseKeepingService.getHkTasks({
                from_date: this.fromDate,
                to_date: this.toDate,
                property_id: this.connectedHk.AC_ID,
                // housekeepers: [{ id: this.connectedHk.HKM_ID }],
                cleaning_frequency: '001',
                dusty_window: '000',
                highlight_window: '000',
                language: locale_controller.LocaleController.language,
            });
            if (tasks) {
                const mapped = tasks.filter(i => !i.hkm_id || i.hkm_id === this.connectedHk.HKM_ID).map((task) => ({ ...task, id: v4.v4() }));
                this.tasksByDate = this.groupByDate(this.groupTasks(mapped));
            }
            this.isLoading = false;
            this.connectSocket();
        }
        catch (error) {
            console.error(error);
        }
    }
    connectSocket() {
        if (this.unsubscribeRealtime) {
            return;
        }
        this.unsubscribeRealtime = realtime_service.realtimeService.subscribe(this.connectedHk.AC_ID, async (msg) => {
            if (msg.reason === 'UNIT_HK_STATUS_CHANGED') {
                if (msg.payload.HKM_ID === this.connectedHk.HKM_ID) {
                    await this.refreshTasks();
                }
            }
            else if (msg.reason === 'HK_TASK_OVERRIDE') {
                const affectsUs = msg.payload.HKM_ID === this.connectedHk.HKM_ID || msg.payload.HKM_ID === null;
                const inRange = msg.payload.DATE >= this.fromDate && msg.payload.DATE <= this.toDate;
                if (affectsUs && inRange) {
                    this.scheduleTaskRefresh();
                }
            }
        });
    }
    disconnectedCallback() {
        if (this.hkOverrideTimer !== null) {
            clearTimeout(this.hkOverrideTimer);
            this.hkOverrideTimer = null;
        }
        this.unsubscribeRealtime?.();
        this.unsubscribeRealtime = null;
    }
    scheduleTaskRefresh() {
        if (this.hkOverrideTimer !== null) {
            clearTimeout(this.hkOverrideTimer);
        }
        this.hkOverrideTimer = setTimeout(async () => {
            this.hkOverrideTimer = null;
            await this.refreshTasks();
        }, 300);
    }
    async handleConfirm() {
        if (!this.selectedTask) {
            return;
        }
        try {
            this.isConfirmLoading = true;
            const comment = this.anythingToReportString?.value?.trim() || '';
            const allTasks = [this.selectedTask, ...(this.selectedTask.extra_task ?? [])];
            await this.houseKeepingService.executeHKAction({
                actions: allTasks.map((task, i) => ({
                    description: comment || t.t('Lcz_Cleaned', { fallback: 'Cleaned' }),
                    hkm_id: task.hkm_id === 0 ? null : task.hkm_id,
                    unit_id: task.unit.id,
                    booking_nbr: task.booking_nbr,
                    status: '001',
                    hk_task_type_code: task.task_type.code,
                    comment: i === 0 ? this.anythingToReportString || undefined : undefined,
                })),
            });
            await this.refreshTasks();
        }
        catch (error) {
            console.error(error);
        }
        finally {
            this.isConfirmLoading = false;
            this.confirmDialog.closeModal();
        }
    }
    async refreshTasks() {
        const { tasks } = await this.houseKeepingService.getHkTasks({
            from_date: this.fromDate,
            to_date: this.toDate,
            property_id: this.connectedHk.AC_ID,
            housekeepers: [{ id: this.connectedHk.HKM_ID }],
            cleaning_frequency: '001',
            dusty_window: '000',
            language: locale_controller.LocaleController.language,
            highlight_window: '000',
        });
        if (tasks) {
            const mapped = tasks.map((task) => ({ ...task, id: v4.v4() }));
            this.tasksByDate = this.groupByDate(this.groupTasks(mapped));
        }
    }
    render() {
        if (this.isLoading) {
            return index.h("ir-loading-screen", null);
        }
        const i18n = inlineLabels(this.activeLanguage);
        return (index.h(index.Host, null, index.h("ir-hk-staff-tasks-header", { connectedHK: this.connectedHk, language: this.activeLanguage, onLanguageChanged: e => this.applyLanguage(e.detail) }), index.h("div", { class: "tasks__container" }, this.tasksByDate.map(group => (index.h("section", { key: group.date, class: `tasks__section${group.isFuture ? ' tasks__section--future' : ''}`, "aria-label": `${t.t('Lcz_TasksFor', { fallback: 'Tasks for' })} ${group.formattedDate}` }, index.h("header", { class: "tasks__header" }, index.h("h3", { class: "tasks__date" }, group.formattedDate), index.h("wa-badge", { pill: true, style: { fontSize: '0.875rem', fontWeight: 'bold' }, variant: group.isFuture ? 'neutral' : 'brand', appearance: group.isFuture ? 'filled' : 'accent' }, number.formatCount(group.tasks.length))), group.tasks.length > 0 ? (index.h("div", { class: "tasks-grid", role: "list" }, group.tasks.map(task => (index.h("ir-hk-staff-task", { class: "task-card", onTaskClick: e => {
                this.selectedTask = e.detail;
                this.confirmDialog.openModal();
            }, future: group.isFuture, task: task, key: task.id, role: "listitem" }))))) : (index.h("p", { class: "tasks__empty" }, t.t('Lcz_NoTasksForThisDay', { fallback: i18n.noTasks }))))))), index.h("ir-dialog", { class: "hk-staff-tasks__dialog", ref: el => (this.confirmDialog = el), label: this.selectedTask ? `${this.selectedTask.unit.name} — ${t.t('Lcz_MarkAsCleaned', { fallback: i18n.markAsCleaned })}` : t.t('Lcz_Confirm', { fallback: i18n.confirm }), onIrDialogAfterHide: () => {
                this.selectedTask = null;
                if (this.anythingToReportString) {
                    this.anythingToReportString = null;
                }
            } }, index.h("wa-textarea", { value: this.anythingToReportString, onchange: e => (this.anythingToReportString = e.target.value), defaultValue: this.anythingToReportString, placeholder: t.t('Lcz_AnythingToReport', { fallback: i18n.anythingToReport }), maxlength: 500 }), index.h("div", { slot: "footer", class: "ir-dialog__footer" }, index.h("ir-custom-button", { variant: "neutral", appearance: "filled", onClickHandler: () => this.confirmDialog.closeModal() }, t.t('Lcz_Cancel', { fallback: i18n.cancel })), index.h("ir-custom-button", { variant: "brand", appearance: "accent", loading: this.isConfirmLoading, onClickHandler: this.handleConfirm.bind(this) }, t.t('Lcz_Confirm', { fallback: i18n.confirm }))))));
    }
    static get watchers() { return {
        "language": [{
                "handleLanguageChange": 0
            }],
        "ticket": [{
                "handleTicketChange": 0
            }]
    }; }
};
IrHkStaffTasks.style = irHkStaffTasksCss();

exports.ir_hk_staff_tasks = IrHkStaffTasks;
