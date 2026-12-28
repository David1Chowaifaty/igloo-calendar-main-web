import { h } from "@stencil/core";
import { formatDate } from "../../../utils/date/index";
import { formatCount, formatPercent } from "../../../utils/number";
import { createLoginAsideTranslate } from "../login-aside-text";
import { BASE_RATE, BEATS, BEAT_MS, CONTACT_EMAIL, CURRENCY, EXTRA_BOOKINGS, EXTRA_PROFIT, ROOMS, SIGNALS, WEEK, nextBeat, rateLevel, upcomingWeek, } from "./dynamic-pricing-story";
const COUNT_MS = 1400;
const PAUSED_RETRY_MS = 1000;
/** Incentives move first, then the festival nights, so the eye sweeps across the week once. */
const RATE_ORDER = WEEK.map((night, index) => ({ night, index }))
    .filter(({ night }) => night.rate !== BASE_RATE)
    .sort((a, b) => a.night.rate - b.night.rate || a.index - b.index)
    .map(({ index }) => index);
const money = (amount) => `${CURRENCY}${formatCount(amount)}`;
const occupancy = (sold) => formatPercent((sold / ROOMS) * 100);
export class IrLoginAsideDynamicPricing {
    el;
    /**
     * Translated labels from the host, keyed by `Lcz_*`. The `locales` store wins when it has a
     * key; a key missing from both (or the whole object, until it arrives) falls back to English.
     */
    localeEntries = null;
    beat = 'fixed';
    extraProfit = 0;
    extraBookings = 0;
    beatTimeout;
    countFrame;
    week = upcomingWeek(new Date());
    tr = createLoginAsideTranslate(() => this.localeEntries);
    connectedCallback() {
        if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
            // The payoff frame still tells the whole story, it just doesn't play
            this.beat = 'payoff';
            this.extraProfit = EXTRA_PROFIT;
            this.extraBookings = EXTRA_BOOKINGS;
            return;
        }
        this.schedule();
    }
    disconnectedCallback() {
        window.clearTimeout(this.beatTimeout);
        window.cancelAnimationFrame(this.countFrame);
    }
    schedule() {
        this.beatTimeout = window.setTimeout(this.advance, BEAT_MS[this.beat]);
    }
    advance = () => {
        // Don't play to nobody: a background tab, or the aside hidden on small screens
        if (document.hidden || !this.el.offsetWidth) {
            this.beatTimeout = window.setTimeout(this.advance, PAUSED_RETRY_MS);
            return;
        }
        this.beat = nextBeat(this.beat);
        if (this.beat === 'payoff') {
            this.countUp();
        }
        else if (this.beat === 'fixed') {
            this.extraProfit = 0;
            this.extraBookings = 0;
        }
        this.schedule();
    };
    countUp() {
        const start = performance.now();
        const tick = (now) => {
            const progress = Math.min((now - start) / COUNT_MS, 1);
            const eased = 1 - Math.pow(1 - progress, 4);
            this.extraProfit = Math.round(EXTRA_PROFIT * eased);
            this.extraBookings = Math.round(EXTRA_BOOKINGS * eased);
            if (progress < 1) {
                this.countFrame = window.requestAnimationFrame(tick);
            }
        };
        this.countFrame = window.requestAnimationFrame(tick);
    }
    reached(beat) {
        return BEATS.indexOf(this.beat) >= BEATS.indexOf(beat);
    }
    renderRate(night, index) {
        const up = night.rate > BASE_RATE;
        const down = night.rate < BASE_RATE;
        const moved = up || down;
        return (h("span", { class: { 'dp-rate': true, 'is-up': up, 'is-down': down, 'is-moved': moved && this.reached('rates') }, style: { '--dp-order': String(Math.max(RATE_ORDER.indexOf(index), 0)), '--dp-to': String(rateLevel(night.rate)) } }, h("span", { class: "dp-rate__bar" }, moved && h("span", { class: "dp-rate__tag" }, up ? `+${money(night.rate - BASE_RATE)}` : this.tr('Lcz_LoginPromoDpIncentive', 'Incentive'))), !down && h("span", { class: "dp-rate__base" }), h("span", { class: "dp-rate__price" }, moved ? (h("span", { class: "dp-swap" }, h("span", { class: "dp-swap__from dp-rate__value" }, money(BASE_RATE)), h("span", { class: "dp-swap__to dp-rate__value" }, money(night.rate)))) : (h("span", { class: "dp-rate__value" }, money(BASE_RATE))))));
    }
    renderOccupancy(night, index) {
        const changed = night.soldAfter !== night.soldBefore;
        const before = night.soldBefore / ROOMS;
        const after = night.soldAfter / ROOMS;
        return (h("span", { class: { 'dp-occ': true, 'is-up': night.rate > BASE_RATE, 'is-down': night.rate < BASE_RATE, 'is-moved': changed && this.reached('bookings') }, style: { '--dp-order': String(index), '--dp-from': String(before), '--dp-to': String(after) } }, changed ? (h("span", { class: "dp-swap dp-occ__label" }, h("span", { class: "dp-swap__from" }, occupancy(night.soldBefore)), h("span", { class: "dp-swap__to" }, occupancy(night.soldAfter)))) : (h("span", { class: "dp-occ__label" }, occupancy(night.soldBefore))), h("span", { class: "dp-occ__track" }, h("span", { class: "dp-occ__fill" }))));
    }
    render() {
        const tr = this.tr;
        const steps = {
            fixed: tr('Lcz_LoginPromoDpStepFixed', 'Every night, the same rate.'),
            signals: tr('Lcz_LoginPromoDpStepSignals', "Dynamic Pricing spots what's coming."),
            rates: tr('Lcz_LoginPromoDpStepRates', 'Rates adjust, night by night.'),
            bookings: tr('Lcz_LoginPromoDpStepBookings', 'Busy nights earn more. Quiet nights fill up.'),
            payoff: tr('Lcz_LoginPromoDpStepPayoff', 'Same week. More money.'),
        };
        const subject = encodeURIComponent(tr('Lcz_LoginPromoDpEmailSubject', 'Enable Dynamic Pricing'));
        return (h("aside", { key: '7fb9f80e98e79c7d94b0e22c6b6918fd504fdf47', class: "dp-promo", "data-beat": this.beat }, h("div", { key: '1f1393750fedc2239ff717d4f9606eb4cad9c479', class: "dp-promo__intro" }, h("h2", { key: '92eb846b7cb4ca9ffef5890050bc223dd4c7c87c', class: "dp-promo__title" }, tr('Lcz_LoginPromoDpTitle', 'Your rates should move when demand does.')), h("p", { key: '97fdad764d254bfe75f50bc0550deea044bed1ec', class: "dp-promo__copy" }, tr('Lcz_LoginPromoDpCopy', "Dynamic Pricing watches what's coming, raises rates when demand climbs, and adds Incentives when dates run quiet."))), h("div", { key: 'd7e425f5e914a9adf05a8454189200a38f561485', class: "dp-promo__stage", "aria-hidden": "true" }, h("div", { key: 'ed41e2fa7050279148d29fddaba4927618281240', class: "dp-promo__steps" }, BEATS.map(beat => (h("span", { class: { 'dp-promo__step': true, 'is-active': beat === this.beat } }, steps[beat])))), h("div", { key: '7c26032cf93f3cdd895d3aae08f24e4ad34172a6', class: "dp-board-wrap" }, h("div", { key: '40a9b31d5914d35c162988c4e71dbf75825e4f02', class: "dp-board" }, h("div", { key: 'b0dc60a3cc96f6c302ebda5d72efc5d0cfd02cd2', class: "dp-board__row dp-board__row--head" }, h("span", { key: '8ae52466d9135c745508746a3a20a8c51fc36f37', class: "dp-board__label" }), this.week.map(day => (h("span", { class: "dp-board__day" }, formatDate(day, 'ddd D'))))), h("div", { key: '03959ce7b57bb9bdf5f4cf32b31907bf8ddd6315', class: "dp-board__row dp-board__row--signals" }, h("span", { key: '6dfc5d8b9f747e43cdd8d6068eeebbe7a9e37d24', class: "dp-board__label" }, tr('Lcz_LoginPromoDpDemandSignals', 'Demand Signals')), SIGNALS.map((signal, index) => (h("span", { class: { 'dp-signal': true, [`dp-signal--${signal.tone}`]: true, 'is-on': this.reached('signals') }, style: { 'gridColumn': `${signal.first + 2} / ${signal.last + 3}`, '--dp-order': String(index) } }, h("wa-icon", { name: signal.icon, variant: "solid" }), h("span", { class: "dp-signal__label" }, tr(signal.key, signal.label)))))), h("div", { key: '0d044adc7b974d7eedceab45fd94d829822c3352', class: "dp-board__row dp-board__row--rates", style: { '--dp-from': String(rateLevel(BASE_RATE)) } }, h("span", { key: 'fe56372d90f9fe7fd2c466075e414f340f1aa519', class: "dp-board__label" }, tr('Lcz_LoginPromoDpNightlyRate', 'Nightly rate')), h("span", { key: '9058214952140727bc036a5b7166ac6770fecf61', class: "dp-board__fixed" }, tr('Lcz_LoginPromoDpFixedRate', 'Fixed rate'), " ", money(BASE_RATE)), WEEK.map((night, index) => this.renderRate(night, index))), h("div", { key: '23ee47b27547408987fb23d778842af97952e20e', class: "dp-board__row dp-board__row--occupancy" }, h("span", { key: '74d5b6707d33b6d6e2625da6cbf5990dd06b2bec', class: "dp-board__label" }, tr('Lcz_LoginPromoDpOccupancy', 'Occupancy')), WEEK.map((night, index) => this.renderOccupancy(night, index))))), h("dl", { key: '8168e0b2361e182cfee17ca08406dad4e3e77f66', class: "dp-promo__stats" }, h("div", { key: 'a20ec1eb12315aaceef9fcfb5cc3a5ebef0addc8', class: "dp-stat" }, h("dt", { key: 'db69c5ef4345de8c15beb524d2afcc0ecab87cc4', class: "dp-stat__label" }, tr('Lcz_LoginPromoDpExtraProfit', 'Extra Profit')), h("dd", { key: '0d7c0d7574714034f840f5f871cfa13353b06eba', class: "dp-stat__value dp-stat__value--profit" }, "+", money(this.extraProfit))), h("div", { key: 'af6f7c2d460654a79afd914f433701333c65914f', class: "dp-stat" }, h("dt", { key: '9495109ad54daef0d96a4dbf3dd1ebe0d3f137ea', class: "dp-stat__label" }, tr('Lcz_LoginPromoDpExtraBookings', 'Extra Bookings')), h("dd", { key: '3b78c437c22a35cb1dcd59bdc5db92bf34f71e22', class: "dp-stat__value" }, "+", formatCount(this.extraBookings))))), h("p", { key: 'b9411c763f756f2059ca097dec6b2cb824e6f9c3', class: "dp-promo__footer" }, tr('Lcz_LoginPromoDpPrompt', 'Not using Dynamic Pricing yet?'), ' ', h("a", { key: 'cca8db7cabbf5872e4c7ee1a37ce20cb2f64f997', class: "dp-promo__link", href: `mailto:${CONTACT_EMAIL}?subject=${subject}` }, tr('Lcz_LoginPromoDpCta', 'Contact igloorooms to enable it'), h("wa-icon", { key: '04151078003c2d4199e2dd4469f094c4abbd160f', class: "dp-promo__arrow", name: "arrow-right" })))));
    }
    static get is() { return "ir-login-aside-dynamic-pricing"; }
    static get originalStyleUrls() {
        return {
            "$": ["ir-login-aside-dynamic-pricing.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["ir-login-aside-dynamic-pricing.css"]
        };
    }
    static get properties() {
        return {
            "localeEntries": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "TLocaleEntries | null",
                    "resolved": "{ [x: string]: string; }",
                    "references": {
                        "TLocaleEntries": {
                            "location": "import",
                            "path": "@/stores/locales.store",
                            "id": "src/stores/locales.store.ts::TLocaleEntries",
                            "referenceLocation": "TLocaleEntries"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Translated labels from the host, keyed by `Lcz_*`. The `locales` store wins when it has a\nkey; a key missing from both (or the whole object, until it arrives) falls back to English."
                },
                "getter": false,
                "setter": false,
                "defaultValue": "null"
            }
        };
    }
    static get states() {
        return {
            "beat": {},
            "extraProfit": {},
            "extraBookings": {}
        };
    }
    static get elementRef() { return "el"; }
}
