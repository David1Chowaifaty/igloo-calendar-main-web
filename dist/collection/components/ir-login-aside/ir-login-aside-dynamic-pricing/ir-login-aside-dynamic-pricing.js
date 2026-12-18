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
        return (h("aside", { key: 'e10b006fa62857216cb99701394fbde95a5d61b1', class: "dp-promo", "data-beat": this.beat }, h("div", { key: 'd7bfa2caaf06bcb72b13e04d27e8a49abd0b8c90', class: "dp-promo__intro" }, h("h2", { key: '74696673f2a082f3db2f83ed0a55686dcdcb90c7', class: "dp-promo__title" }, tr('Lcz_LoginPromoDpTitle', 'Your rates should move when demand does.')), h("p", { key: '715eed3c7dcf9a19cc77864be91d64ece080cca4', class: "dp-promo__copy" }, tr('Lcz_LoginPromoDpCopy', "Dynamic Pricing watches what's coming, raises rates when demand climbs, and adds Incentives when dates run quiet."))), h("div", { key: 'a663efe9184f6436fd6faaa193e7a1a8250f6998', class: "dp-promo__stage", "aria-hidden": "true" }, h("div", { key: 'eeb7bebb4c1b94defa138015f2fabc057d06024e', class: "dp-promo__steps" }, BEATS.map(beat => (h("span", { class: { 'dp-promo__step': true, 'is-active': beat === this.beat } }, steps[beat])))), h("div", { key: 'c1f83a01db3095b345a39f816e9d4ada96b2330b', class: "dp-board-wrap" }, h("div", { key: '87bbda42b14f1e3f2f969fc42fd74e5b8803ca63', class: "dp-board" }, h("div", { key: '3fbc336955fd11ded9c83e70e695ee3069bc0e28', class: "dp-board__row dp-board__row--head" }, h("span", { key: '6df3182a596c7cbc0ac7685fd771df9f359efdbb', class: "dp-board__label" }), this.week.map(day => (h("span", { class: "dp-board__day" }, formatDate(day, 'ddd D'))))), h("div", { key: 'd7d88777fd4f76ad500a1d24ee8b30bea664bec1', class: "dp-board__row dp-board__row--signals" }, h("span", { key: '6a58680f068ba12762b01c1cfb22540a5689773c', class: "dp-board__label" }, tr('Lcz_LoginPromoDpDemandSignals', 'Demand Signals')), SIGNALS.map((signal, index) => (h("span", { class: { 'dp-signal': true, [`dp-signal--${signal.tone}`]: true, 'is-on': this.reached('signals') }, style: { 'gridColumn': `${signal.first + 2} / ${signal.last + 3}`, '--dp-order': String(index) } }, h("wa-icon", { name: signal.icon, variant: "solid" }), h("span", { class: "dp-signal__label" }, tr(signal.key, signal.label)))))), h("div", { key: '8a55b129a4b27dedfe5e0709e8715a2d60b8a845', class: "dp-board__row dp-board__row--rates", style: { '--dp-from': String(rateLevel(BASE_RATE)) } }, h("span", { key: '4257503c7f3df9b3fbbda901cfba43f90d3e3193', class: "dp-board__label" }, tr('Lcz_LoginPromoDpNightlyRate', 'Nightly rate')), h("span", { key: '39420ea3cd8069a4ba4507f77da11995628cdce1', class: "dp-board__fixed" }, tr('Lcz_LoginPromoDpFixedRate', 'Fixed rate'), " ", money(BASE_RATE)), WEEK.map((night, index) => this.renderRate(night, index))), h("div", { key: 'fda1a94b1f20f8d63e4a52e2c74d17c5bfe847eb', class: "dp-board__row dp-board__row--occupancy" }, h("span", { key: '80e5196650ecfe40eae7a66ec552ce9bb38d11cc', class: "dp-board__label" }, tr('Lcz_LoginPromoDpOccupancy', 'Occupancy')), WEEK.map((night, index) => this.renderOccupancy(night, index))))), h("dl", { key: '2db22ba62a940ea8cf2cc45e2fb4711d1d4d9fbb', class: "dp-promo__stats" }, h("div", { key: 'bdbb58562656e8812f9c2570e999aef72b5302ae', class: "dp-stat" }, h("dt", { key: 'b7c9cbd22979f5fbe4bdd45bde29896f32b35f0f', class: "dp-stat__label" }, tr('Lcz_LoginPromoDpExtraProfit', 'Extra Profit')), h("dd", { key: '705a3ef919917f03f3603e76896e395e4d5c177c', class: "dp-stat__value dp-stat__value--profit" }, "+", money(this.extraProfit))), h("div", { key: '4a8cd66c6d6cde6cd1bc04ea680eb80995890f60', class: "dp-stat" }, h("dt", { key: 'c2fd3fd6b8b863053292e2386252c984a4e1ebe7', class: "dp-stat__label" }, tr('Lcz_LoginPromoDpExtraBookings', 'Extra Bookings')), h("dd", { key: '9856ebdb854a1a2dad520bfe08cf610466867ba7', class: "dp-stat__value" }, "+", formatCount(this.extraBookings))))), h("p", { key: '5ca2f5d1491fc0b36a242dac81f3690d08492c52', class: "dp-promo__footer" }, tr('Lcz_LoginPromoDpPrompt', 'Not using Dynamic Pricing yet?'), ' ', h("a", { key: '46db7a30215e6efa03f2115223d6b69167696cff', class: "dp-promo__link", href: `mailto:${CONTACT_EMAIL}?subject=${subject}` }, tr('Lcz_LoginPromoDpCta', 'Contact igloorooms to enable it'), h("wa-icon", { key: '5aada8867c63401172e893e3642e06c9706311b0', class: "dp-promo__arrow", name: "arrow-right" })))));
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
